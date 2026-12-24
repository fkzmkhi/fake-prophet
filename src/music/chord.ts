import type { ScaleState } from './scale';

export type ChordType = 'scale' | 'maj' | 'min' | '7th' | 'maj7' | 'min7' | 'sus4' | 'add9';

/** Panel order. 'scale' builds the triad that belongs to the current key. */
export const CHORD_TYPES: readonly (readonly [ChordType, string])[] = [
  ['scale', 'SCALE'],
  ['maj', 'MAJ'],
  ['min', 'MIN'],
  ['7th', '7TH'],
  ['maj7', 'MAJ7'],
  ['min7', 'MIN7'],
  ['sus4', 'SUS4'],
  ['add9', 'ADD9'],
];

const INTERVALS: Record<Exclude<ChordType, 'scale'>, readonly number[]> = {
  maj: [0, 4, 7],
  min: [0, 3, 7],
  '7th': [0, 4, 7, 10],
  maj7: [0, 4, 7, 11],
  min7: [0, 3, 7, 10],
  sus4: [0, 5, 7],
  add9: [0, 4, 7, 14],
};

export const MAX_INVERSION = 3;

/** Triad on `root` using the notes of the current scale. */
function scaleTriad(root: number, scale: ScaleState): number[] {
  const above: number[] = [];
  for (let d = 1; d <= 12; d++) if (scale.inScale(root + d)) above.push(d);
  // Seven-note scales: every other note is a third
  if (scale.intervals.length === 7 && scale.inScale(root)) return [0, above[1], above[3]];
  // Others have uneven or tiny steps: take the notes closest to a third and a fifth (higher one on a tie)
  const nearest = (to: number, from: number) =>
    above.filter((d) => d > from).reduce((a, b) => (Math.abs(b - to) <= Math.abs(a - to) ? b : a));
  const third = nearest(3.5, 0);
  return [0, third, nearest(7, third)];
}

export type ChordListener = (c: ChordState) => void;

/** Chord mode: one key plays a whole chord. */
export class ChordState {
  on = false;
  type: ChordType = 'scale';
  inversion = 0; // 0..MAX_INVERSION
  private readonly listeners = new Set<ChordListener>();

  onChange(fn: ChordListener) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }
  emit() {
    for (const l of this.listeners) l(this);
  }

  /** Notes sounded by one key, ascending. Just the key itself while chord mode is off. */
  notes(root: number, scale: ScaleState): number[] {
    if (!this.on) return [root];
    const intervals = this.type === 'scale' ? scaleTriad(root, scale) : INTERVALS[this.type];
    const notes = intervals.map((d) => root + d).sort((a, b) => a - b);
    for (let i = 0; i < this.inversion; i++) {
      notes.push(notes.shift()! + 12);
      notes.sort((a, b) => a - b);
    }
    const inRange = notes.filter((n) => n <= 127);
    return inRange.length > 0 ? [...new Set(inRange)] : [root];
  }
}
