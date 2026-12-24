import * as THREE from 'three';
import type { HitTarget } from '../hardware';
import { BODY, CHEEK, KEYBED, PANEL, PART, POWER, WHEELS } from '../layout';
import { BLACK_KEYS, KEYS, WHITE_KEYS, keyLength, keyTopY } from './key-layout';
import { PANEL_REAR, WHEEL_SLOTS } from './placement';
import { BUTTONS, CAP, CAPS, KNOBS, OPTIONS, SYNTH_UNIT, UNITS, buttonArea, type Unit } from './units';
import { createWoodShape } from './wood-profile';

type Vec3 = readonly [number, number, number];
interface Box {
  min: Vec3;
  max: Vec3;
}

const EPS = 1e-9;
const box = (min: Vec3, max: Vec3): Box => ({ min, max });
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/** Distance along the ray to the box, or Infinity. */
function hitBox(o: THREE.Vector3, d: THREE.Vector3, b: Box) {
  let near = 0;
  let far = Infinity;
  for (let i = 0; i < 3; i++) {
    const p = o.getComponent(i);
    const v = d.getComponent(i);
    if (Math.abs(v) < EPS) {
      if (p < b.min[i] || p > b.max[i]) return Infinity;
      continue;
    }
    const a = (b.min[i] - p) / v;
    const c = (b.max[i] - p) / v;
    near = Math.max(near, Math.min(a, c));
    far = Math.min(far, Math.max(a, c));
  }
  return near <= far ? near : Infinity;
}

/** Upright (+z) cylinder standing on z=0. */
function hitCylinder(o: THREE.Vector3, d: THREE.Vector3, x: number, y: number, r: number, h: number) {
  const ox = o.x - x;
  const oy = o.y - y;
  if (Math.abs(d.z) > EPS) {
    const t = (h - o.z) / d.z;
    if (t > 0 && (ox + d.x * t) ** 2 + (oy + d.y * t) ** 2 <= r * r) return t;
  }
  const a = d.x * d.x + d.y * d.y;
  if (a < EPS) return Infinity;
  const b = ox * d.x + oy * d.y;
  const disc = b * b - a * (ox * ox + oy * oy - r * r);
  if (disc < 0) return Infinity;
  const t = (-b - Math.sqrt(disc)) / a;
  const z = o.z + d.z * t;
  return t > 0 && z >= 0 && z <= h ? t : Infinity;
}

const inRect = (x: number, y: number, r: { x: number; y: number; w: number; h: number }) =>
  Math.abs(x - r.x) <= r.w / 2 && Math.abs(y - r.y) <= r.h / 2;

/** What can be hit on the panel of one unit, in its panel space. */
const surfaces = UNITS.map((unit) => ({
  unit,
  panel: unit.device.panel,
  knobs: KNOBS.filter((k) => k.unit === unit).map((k) => ({ ...k, ...PART.knob[k.size] })),
  caps: CAPS.filter((c) => c.unit === unit).map((c) => {
    const { w, d, h } = CAP[c.style];
    return { ...c, box: box([c.x - w / 2, c.y - d / 2, 0], [c.x + w / 2, c.y + d / 2, h]) };
  }),
  buttons: BUTTONS.filter((b) => b.unit === unit).map((b) => ({ id: b.id, area: buttonArea(b) })),
  options: OPTIONS.filter((o) => o.unit === unit),
}));
type Surface = (typeof surfaces)[number];

const capTarget = (c: { id: string; index?: number }): HitTarget =>
  c.index === undefined ? { kind: 'button', id: c.id } : { kind: 'option', id: c.id, index: c.index };

const blackBoxes = BLACK_KEYS.map((k) =>
  box(
    [k.x - KEYBED.blackW / 2, KEYBED.whiteTopY, KEYBED.backZ],
    [k.x + KEYBED.blackW / 2, KEYBED.whiteTopY + KEYBED.blackH, KEYBED.backZ + KEYBED.blackLen],
  ),
);

