import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { HitTarget } from '../hardware';
import { CHEEK, PART, POWER, WHEELS, type KnobSize } from '../layout';
import { ACCENT, ACTIVE, DIRTY, approach, glow, paint, type Part, type PartContext } from './common';
import { labelWidth } from './panel-print';
import { WHEEL_SLOTS } from './placement';
import { BUTTONS, KNOBS, OPTIONS, SYNTH_UNIT, UNITS, buttonArea, type Unit } from './units';

/** Height above the surface, enough to avoid z-fighting at the largest camera distance. */
const LIFT = 0.03;
const SIZES: readonly KnobSize[] = ['sm', 'md', 'lg'];
const ARC = { segments: 270, hold: 0.5, fade: 0.2, opacity: 1 };

const perSize = <T>(make: (r: number) => T) =>
  Object.fromEntries(SIZES.map((s) => [s, make(PART.knob[s].r)])) as Record<KnobSize, T>;

function overlay(color: THREE.ColorRepresentation, opacity: number) {
  return new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, fog: false });
}

/** Clockwise from -135 deg to +135 deg so a draw range selects a value span. */
function createArcGeometry(r: number) {
  const { tickIn, tickOut } = PART.knob;
  const position: number[] = [];
  const index: number[] = [];
  for (let i = 0; i <= ARC.segments; i++) {
    const a = THREE.MathUtils.degToRad(-135 + (270 * i) / ARC.segments);
    for (const rr of [r + tickIn, r + tickOut]) position.push(Math.sin(a) * rr, Math.cos(a) * rr, 0);
    if (i < ARC.segments) index.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  g.setIndex(index);
  return g;
}

/** Ring left open at the bottom, where the knob's label is. */
const openRing = (inner: number, outer: number) =>
  new THREE.RingGeometry(inner, outer, 72, 1, THREE.MathUtils.degToRad(-50), THREE.MathUtils.degToRad(280));

function roundedRect(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const [x, y] = [w / 2, h / 2];
  s.moveTo(-x + r, -y);
  s.lineTo(x - r, -y).absarc(x - r, -y + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x, y - r).absarc(x - r, y - r, r, 0, Math.PI / 2, false);
  s.lineTo(-x + r, y).absarc(-x + r, y - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(-x, -y + r).absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
}

/** A line and an outer edge of opposite brightness: readable on the case, on buttons and next to lit LEDs. */
const FOCUS = { line: 0.14, edge: 0.08 };

function mergeFocus({ marks }: Unit, line: THREE.BufferGeometry, edge: THREE.BufferGeometry) {
  const parts = [paint(line, marks.focus), paint(edge, marks.edge)];
  const g = mergeGeometries(parts);
  for (const p of parts) p.dispose();
  return g;
}

function focusCircle(unit: Unit, r: number) {
  const a = r + 0.36;
  const b = a + FOCUS.line;
  return mergeFocus(unit, openRing(a, b), openRing(b, b + FOCUS.edge));
}

function focusRect(unit: Unit, w: number, h: number) {
  const band = (inner: number, outer: number) => {
    const s = roundedRect(w + outer * 2, h + outer * 2, 0.15 + outer);
    s.holes.push(roundedRect(w + inner * 2, h + inner * 2, 0.15 + inner));
    return new THREE.ShapeGeometry(s, 6);
  };
  return mergeFocus(unit, band(0, FOCUS.line), band(FOCUS.line, FOCUS.line + FOCUS.edge));
}

/** From the LED centre to the start of an option's label. */
const OPTION_TEXT_X = 0.32;

export interface Markers extends Part {
  setHover(target: HitTarget | null): void;
  setFocus(target: HitTarget | null): void;
  setPressed(id: string, on: boolean): void;
  knobChanged(id: string): void;
  /** Geometries not attached to a mesh right now. */
  dispose(): void;
}

/** Hover ring, focus frame and the value arc: one mesh each, moved to the unit and place where it is needed. */
export function createMarkers(ctx: PartContext): Markers {
  const group = new THREE.Group();
  /** Stands in the panel space of a unit. */
  const holders = new Map(
    UNITS.map((unit) => {
      const holder = new THREE.Group();
      holder.matrixAutoUpdate = false;
      holder.matrix.copy(unit.matrix);
      group.add(holder);
      return [unit, holder] as const;
    }),
  );
  const onPanel = (unit: Unit) => holders.get(unit)!;

  // ---- hover ----
  const rings = perSize((r) => openRing(r + 0.38, r + 0.44));
  const ring = new THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>(rings.md, overlay('#e8e2d0', 0));
  const row = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), overlay('#e8e2d0', 0));
  const hover = { knob: false, row: false };

  // ---- value arc ----
  const arcs = perSize(createArcGeometry);
  const arc = new THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>(arcs.md, overlay(glow(ACCENT.blue, 1.2), 0));
  let arcId: string | null = null;
  let arcLeft = 0; // seconds until it is gone; Infinity while pressed
  let arcStale = false;

  // ---- focus ----
  const circles = new Map(UNITS.map((unit) => [unit, perSize((r) => focusCircle(unit, r))] as const));
  const powerCircle = focusCircle(SYNTH_UNIT, POWER.ringR - 0.3); // closer than on knobs, whose ticks it has to clear
  const wheelRect = focusRect(SYNTH_UNIT, WHEELS.slotW + 0.3, WHEELS.slotLen + 0.3);
  const rects = new Map<string, THREE.BufferGeometry>(); // options and buttons, by size
  const rect = (unit: Unit, w: number, h: number) => {
    const key = `${unit.device.id} ${w.toFixed(2)}x${h}`;
    let g = rects.get(key);
    if (!g) rects.set(key, (g = focusRect(unit, w, h)));
    return g;
  };
  const focusMaterial = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, toneMapped: false });
  const focus = new THREE.Mesh<THREE.BufferGeometry, THREE.Material>(wheelRect, focusMaterial);
  focus.visible = false;

  let hoverId: string | null = null;
  let focusId: string | null = null;
  const pressed = new Set<string>();
  let stale = false;
  let changed = false;

  for (const m of [ring, row, arc]) m.visible = false;
  row.position.z = ring.position.z = arc.position.z = focus.position.z = LIFT;
  row.renderOrder = 1;
  ring.renderOrder = arc.renderOrder = 2;
  onPanel(SYNTH_UNIT).add(ring, row, arc, focus);

  const knobOf = (id: string) => KNOBS.find((k) => k.id === id);
  const showArc = (id: string, left: number) => {
    const k = knobOf(id);
    if (!k) return;
    arcId = id;
    arcLeft = left;
    onPanel(k.unit).add(arc);
    arc.geometry = arcs[k.size];
    arc.position.set(k.x, k.y, LIFT);
    arcStale = stale = true;
  };
  const updateArc = () => {
    const c = arcId ? ctx.ui.controls.get(arcId) : undefined;
    if (c?.kind !== 'knob') return;
    const v = Math.round(c.norm() * ARC.segments);
    const from = c.bipolar ? ARC.segments / 2 : 0;
    arc.geometry.setDrawRange(Math.min(from, v) * 6, Math.abs(v - from) * 6);
  };

  return {
    object: group,
    setHover(t) {
      hoverId = t && t.kind !== 'key' ? t.id : null;
      hover.knob = t?.kind === 'knob';
      hover.row = false;
      if (t?.kind === 'knob') {
        const k = knobOf(t.id);
        if (k) {
          onPanel(k.unit).add(ring);
          ring.material.color.set(k.unit.marks.hover);
          ring.geometry = rings[k.size];
          ring.position.set(k.x, k.y, LIFT);
        }
      } else if (t?.kind === 'option') {
        const o = OPTIONS.find((p) => p.id === t.id && p.index === t.index);
        // Pads light up themselves
        if (o && !o.pad) {
          hover.row = true;
          onPanel(o.unit).add(row);
          row.material.color.set(o.unit.marks.hover);
          row.scale.set(o.hit.w, o.hit.h, 1);
          row.position.set(o.hit.x, o.hit.y, LIFT / 2);
        }
      }
      stale = changed = true;
    },
    setFocus(t) {
      focusId = t && t.kind !== 'key' ? t.id : null;
      focus.visible = false;
      focus.rotation.x = 0;
      const show = (parent: THREE.Object3D, geometry: THREE.BufferGeometry, x: number, y: number) => {
        parent.add(focus);
        focus.geometry = geometry;
        focus.position.set(x, y, LIFT);
        focus.visible = true;
      };
      if (t?.kind === 'knob') {
        const k = knobOf(t.id);
        if (k) show(onPanel(k.unit), circles.get(k.unit)![k.size], k.x, k.y);
      } else if (t?.kind === 'button' && t.id === POWER.id) {
        show(onPanel(SYNTH_UNIT), powerCircle, POWER.x, POWER.y);
      } else if (t?.kind === 'button') {
        const b = BUTTONS.find((p) => p.id === t.id);
        if (b) {
          const area = buttonArea(b);
          const w = Math.max(area.w, labelWidth(b.unit, b.label) + 0.3);
          show(onPanel(b.unit), rect(b.unit, w, area.h), area.x, area.y);
        }
      } else if (t?.kind === 'option') {
        const o = OPTIONS.find((p) => p.id === t.id && p.index === t.index);
        if (o?.pad) show(onPanel(o.unit), rect(o.unit, o.hit.w, o.hit.h), o.hit.x, o.hit.y);
        else if (o) {
          // Slimmer than the hit area so the rows above and below stay readable, but never cutting its own label
          const left = o.hit.x - o.hit.w / 2;
          const right = Math.max(left + o.hit.w, o.x + OPTION_TEXT_X + labelWidth(o.unit, o.text) + 0.12);
          show(onPanel(o.unit), rect(o.unit, right - left, o.hit.h - 0.12), (left + right) / 2, o.hit.y);
        }
      } else if (t?.kind === 'wheel') {
        const w = WHEEL_SLOTS.find((p) => p.id === t.id);
        if (w) {
          show(group, wheelRect, 0, 0);
          focus.rotation.x = -Math.PI / 2;
          focus.position.set(w.x, CHEEK.y + LIFT, w.z);
        }
      }
      stale = changed = true;
    },
    setPressed(id, on) {
      if (on) pressed.add(id);
      else pressed.delete(id);
      if (on) showArc(id, Infinity);
      else if (arcId === id) arcLeft = ARC.hold + ARC.fade;
      stale = true;
    },
    knobChanged(id) {
      // Also for the mouse wheel and arrow keys, which never "press" the knob
      if (pressed.has(id)) arcStale = stale = true;
      else if (id === hoverId || id === focusId) showArc(id, ARC.hold + ARC.fade);
    },
    update(dt) {
      if (!stale) return 0;
      stale = false;
      let flags = changed ? DIRTY : 0;
      changed = false;
      for (const [mesh, on, max] of [[ring, hover.knob, 0.55], [row, hover.row, 0.1]] as const) {
        const goal = on ? max : 0;
        const m = mesh.material;
        if (m.opacity === goal) continue;
        m.opacity = approach(m.opacity / max, on ? 1 : 0, dt, 0.12) * max;
        if (Math.abs(m.opacity - goal) < 1e-3) m.opacity = goal;
        else stale = true;
        mesh.visible = m.opacity > 0;
        flags |= DIRTY;
      }
      if (arcId) {
        if (arcStale) {
          arcStale = false;
          updateArc();
          flags |= DIRTY;
        }
        if (arcLeft !== Infinity) {
          arcLeft -= dt;
          if (arcLeft > 0) stale = true;
        }
        const opacity = THREE.MathUtils.clamp(arcLeft / ARC.fade, 0, 1) * ARC.opacity;
        if (opacity !== arc.material.opacity) {
          arc.material.opacity = opacity;
          flags |= DIRTY;
        }
        arc.visible = opacity > 0;
        if (arcLeft <= 0) arcId = null;
      }
      return stale ? flags | ACTIVE : flags;
    },
    dispose() {
      for (const set of [rings, arcs, ...circles.values()]) for (const g of Object.values(set)) g.dispose();
      for (const g of rects.values()) g.dispose();
      wheelRect.dispose();
    },
  };
}
