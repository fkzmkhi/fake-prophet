import { isBlackKey, noteName } from '../audio/note';
import type { ScaleState } from '../music/scale';
import type { NoteInput } from './note-input';
import type { NoteMonitor } from './note-monitor';

export const KEY_LOW = 48; // C3
export const KEY_COUNT = 37; // to C6

const GLISS_VELOCITY = 0.8;

export interface KeyboardHandle {
  el: HTMLElement;
  press(pointerId: number, midi: number, vel: number): void;
  /** Glissando to another key. Ignored if this pointer holds nothing; pass -1 when off the keys (note is kept). */
  move(pointerId: number, midi: number): void;
  release(pointerId: number): void;
  /** Let go of every pointer and PC key. */
  releaseAll(): void;
}

/** Velocity for a strike position along the key: 0 = back, 1 = front edge. */
export const strikeVelocity = (pos: number) => 0.4 + 0.6 * Math.min(1, Math.max(0, pos));

const KEYMAP: Record<string, number> = {
  KeyA: 0, KeyW: 1, KeyS: 2, KeyE: 3, KeyD: 4, KeyF: 5, KeyT: 6, KeyG: 7, KeyY: 8, KeyH: 9, KeyU: 10, KeyJ: 11,
  KeyK: 12, KeyO: 13, KeyL: 14, KeyP: 15, Semicolon: 16, Quote: 17,
};
const DEGREE_ROW_LOW = ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyG', 'KeyH', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon', 'Quote'];
const DEGREE_ROW_HIGH = ['KeyQ', 'KeyW', 'KeyE', 'KeyR', 'KeyT', 'KeyY', 'KeyU', 'KeyI', 'KeyO', 'KeyP', 'BracketLeft'];

export function createKeyboard(input: NoteInput, notes: NoteMonitor, scale: ScaleState): KeyboardHandle {
  const kb = document.createElement('div');
  kb.className = 'keyboard';
  const keys = new Map<number, HTMLElement>();
  let whiteIndex = 0;
  for (let m = KEY_LOW; m < KEY_LOW + KEY_COUNT; m++) {
    const k = document.createElement('div');
    const black = isBlackKey(m);
    k.className = black ? 'key black' : 'key white';
    k.dataset.midi = String(m);
    if (black) k.style.left = `calc(${whiteIndex} * var(--wk) - var(--bk) / 2)`;
    else whiteIndex++;
    if (!black && m % 12 === 0) k.textContent = noteName(m);
    kb.appendChild(k);
    keys.set(m, k);
  }
  kb.style.setProperty('--white-count', String(whiteIndex));

  const paintScale = () => {
    for (const [m, k] of keys) {
      k.classList.toggle('in-scale', scale.inScale(m));
      k.classList.toggle('root', scale.isRoot(m));
    }
  };
  scale.onChange(paintScale);
  paintScale();

  notes.subscribe(() => {
    for (const [m, k] of keys) {
      const s = notes.stateOf(m);
      k.classList.toggle('active', s === 'human');
      k.classList.toggle('auto', s === 'auto');
      k.classList.toggle('held', s === 'held');
    }
  });

  // ---- pointers (one note each) ----
  const pointers = new Map<number, number>();
  const press = (id: number, midi: number, vel: number) => {
    pointers.set(id, midi);
    input.press(`pointer:${id}`, midi, vel);
  };
  const move = (id: number, midi: number) => {
    const current = pointers.get(id);
    if (current === undefined || midi < 0 || midi === current) return;
    press(id, midi, GLISS_VELOCITY);
  };
  const release = (id: number) => {
    if (pointers.delete(id)) input.release(`pointer:${id}`);
  };

  const noteFromEvent = (e: PointerEvent) => {
    const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
    const m = el?.dataset.midi;
    return m ? Number(m) : -1;
  };
  kb.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    kb.setPointerCapture(e.pointerId);
    const m = noteFromEvent(e);
    if (m < 0) return;
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    press(e.pointerId, m, strikeVelocity((e.clientY - rect.top) / rect.height));
  });
  kb.addEventListener('pointermove', (e) => {
    if (pointers.has(e.pointerId)) move(e.pointerId, noteFromEvent(e));
  });
  kb.addEventListener('pointerup', (e) => release(e.pointerId));
  kb.addEventListener('pointercancel', (e) => release(e.pointerId));

  // PC keyboard: chromatic (piano-style rows) or scale degrees (two rows, upper = +1 octave)
  let octave = 60;
  const down = new Set<string>();
  const codeToMidi = (code: string): number | undefined => {
    if (scale.degreeKeys) {
      const lo = DEGREE_ROW_LOW.indexOf(code);
      if (lo >= 0) return scale.degreeToMidi(lo, octave);
      const hi = DEGREE_ROW_HIGH.indexOf(code);
      if (hi >= 0) return scale.degreeToMidi(hi + scale.intervals.length, octave);
      return undefined;
    }
    const n = KEYMAP[code];
    return n === undefined ? undefined : octave + n;
  };
  window.addEventListener('keydown', (e) => {
    if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = (e.target as HTMLElement).tagName;
    if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
    if (e.code === 'KeyZ') octave = Math.max(24, octave - 12);
    else if (e.code === 'KeyX') octave = Math.min(96, octave + 12);
    const midi = codeToMidi(e.code);
    if (midi === undefined) return;
    e.preventDefault();
    down.add(e.code);
    input.press(`key:${e.code}`, midi, 0.9);
  });
  window.addEventListener('keyup', (e) => {
    if (down.delete(e.code)) input.release(`key:${e.code}`);
  });

  const releaseAll = () => {
    for (const id of [...pointers.keys()]) release(id);
    for (const code of down) input.release(`key:${code}`);
    down.clear();
  };
  window.addEventListener('blur', releaseAll);

  return { el: kb, press, move, release, releaseAll };
}
