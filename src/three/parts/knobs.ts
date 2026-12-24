import * as THREE from 'three';
import { mergeGeometries, toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { KnobControl } from '../../ui/control';
import { PART, type KnobSize } from '../layout';
import { ACTIVE, DIRTY, approach, follow, instanced, knobAngle, paint, shadowed, type Part, type PartContext } from './common';
import { KNOBS } from './units';

const SEGMENTS = 72;
const GROOVE = 0.055;

/** Skirt, grooved body, dished top and a cream pointer; pointer at 12 o'clock (+y). */
function createKnobGeometry(r: number, h: number) {
  // [radius factor, height, grooved]
  const profile: [number, number, boolean][] = [
    [1, 0, false], [1, 0.1, false], [0.98, 0.14, false], [0.93, 0.19, false], [0.9, 0.24, true],
    [0.86, h - 0.12, true], [0.845, h - 0.05, false], [0.8, h, false], [0.72, h, false], [0.7, h - 0.04, false],
  ];
  const point = ([k, z, grooved]: [number, number, boolean], i: number) => {
    const a = (i / SEGMENTS) * Math.PI * 2;
    const rr = r * k - (grooved && i % 3 === 0 ? GROOVE : 0);
    return [Math.sin(a) * rr, Math.cos(a) * rr, z];
  };
  const v: number[] = [];
  for (let j = 0; j < profile.length - 1; j++) {
    for (let i = 0; i < SEGMENTS; i++) {
      const a = point(profile[j], i);
      const b = point(profile[j], i + 1 === SEGMENTS ? 0 : i + 1);
      const c = point(profile[j + 1], i);
      const d = point(profile[j + 1], i + 1 === SEGMENTS ? 0 : i + 1);
      v.push(...a, ...c, ...b, ...b, ...c, ...d);
    }
  }
  const last = profile[profile.length - 1];
  for (let i = 0; i < SEGMENTS; i++) v.push(...point(last, i), 0, 0, last[1], ...point(last, i + 1 === SEGMENTS ? 0 : i + 1));
  const raw = new THREE.BufferGeometry();
  raw.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
  const body = toCreasedNormals(raw, 0.6);

  const top = new THREE.BoxGeometry(0.13, r * 0.62, 0.05).translate(0, r * 0.52, h);
  const side = new THREE.BoxGeometry(0.13, 0.05, h - 0.34).rotateX(0.03).translate(0, r * 0.885, h / 2 + 0.05);
  const parts = [paint(body, '#1f1e1d'), paint(top, '#efe8d6'), paint(side, '#efe8d6')];
  const merged = mergeGeometries(parts);
  for (const g of parts) g.dispose();
  return merged;
}

export interface Knobs extends Part {
  setHover(id: string | null): void;
  setPressed(id: string, on: boolean): void;
  /** Called with a knob whose value just changed. */
  onChange(fn: (id: string) => void): void;
}

/** Knobs of all units (synth space). */
export function createKnobs(ctx: PartContext): Knobs {
  const group = new THREE.Group();
  const material = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.42, clearcoat: 0.15, clearcoatRoughness: 0.5 });
  const meshes = {} as Record<KnobSize, THREE.InstancedMesh>;
  for (const size of ['sm', 'md', 'lg'] as const) {
    const { r, h } = PART.knob[size];
    meshes[size] = shadowed(instanced(createKnobGeometry(r, h), material, KNOBS.filter((k) => k.size === size).length));
    group.add(meshes[size]);
  }

  const next: Record<KnobSize, number> = { sm: 0, md: 0, lg: 0 };
  let onChange: ((id: string) => void) | undefined;
  let stale = true;
  const items = KNOBS.flatMap((k) => {
    const index = next[k.size]++;
    const control = ctx.ui.controls.get(k.id);
    const known = control?.kind === 'knob' ? (control as KnobControl) : undefined;
    const item = { ...k, mesh: meshes[k.size], index, control: known, shown: NaN, moving: true, hover: 0, hovered: false, pressed: false };
    if (known) {
      ctx.onDispose(
        known.subscribe(() => {
          item.moving = stale = true;
          onChange?.(k.id);
        }),
      );
    }
    return [item];
  });

  const matrix = new THREE.Matrix4();
  const color = new THREE.Color();
  return {
    object: group,
    onChange: (fn) => (onChange = fn),
    setHover(id) {
      for (const k of items) k.hovered = k.id === id;
      stale = true;
    },
    setPressed(id, on) {
      for (const k of items) if (k.id === id) k.pressed = on;
    },
    update(dt) {
      if (!stale) return 0;
      stale = false;
      let flags = 0;
      for (const k of items) {
        if (k.moving) {
          const target = k.control?.norm() ?? 0;
          const snap = k.pressed || ctx.motion.reduced || Number.isNaN(k.shown);
          k.shown = snap ? target : follow(k.shown, target, dt, 0.04);
          k.moving = k.shown !== target;
          k.mesh.setMatrixAt(k.index, matrix.makeRotationZ(-knobAngle(k.shown)).setPosition(k.x, k.y, 0).premultiply(k.unit.matrix));
          k.mesh.instanceMatrix.needsUpdate = true;
          flags |= DIRTY;
        }
        const goal = k.hovered ? 1 : 0;
        if (k.hover !== goal || !k.mesh.instanceColor) {
          k.hover = approach(k.hover, goal, dt, 0.12);
          k.mesh.setColorAt(k.index, color.setScalar(1 + 0.25 * k.hover));
          k.mesh.instanceColor!.needsUpdate = true;
          flags |= DIRTY;
        }
        if (k.moving || k.hover !== goal) stale = true;
      }
      return stale ? flags | ACTIVE : flags;
    },
  };
}
