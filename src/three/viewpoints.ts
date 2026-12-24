import * as THREE from 'three';
import { BODY, CONTROLS, SEQ, SEQ_PANEL, type Placement, type Rect } from './layout';
import { SEQ_UNIT, SYNTH_UNIT, type Unit } from './parts/units';

/** Direction is kept as angles so moves orbit around the synth instead of cutting through it. */
export interface Pose {
  /** Degrees around the synth: 0 = front, positive = from the right. */
  az: number;
  /** Degrees above the desk. */
  el: number;
  dist: number;
  target: THREE.Vector3;
}

export interface Viewport {
  width: number;
  height: number;
  /** Pixels covered by the bar at the bottom. */
  bottom: number;
}

export const FOV = 24;

/** Every control of both devices. */
export const CONTROLS_BY_ID: Readonly<Record<string, Placement | undefined>> = { ...CONTROLS, ...SEQ.controls };

/** Upper edge of the sequencer, the rearmost point of the set-up. */
const SEQ_BACK_Z = 2 * SEQ_PANEL.originZ - SEQ_PANEL.frontEdgeZ;

/** How far the viewer may go. */
export const LIMITS = {
  elevation: [8, 86],
  distance: [28, 260],
  /** Tall screens need more room to fit the full width. */
  distancePortrait: 480,
  target: new THREE.Box3(new THREE.Vector3(-32, 0, -40), new THREE.Vector3(32, 14, 22)),
  /** Both devices plus some air: the viewer stays outside. */
  keepOut: new THREE.Box3(
    new THREE.Vector3(-BODY.totalW / 2 - 4, -1, SEQ_BACK_Z - 4),
    new THREE.Vector3(BODY.totalW / 2 + 4, 18, BODY.frontZ + 4),
  ),
} as const;

export interface Preset {
  id: string;
  name: string;
  /** Asking for the preset again steps through these. */
  frames: readonly Frame[];
  /** Used instead of `frames` on tall screens. */
  portrait?: readonly Frame[];
}

interface Frame {
  az: number;
  el: number;
  margin: number;
  points: THREE.Vector3[];
  /** Layout sections this frame is a good view of. */
  sections?: readonly string[];
  /** Rest the points on the bottom edge instead of centring them. */
  bottomAlign?: boolean;
}

const box = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) =>
  [x0, x1].flatMap((x) => [y0, y1].flatMap((y) => [z0, z1].map((z) => new THREE.Vector3(x, y, z))));

const corners = (unit: Unit, r: Rect, height = 0) =>
  [-0.5, 0.5].flatMap((a) =>
    [-0.5, 0.5].map((b) => new THREE.Vector3(r.x + a * r.w, r.y + b * r.h, height).applyMatrix4(unit.matrix)),
  );
const sections = (unit: Unit, ids?: readonly string[]) =>
  unit.device.sections.filter((s) => !ids || ids.includes(s.id)).flatMap((s) => corners(unit, s));

const HALF_W = BODY.totalW / 2;
const SEQ_FACE = corners(SEQ_UNIT, { x: 0, y: 0, w: SEQ_PANEL.w, h: SEQ_PANEL.h }, SEQ_PANEL.thickness);
const OVERVIEW: Frame = {
  az: -7,
  el: 47,
  margin: 0.965,
  points: [...box(-HALF_W, HALF_W, 0, 7, BODY.backZ, BODY.frontZ), ...SEQ_FACE],
};
const close = (unit: Unit, el: number, ids: readonly string[], margin = 0.97): Frame => ({
  az: 0,
  el,
  margin,
  points: sections(unit, ids),
  sections: ids,
});

const SOUND = ['voice', 'osc1', 'osc2', 'mixer', 'lpf', 'hpf', 'filterEnv', 'ampEnv'];
const FX = ['effects', 'arp', 'chord'];
const FX_HALVES = [close(SYNTH_UNIT, 70, ['effects']), close(SYNTH_UNIT, 70, ['arp', 'chord'])];
const SEQ_HALVES = [close(SEQ_UNIT, 58, ['steps', 'slots']), close(SEQ_UNIT, 58, ['transport', 'clock'])];

