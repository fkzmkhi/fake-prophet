import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type { HitTarget } from '../hardware';
import { PART } from '../layout';
import { ACTIVE, DIRTY, SHADOW, approach, instanced, shadowed, type Part, type PartContext } from './common';
import { LED, LED_OFF, createLedMaterial, type Leds } from './leds';
import { CAP, CAPS, OPTIONS, SELECTS, SEQ_UNIT, type Cap, type CapStyle, type Unit } from './units';

/** Part of the cap that stays inside the case. */
const SUNK = 0.2;
const LOOK: Record<CapStyle, { roughness: number; segments: number; halo: [number, number] }> = {
  small: { roughness: 0.6, segments: 3, halo: [1.7, 1.1] },
  large: { roughness: 0.62, segments: 2, halo: [2.8, 1.2] },
  pad: { roughness: 0.75, segments: 2, halo: [4, 1.5] },
};
/** The first pad is the user's own pattern. */
const capColor = (c: Cap) => (c.style === 'small' ? '#5a5751' : c.style === 'large' ? '#33312e' : c.index === 0 ? '#6a655c' : '#4a4742');

const haloAt = (unit: Unit, x: number, y: number, z: number, w: number, h: number) =>
  new THREE.Matrix4().makeScale(w, h, 1).setPosition(x, y, z).premultiply(unit.matrix);

/** Lights the LED of the chosen option; `leds` is in the order of the layout's options. */
function followSelect(ctx: PartContext, leds: Leds, id: string, ids: readonly number[]) {
  const control = ctx.ui.controls.get(id);
  const options = SELECTS.find((s) => s.id === id)?.options;
  if (control?.kind !== 'select' || !options) return;
  // Matched by value: the 2D panel may list the options in another order
  const order = control.options.map((o) => options.findIndex((p) => p.value === o.value));
  const sync = () => {
    const current = order[control.index()];
    ids.forEach((led, i) => leds.set(led, i === current ? LED.blue : LED_OFF.blue, i === current));
  };
  sync();
  ctx.onDispose(control.subscribe(sync));
}

export interface Caps extends Part {
  setHover(target: HitTarget | null): void;
  setPressed(target: HitTarget, on: boolean): void;
}

/** Buttons and pads with an LED window, of all units (synth space). */
export function createCaps(ctx: PartContext, leds: Leds): Caps {
  const group = new THREE.Group();
  const meshes = {} as Record<CapStyle, { caps: THREE.InstancedMesh; windows: THREE.InstancedMesh }>;
  for (const style of Object.keys(CAP) as CapStyle[]) {
    const n = CAPS.filter((c) => c.style === style).length;
    const { w, d, h, radius, led } = CAP[style];
    const { roughness, segments } = LOOK[style];
    const caps = shadowed(
      instanced(new RoundedBoxGeometry(w, d, h + SUNK, segments, radius), new THREE.MeshPhysicalMaterial({ roughness }), n),
    );
    const windows = instanced(new RoundedBoxGeometry(led.w, led.d, 0.06, 2, 0.03), createLedMaterial(), n);
    meshes[style] = { caps, windows };
    group.add(caps, windows);
  }

  const color = new THREE.Color();
  const next: Record<CapStyle, number> = { small: 0, large: 0, pad: 0 };
  const items = CAPS.map((c) => {
    const slot = next[c.style]++;
    const { caps, windows } = meshes[c.style];
    const { led, h } = CAP[c.style];
    const [hw, hh] = LOOK[c.style].halo;
    const id = leds.add({
      mesh: windows,
      index: slot,
      off: LED_OFF[c.color],
      flash: LED[c.color],
      halo: haloAt(c.unit, c.x, c.y + led.dy, h + 0.05, hw, hh),
      fade: 0.08,
      live: false,
    });
    const base = new THREE.Color(capColor(c));
    caps.setColorAt(slot, base);
    const control = ctx.ui.controls.get(c.id);
    if (control?.kind === 'button') {
      const sync = () => {
        const on = control.isOn();
        leds.set(id, on ? LED[c.color] : LED_OFF[c.color], on);
      };
      sync();
      ctx.onDispose(control.subscribe(sync));
    }
    return { ...c, slot, caps, windows, led: id, base, travel: -1, held: false, tapped: false, hover: 0, hovered: false };
  });
  for (const s of SELECTS) if (s.pad) followSelect(ctx, leds, s.id, items.filter((c) => c.id === s.id).map((c) => c.led));

  let stale = true;
  const matrix = new THREE.Matrix4();
  const place = (mesh: THREE.InstancedMesh, c: (typeof items)[number], dy: number, z: number) => {
    mesh.setMatrixAt(c.slot, matrix.makeTranslation(c.x, c.y + dy, z).premultiply(c.unit.matrix));
    mesh.instanceMatrix.needsUpdate = true;
  };
  const matches = (c: Cap, t: HitTarget | null) =>
    (t?.kind === 'button' && t.id === c.id) || (t?.kind === 'option' && t.id === c.id && t.index === c.index);

  return {
    object: group,
    setHover(t) {
      for (const c of items) c.hovered = matches(c, t);
      stale = true;
    },
    setPressed(t, on) {
      for (const c of items) {
        if (!matches(c, t)) continue;
        c.held = on;
        if (on) c.tapped = true; // a quick tap still travels all the way down
      }
      stale = true;
    },
    update(dt) {
      if (!stale) return 0;
      stale = false;
      let flags = 0;
      for (const c of items) {
        const down = c.held || c.tapped ? 1 : 0;
        if (c.travel !== down) {
          if (ctx.motion.reduced) c.travel = down;
          else c.travel = c.travel < 0 ? 0 : approach(c.travel, down, dt, down ? 0.06 : 0.11);
          if (c.travel === 1) c.tapped = false;
          const { h, press, led } = CAP[c.style];
          const sink = c.travel * press;
          place(c.caps, c, 0, (h - SUNK) / 2 - sink);
          place(c.windows, c, led.dy, h + 0.01 - sink);
          flags |= DIRTY | SHADOW;
        }
        const goal = c.hovered ? 1 : 0;
        if (c.hover !== goal) {
          c.hover = approach(c.hover, goal, dt, 0.12);
          c.caps.setColorAt(c.slot, color.copy(c.base).multiplyScalar(1 + 0.25 * c.hover));
          c.caps.instanceColor!.needsUpdate = true;
          flags |= DIRTY;
        }
        if (c.travel !== (c.held || c.tapped ? 1 : 0) || c.hover !== goal) stale = true;
      }
      return stale ? flags | ACTIVE : flags;
    },
  };
}