const wheelTop = WHEELS.axisY + WHEELS.radius;
/** Half length of the part of the wheel that sticks out of the cheek. */
const wheelHalf = Math.sqrt(WHEELS.radius ** 2 - (CHEEK.y - WHEELS.axisY) ** 2);
const wheelBoxes = WHEEL_SLOTS.map((w) =>
  box([w.x - WHEELS.slotW / 2, CHEEK.y, w.z - wheelHalf], [w.x + WHEELS.slotW / 2, wheelTop, w.z + wheelHalf]),
);

const half = BODY.innerW / 2;
/** Solid parts that shield whatever lies behind them. The sloped panel is checked separately. */
const occluders = [
  box([-half, 1, BODY.frontZ - 1], [half, 6, BODY.frontZ]), // front rail
  box([-half, 0.8, PANEL_REAR.z - 0.7], [half, PANEL_REAR.y, PANEL_REAR.z]), // back
  box([-half, 6.15, PANEL.frontEdgeZ], [half, PANEL.frontEdgeY, KEYBED.backZ]), // key lamp strip
];

const woodOutline = createWoodShape().getPoints(8);
const woodMaxY = Math.max(...woodOutline.map((p) => p.y));
const WOOD_SAMPLES = 10;

function insideWood(z: number, y: number) {
  const x = -z;
  let inside = false;
  for (let i = 0, j = woodOutline.length - 1; i < woodOutline.length; j = i++) {
    const a = woodOutline[i];
    const b = woodOutline[j];
    if (a.y > y !== b.y > y && x < ((b.x - a.x) * (y - a.y)) / (b.y - a.y) + a.x) inside = !inside;
  }
  return inside;
}

/** Does a side board block the ray before distance t? */
function woodBlocks(o: THREE.Vector3, d: THREE.Vector3, t: number) {
  if (Math.abs(d.x) < EPS) return false;
  for (let side = -1; side <= 1; side += 2) {
    const a = (side * half - o.x) / d.x;
    const b = (side * (half + BODY.woodT) - o.x) / d.x;
    const from = Math.max(0, Math.min(a, b));
    const to = Math.min(t, Math.max(a, b));
    if (from >= to || Math.min(o.y + d.y * from, o.y + d.y * to) > woodMaxY) continue;
    for (let i = 0; i <= WOOD_SAMPLES; i++) {
      const s = from + ((to - from) * i) / WOOD_SAMPLES;
      if (insideWood(o.z + d.z * s, o.y + d.y * s)) return true;
    }
  }
  return false;
}

/** Target areas on the panel surface, larger than the parts themselves. */
function hitPrint(s: Surface, x: number, y: number): HitTarget | null {
  for (const b of s.buttons) if (inRect(x, y, b.area)) return { kind: 'button', id: b.id };
  for (const o of s.options) if (inRect(x, y, o.hit)) return { kind: 'option', id: o.id, index: o.index };
  for (const k of s.knobs) {
    const r = k.r * PART.knob.hitScale;
    if ((x - k.x) ** 2 + (y - k.y) ** 2 <= r * r) return { kind: 'knob', id: k.id };
  }
  return null;
}