/** In the order of the number keys and of the buttons in the bar. */
export const PRESETS: readonly Preset[] = [
  { id: 'overview', name: '全体', frames: [OVERVIEW] },
  { id: 'panel', name: 'パネル', frames: [{ az: 0, el: 74, margin: 0.985, points: sections(SYNTH_UNIT) }] },
  {
    id: 'keys',
    name: '鍵盤',
    frames: [{ az: 0, el: 54, margin: 0.97, points: box(-31, 31, 6, 7.2, 5.2, BODY.frontZ) }],
    // Ten white keys at the bottom edge with the panel above them
    portrait: [{ az: 0, el: 54, margin: 0.98, points: box(-21.7, 1.8, 5.8, 7, 6.2, BODY.frontZ), bottomAlign: true }],
  },
  {
    id: 'sound',
    name: '音作り',
    frames: [
      close(SYNTH_UNIT, 70, SOUND, 0.985),
      close(SYNTH_UNIT, 70, ['voice', 'osc1', 'lpf', 'hpf']),
      close(SYNTH_UNIT, 70, ['osc2', 'mixer', 'filterEnv', 'ampEnv']),
    ],
  },
  {
    id: 'fx',
    name: 'FX・コード',
    frames: [close(SYNTH_UNIT, 70, FX, 0.985), ...FX_HALVES],
    portrait: FX_HALVES,
  },
  {
    id: 'seq',
    name: 'シーケンサー',
    frames: [{ az: 0, el: 58, margin: 0.97, points: SEQ_FACE, sections: ['steps', 'slots', 'transport', 'clock'] }, ...SEQ_HALVES],
    portrait: SEQ_HALVES,
  },
];

export const presetIndex = (id: string) =>
  Math.max(
    0,
    PRESETS.findIndex((p) => p.id === id),
  );

export function framesOf(i: number, vp: Viewport): readonly Frame[] {
  const { frames, portrait } = PRESETS[i];
  return portrait && isPortrait(vp) ? portrait : frames;
}

/** The widest frame that shows a control well, for bringing a focused part into view. */
export function viewOf(controlId: string, vp: Viewport): { preset: number; step: number } {
  const section = CONTROLS_BY_ID[controlId]?.section;
  if (!section) return { preset: presetIndex(controlId === 'pitch' || controlId === 'mod' ? 'keys' : 'overview'), step: 0 };
  for (let preset = 0; preset < PRESETS.length; preset++) {
    const step = framesOf(preset, vp).findIndex((f) => f.sections?.includes(section));
    if (step >= 0) return { preset, step };
  }
  return { preset: presetIndex('panel'), step: 0 };
}

export function solvePreset(i: number, step: number, vp: Viewport): Pose {
  const frames = framesOf(i, vp);
  // Turning the device can leave fewer frames than before
  return solve(frames[Math.min(step, frames.length - 1)], vp);
}

export const isPortrait = (vp: Viewport) => vp.width / vp.height < 0.8;

const DEG = Math.PI / 180;
/** Unit vector from the target towards the viewer. */
export function direction(az: number, el: number, out = new THREE.Vector3()) {
  return out.set(Math.sin(az * DEG) * Math.cos(el * DEG), Math.sin(el * DEG), Math.cos(az * DEG) * Math.cos(el * DEG));
}

/** Find the distance and centre at which every point of the frame fits the free part of the screen. */
function solve(f: Frame, vp: Viewport): Pose {
  const aspect = vp.width / vp.height;
  const camera = new THREE.PerspectiveCamera(FOV, aspect, 1, 1000);
  const dir = direction(f.az, f.el);
  const target = f.points.reduce((sum, p) => sum.add(p), new THREE.Vector3()).divideScalar(f.points.length);
  const covered = Math.min(0.5, vp.bottom / vp.height);
  const freeW = 2 * f.margin;
  const freeH = 2 * f.margin * (1 - covered);
  const right = new THREE.Vector3();
  const up = new THREE.Vector3();
  const p = new THREE.Vector3();
  let dist = 100;
  const place = () => {
    camera.position.copy(target).addScaledVector(dir, dist);
    camera.lookAt(target);
    camera.updateMatrixWorld();
  };
  for (let i = 0; i < 60; i++) {
    place();
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (const q of f.points) {
      p.copy(q).project(camera);
      x0 = Math.min(x0, p.x);
      x1 = Math.max(x1, p.x);
      y0 = Math.min(y0, p.y);
      y1 = Math.max(y1, p.y);
    }
    dist *= Math.max((x1 - x0) / freeW, (y1 - y0) / freeH) ** 0.8;
    const centreY = f.bottomAlign ? -1 + 2 * covered + 0.03 + (y1 - y0) / 2 : covered;
    const k = dist * Math.tan((FOV / 2) * DEG) * 0.8;
    right.setFromMatrixColumn(camera.matrixWorld, 0);
    up.setFromMatrixColumn(camera.matrixWorld, 1);
    target.addScaledVector(right, ((x0 + x1) / 2) * k * aspect).addScaledVector(up, ((y0 + y1) / 2 - centreY) * k);
  }
  return { az: f.az, el: f.el, dist, target };
}