/** A single round LED lying on a panel. */
export interface Lamp {
  unit: Unit;
  x: number;
  y: number;
  /** Relative to the LEDs of the selectors. */
  scale: number;
  color: 'blue' | 'amber';
  halo: number;
}

/**
 * Round LEDs: one per option of the selectors plus `extra` single ones, whose ids are returned.
 * On the light case of the sequencer they sit in a black ring. Their state only changes through Leds.
 */
export function createLamps(ctx: PartContext, leds: Leds, extra: readonly Lamp[]) {
  const options = OPTIONS.filter((o) => !o.pad);
  const lamps: Lamp[] = [
    ...options.map((o) => ({ unit: o.unit, x: o.x, y: o.y, scale: 1, color: 'blue' as const, halo: o.unit === SEQ_UNIT ? 0.9 : 1.1 })),
    ...extra,
  ];
  const { r } = PART.selectLed;
  const mesh = instanced(new THREE.CylinderGeometry(r * 0.82, r, 0.1, 16).rotateX(Math.PI / 2), createLedMaterial(), lamps.length);
  const ringed = lamps.filter((l) => l.unit === SEQ_UNIT);
  const rings = shadowed(
    instanced(
      new THREE.CylinderGeometry(PART.bezel.r, PART.bezel.r, PART.bezel.h, 24).rotateX(Math.PI / 2),
      new THREE.MeshPhysicalMaterial({ color: '#33312e', roughness: 0.62 }),
      ringed.length,
    ),
    false,
  );
  const matrix = new THREE.Matrix4();
  const place = (m: THREE.InstancedMesh, i: number, l: Lamp, z: number) =>
    m.setMatrixAt(i, matrix.makeScale(l.scale, l.scale, 1).setPosition(l.x, l.y, z).premultiply(l.unit.matrix));
  ringed.forEach((l, i) => place(rings, i, l, 0.012));
  const ids = lamps.map((l, i) => {
    place(mesh, i, l, 0.04);
    return leds.add({
      mesh,
      index: i,
      off: LED_OFF[l.color],
      flash: LED[l.color],
      halo: haloAt(l.unit, l.x, l.y, 0.12, l.halo, l.halo),
      fade: 0.08,
      live: false,
    });
  });
  for (const s of SELECTS) if (!s.pad) followSelect(ctx, leds, s.id, ids.filter((_, i) => options[i]?.id === s.id));
  const object = new THREE.Group();
  object.add(mesh, rings);
  return { object, extra: ids.slice(options.length) };
}
