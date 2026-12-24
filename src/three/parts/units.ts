import * as THREE from 'three';
import {
  PART,
  SEQ,
  SYNTH,
  type ButtonPlacement,
  type Device,
  type KnobPlacement,
  type PanelPlane,
  type SelectPlacement,
  type WindowPlacement,
} from '../layout';
import { rad } from './common';

/** One piece of gear on the desk. Its parts are placed in panel space; `matrix` leads from there to synth space. */
export interface Unit {
  device: Device;
  matrix: THREE.Matrix4;
  /** Hover marks and the focus frame (line, outer edge) have to stand out from the case. */
  marks: { hover: string; focus: string; edge: string };
}

const matrixOf = (p: PanelPlane) =>
  new THREE.Matrix4().makeRotationX(-rad(90 - p.tiltDeg)).setPosition(p.x, p.originY, p.originZ);

export const SYNTH_UNIT: Unit = {
  device: SYNTH,
  matrix: matrixOf(SYNTH.panel),
  marks: { hover: '#e8e2d0', focus: '#fff8e6', edge: '#141312' },
};
export const SEQ_UNIT: Unit = {
  device: SEQ,
  matrix: matrixOf(SEQ.panel),
  marks: { hover: '#2a2826', focus: '#2a2826', edge: '#fff8e6' },
};
export const UNITS: readonly Unit[] = [SYNTH_UNIT, SEQ_UNIT];

/** A placed part together with its control id and the unit it sits on. */
type Placed<T> = T & { id: string; unit: Unit };

const placed = UNITS.flatMap((unit) => Object.entries(unit.device.controls).map(([id, c]) => ({ ...c, id, unit })));
const ofKind = <T extends { kind: string }>(kind: T['kind']) => placed.filter((c) => c.kind === kind) as unknown as Placed<T>[];

export const KNOBS = ofKind<KnobPlacement>('knob');
export const BUTTONS = ofKind<ButtonPlacement>('button');
export const SELECTS = ofKind<SelectPlacement>('select');
export const WINDOWS = ofKind<WindowPlacement>('window');
/** Every option of every selector; `pad` is set when it is a pad instead of a small LED. */
export const OPTIONS = SELECTS.flatMap((s) => s.options.map((o, index) => ({ ...o, id: s.id, unit: s.unit, index, pad: s.pad })));

// ---------------------------------------------------------------- caps
interface CapShape {
  w: number;
  d: number;
  h: number;
  press: number;
  radius: number;
  led: { w: number; d: number; dy: number };
}
export type CapStyle = 'small' | 'large' | 'pad';

const { button, buttonLg, pad } = PART;
const padSize = SELECTS.find((s) => s.pad)?.pad ?? { w: 1, h: 1 };
export const CAP: Record<CapStyle, CapShape> = {
  small: { ...button, radius: 0.09, led: { w: button.ledW, d: button.ledD, dy: button.ledDy } },
  large: { ...buttonLg, radius: 0.09, led: { w: buttonLg.ledW, d: buttonLg.ledD, dy: buttonLg.ledDy } },
  pad: { ...pad, w: padSize.w, d: padSize.h, led: { w: pad.ledW, d: pad.ledD, dy: pad.ledDy } },
};

/** Everything that is pressed: buttons, and the pads of a selector (these have an `index`). */
export const CAPS = [
  ...BUTTONS.map((b) => ({
    id: b.id,
    index: undefined as number | undefined,
    unit: b.unit,
    x: b.x,
    y: b.y,
    color: b.color,
    style: (b.cap === 'lg' ? 'large' : 'small') as CapStyle,
  })),
  ...OPTIONS.filter((o) => o.pad).map((o) => ({
    id: o.id,
    index: o.index as number | undefined,
    unit: o.unit,
    x: o.x,
    y: o.y,
    color: 'blue' as const,
    style: 'pad' as CapStyle,
  })),
];
export type Cap = (typeof CAPS)[number];

/** Area of a button on the panel surface that reacts, label included. */
export const buttonArea = (b: { x: number; y: number; cap?: 'lg' }) => {
  const s = b.cap === 'lg' ? buttonLg : button;
  return { x: b.x, y: b.y + s.hitDy, w: s.hitW, h: s.hitD };
};
