import type { Curve } from '../audio/params';
import { createEmitter, dragToNorm, wheelToNorm, type KnobControl } from './control';

export interface KnobSpec {
  label: string;
  id?: string;
  section?: string;
  /** Accessible name when the visible label alone is ambiguous. */
  aria?: string;
  min: number;
  max: number;
  step?: number;
  curve?: Curve;
  /** Draw the value arc from the centre (for -1..1 style params). */
  bipolar?: boolean;
  format?: (v: number) => string;
  size?: 'sm' | 'md' | 'lg';
}

export interface KnobHandle extends KnobControl {
  set(v: number): void;
  get(): number;
}

const SWEEP = 270; // degrees
const R = 17;
const CX = 24;
const CY = 24;
const SVG_NS = 'http://www.w3.org/2000/svg';

function polar(angleDeg: number, r: number) {
  const a = ((angleDeg - 90) * Math.PI) / 180;
  return [CX + r * Math.cos(a), CY + r * Math.sin(a)] as const;
}

function arcPath(fromDeg: number, toDeg: number, r: number) {
  if (Math.abs(toDeg - fromDeg) < 0.01) return '';
  const [x1, y1] = polar(fromDeg, r);
  const [x2, y2] = polar(toDeg, r);
  const large = Math.abs(toDeg - fromDeg) > 180 ? 1 : 0;
  const sweep = toDeg > fromDeg ? 1 : 0;
  return `M ${x1} ${y1} A ${r} ${r} 0 ${large} ${sweep} ${x2} ${y2}`;
}

export function createKnob(
  spec: KnobSpec,
  initial: number,
  onChange: (v: number) => void,
  onTouch?: (label: string, text: string) => void,
): KnobHandle {
  const { min, max, curve = 'lin' } = spec;
  const toNorm = (v: number) =>
    curve === 'exp' ? Math.log(v / min) / Math.log(max / min) : (v - min) / (max - min);
  const fromNorm = (n: number) => {
    n = Math.min(1, Math.max(0, n));
    let v = curve === 'exp' ? min * Math.pow(max / min, n) : min + n * (max - min);
    if (spec.step) v = Math.round(v / spec.step) * spec.step;
    return Math.min(max, Math.max(min, v));
  };
  const fmt = spec.format ?? ((v: number) => v.toFixed(2));

  const el = document.createElement('div');
  el.className = `knob knob-${spec.size ?? 'md'}`;
  el.tabIndex = 0;
  el.setAttribute('role', 'slider');
  el.setAttribute('aria-label', spec.aria ?? spec.label);
  el.setAttribute('aria-valuemin', String(min));
  el.setAttribute('aria-valuemax', String(max));

  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 48 48');
  const track = document.createElementNS(SVG_NS, 'path');
  track.setAttribute('class', 'knob-track');
  track.setAttribute('d', arcPath(-SWEEP / 2, SWEEP / 2, R + 4));
  const arc = document.createElementNS(SVG_NS, 'path');
  arc.setAttribute('class', 'knob-arc');
  const body = document.createElementNS(SVG_NS, 'circle');
  body.setAttribute('class', 'knob-body');
  body.setAttribute('cx', String(CX));
  body.setAttribute('cy', String(CY));
  body.setAttribute('r', String(R));
  const pointer = document.createElementNS(SVG_NS, 'line');
  pointer.setAttribute('class', 'knob-pointer');
  pointer.setAttribute('x1', String(CX));
  pointer.setAttribute('y1', String(CY - 4));
  pointer.setAttribute('x2', String(CX));
  pointer.setAttribute('y2', String(CY - R + 2));
  svg.append(track, arc, body, pointer);

  const label = document.createElement('span');
  label.className = 'knob-label';
  label.textContent = spec.label;
  el.append(svg, label);

  let value = initial;
  const defaultValue = initial;

  const render = () => {
    const n = toNorm(value);
    const deg = -SWEEP / 2 + n * SWEEP;
    pointer.setAttribute('transform', `rotate(${deg} ${CX} ${CY})`);
    const from = spec.bipolar ? 0 : -SWEEP / 2;
    arc.setAttribute('d', arcPath(Math.min(from, deg), Math.max(from, deg), R + 4));
    el.title = `${spec.label}: ${fmt(value)}`;
    el.setAttribute('aria-valuenow', String(value));
    el.setAttribute('aria-valuetext', fmt(value));
  };

  const { emit, subscribe } = createEmitter();
  const commit = (v: number) => {
    if (v === value) return;
    value = v;
    render();
    onChange(value);
    onTouch?.(spec.label, fmt(value));
    emit();
  };

  /** Unrounded position while a gesture is running, so fine moves add up on stepped params. */
  let raw: number | undefined;
  const nudge = (d: number) => {
    raw = Math.min(1, Math.max(0, (raw ?? toNorm(value)) + d));
    commit(fromNorm(raw));
  };
  const endNudge = () => {
    raw = undefined;
  };
  const jump = (v: number) => {
    endNudge();
    commit(v);
  };
  const reset = () => jump(defaultValue);
  /** Arrow keys always reach the next step, however coarse. */
  const keyStep = Math.max(0.02, (spec.step ?? 0) / (max - min));

  // ---- pointer drag (vertical) ----
  let pointerId: number | undefined;
  let lastY = 0;
  el.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || pointerId !== undefined) return;
    pointerId = e.pointerId;
    lastY = e.clientY;
    endNudge();
    el.setPointerCapture(e.pointerId);
    el.classList.add('dragging');
    onTouch?.(spec.label, fmt(value));
    e.preventDefault();
  });
  el.addEventListener('pointermove', (e) => {
    if (e.pointerId !== pointerId) return;
    nudge(dragToNorm(e.clientY - lastY, e.shiftKey));
    lastY = e.clientY;
  });
  const end = (e: PointerEvent) => {
    if (e.pointerId !== pointerId) return;
    pointerId = undefined;
    endNudge();
    el.classList.remove('dragging');
  };
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);
  el.addEventListener('dblclick', reset);
  let wheelTimer: number | undefined;
  el.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      nudge(wheelToNorm(e));
      clearTimeout(wheelTimer);
      wheelTimer = window.setTimeout(() => {
        if (pointerId === undefined) endNudge();
      }, 250);
    },
    { passive: false },
  );
  el.addEventListener('keydown', (e) => {
    switch (e.key) {
      case 'ArrowUp':
      case 'ArrowRight':
        jump(fromNorm(toNorm(value) + keyStep));
        break;
      case 'ArrowDown':
      case 'ArrowLeft':
        jump(fromNorm(toNorm(value) - keyStep));
        break;
      case 'Home':
        jump(min);
        break;
      case 'End':
        jump(max);
        break;
      case 'Delete':
      case 'Backspace': // the key labelled "delete" on Mac keyboards
        reset();
        break;
      default:
        return;
    }
    e.preventDefault();
  });

  render();
  return {
    kind: 'knob',
    id: spec.id ?? spec.label,
    label: spec.label,
    section: spec.section ?? '',
    bipolar: spec.bipolar ?? false,
    el,
    set(v) {
      if (v === value) return; // includes the echo of our own change
      endNudge();
      value = v;
      render();
      emit();
    },
    get: () => value,
    norm: () => toNorm(value),
    text: () => fmt(value),
    nudge,
    endNudge,
    reset,
    subscribe,
  };
}