/** Closed-form picking against layout.ts; no meshes involved. */
export function createHitTest(root: THREE.Object3D) {
  const toPanel = surfaces.map((s) => s.unit.matrix.clone().invert());
  const inverse = new THREE.Matrix4();
  const world = new THREE.Ray();
  const local = new THREE.Ray();

  return (raycaster: THREE.Raycaster): HitTarget | null => {
    world.copy(raycaster.ray).applyMatrix4(inverse.copy(root.matrixWorld).invert());
    const { origin: o, direction: d } = world;
    const { origin: po, direction: pd } = local;

    let best = Infinity;
    let hit: HitTarget | null = null;

    // ---- sloped panels ----
    for (let u = 0; u < surfaces.length; u++) {
      const s = surfaces[u];
      local.copy(world).applyMatrix4(toPanel[u]);
      const tPanel = Math.abs(pd.z) > EPS ? -po.z / pd.z : -1;
      const px = po.x + pd.x * tPanel;
      const py = po.y + pd.y * tPanel;
      const crosses = tPanel > 0 && Math.abs(px) <= s.panel.w / 2 && Math.abs(py) <= s.panel.h / 2;
      if (po.z > 0) {
        for (const k of s.knobs) {
          const t = hitCylinder(po, pd, k.x, k.y, k.r, k.h);
          if (t >= best) continue;
          best = t;
          hit = { kind: 'knob', id: k.id };
        }
        if (s.unit === SYNTH_UNIT) {
          const t = Math.min(
            hitCylinder(po, pd, POWER.x, POWER.y, POWER.ringR, POWER.ringH),
            hitCylinder(po, pd, POWER.x, POWER.y, POWER.capR, POWER.capH),
          );
          if (t < best) {
            best = t;
            hit = { kind: 'button', id: POWER.id };
          }
        }
        for (const c of s.caps) {
          const t = hitBox(po, pd, c.box);
          if (t >= best) continue;
          best = t;
          hit = capTarget(c);
        }
      }
      if (crosses && tPanel < best) {
        best = tPanel; // hides whatever is below or behind it
        hit = po.z > 0 ? hitPrint(s, px, py) : null;
      }
    }

    // ---- keys and wheels ----
    let onBlack = false;
    for (let i = 0; i < blackBoxes.length; i++) {
      const t = hitBox(o, d, blackBoxes[i]);
      if (t >= best) continue;
      best = t;
      onBlack = true;
      hit = { kind: 'key', midi: BLACK_KEYS[i].midi, depth: clamp01((o.z + d.z * t - KEYBED.backZ) / KEYBED.blackLen) };
    }
    if (!onBlack && d.y < -EPS) {
      const t = (KEYBED.whiteTopY - o.y) / d.y;
      const z = o.z + d.z * t;
      const i = Math.floor((o.x + d.x * t - KEYBED.x0) / KEYBED.pitch);
      if (t > 0 && t < best && i >= 0 && i < WHITE_KEYS.length && z >= KEYBED.backZ && z <= KEYBED.frontZ) {
        best = t;
        hit = { kind: 'key', midi: WHITE_KEYS[i].midi, depth: clamp01((z - KEYBED.backZ) / keyLength(false)) };
      }
    }
    for (let i = 0; i < wheelBoxes.length; i++) {
      const t = hitBox(o, d, wheelBoxes[i]);
      if (t >= best) continue;
      best = t;
      hit = { kind: 'wheel', id: WHEEL_SLOTS[i].id };
    }

    if (!hit) return null;
    for (const b of occluders) if (hitBox(o, d, b) < best - 1e-3) return null;
    return woodBlocks(o, d, best - 1e-3) ? null : hit;
  };
}

/** Top centre of a target in synth space; a key's anchor follows its `depth`. */
export function anchorInSynth(target: HitTarget, out: THREE.Vector3): THREE.Vector3 {
  out.set(0, 0, 0);
  const onPanel = (unit: Unit, x: number, y: number, h: number) => out.set(x, y, h).applyMatrix4(unit.matrix);
  switch (target.kind) {
    case 'knob': {
      const k = KNOBS.find((c) => c.id === target.id);
      return k ? onPanel(k.unit, k.x, k.y, PART.knob[k.size].h) : out;
    }
    case 'button': {
      if (target.id === POWER.id) return onPanel(SYNTH_UNIT, POWER.x, POWER.y, POWER.capH);
      const c = CAPS.find((b) => b.id === target.id);
      return c ? onPanel(c.unit, c.x, c.y, CAP[c.style].h) : out;
    }
    case 'option': {
      const o = OPTIONS.find((c) => c.id === target.id && c.index === target.index);
      if (!o) return out;
      return o.pad ? onPanel(o.unit, o.x, o.y, CAP.pad.h) : onPanel(o.unit, o.hit.x, o.hit.y, 0);
    }
    case 'wheel': {
      const w = WHEEL_SLOTS.find((c) => c.id === target.id);
      return w ? out.set(w.x, wheelTop, w.z) : out;
    }
    case 'key': {
      const k = KEYS.find((c) => c.midi === target.midi);
      return k ? out.set(k.x, keyTopY(k.black), KEYBED.backZ + clamp01(target.depth) * keyLength(k.black)) : out;
    }
  }
}
