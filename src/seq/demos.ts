import type { TimeDiv } from '../audio/params';
import type { SeqStep } from './sequencer';

export interface Demo {
  id: string;
  name: string;
  bpm: number;
  div: TimeDiv;
  steps: readonly SeqStep[];
}

const SEMITONES: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

function parseNote(text: string): number {
  const m = /^([A-G])(#?)(\d)$/.exec(text);
  return m ? (Number(m[3]) + 1) * 12 + SEMITONES[m[1]] + (m[2] ? 1 : 0) : NaN;
}

/** One token per step: `C4`, a chord `C4+E4`, `.` rest, `-` tie. Bars `|` are decoration. */
function parse(text: string): SeqStep[] {
  const steps: SeqStep[] = [];
  for (const token of text.split(/[\s|]+/).filter(Boolean)) {
    if (token === '.') steps.push({ notes: [], tie: false });
    else if (token === '-') steps.push({ notes: steps[steps.length - 1]?.notes ?? [], tie: true });
    else steps.push({ notes: token.split('+').map(parseNote).sort((a, b) => a - b), tie: false });
  }
  return steps;
}

const demo = (id: string, name: string, bpm: number, div: TimeDiv, text: string): Demo => ({ id, name, bpm, div, steps: parse(text) });

/** Original patterns written for this synth. They bring their own tempo but never touch the sound. */
export const DEMOS: readonly Demo[] = [
  // Syncopated bass riff in D minor
  demo('bass', 'RUBBER BASS', 112, '1/16', `
    D2 . . D2 | . F2 . D2 | G2 . G#2 A2 | . C3 . A2
    D2 . . D2 | . F2 . D2 | C3 - A2 . | G2 F2 . C2
    D2 . D3 . | D2 . F2 F#2 | G2 . . G2 | . A#2 . G2
    A2 . . A2 | . G2 . F2 | D2 - - . | C2 . C#2 .`),
  // Rolling broken chords
  demo('stairs', 'GLASS STAIRS', 96, '1/16', `
    F3 C4 E4 A4 | G4 E4 C4 A3 | F3 C4 E4 C5 | A4 E4 C4 G3
    E3 B3 D4 G4 | B4 G4 D4 B3 | E3 B3 D4 A4 | G4 D4 B3 G3
    D3 A3 C4 F4 | E4 C4 A3 F3 | D3 A3 E4 F4 | C5 A4 F4 C4
    G3 B3 D4 E4 | A4 E4 D4 B3 | G3 C4 D4 F4 | B4 G4 D4 B3`),
  // Slow five-note pads
  demo('pads', 'SLOW TIDE', 72, '1/8', `
    C3+G3+D4+E4+B4 - - - | - - - .
    A2+G3+C4+E4+B4 - - - | - - - .
    F2+C3+E3+G3+A3 - - - | - - - .
    D3+F3+A3+C4+E4 - - . | G2+F3+A3+C4+D4 - - .`),
  // Driving eighth notes
  demo('pulse', 'CITY PULSE', 128, '1/8', `
    A2+E4 A2 A2+E4 A2+G4 | A2 A2+E4 A2 A2+D4
    F2+C4 F2 F2+C4 F2+E4 | F2 F2+C4 F2 F2+A3
    C3+G3+E4 C3 C3+G3 C3+E4 | C3 C3+G4 C3 C3+E4
    G2+D4 G2 G2+B3 G2+D4 | G2 G2+F4 G2+E4 G2+D4`),
  // Triplets, four bars of twelve
  demo('lanes', 'THREE LANES', 104, '1/8T', `
    G2 . D3 | G3 . A#3 | D4 . A#3 | G3 D3 F3
    D#2 . A#2 | D#3 . G3 | A#3 . G3 | D#3 A#2 D3
    C2 . G2 | C3 . D#3 | G3 . F3 | D#3 D3 C3
    D2 . A2 | D3 . F#3 | A3 C4 A3 | F#3 D3 .`),
  // Mostly silence and long notes
  demo('breath', 'HOLD BREATH', 88, '1/16', `
    E3+B3 - - - | . . G4 - | . . . F#4 | - - . .
    . . D3+A3 - | - - . . | E4 - - . | . . B3 .
    C3+G3 - - - | - . . E4 | - - . D4 | . . . .
    . . B2+F#3 - | - - - . | A3 - - - | - . . .`),
  // In-sen mode on D
  demo('koto', 'WINTER KOTO', 84, '1/16', `
    D4 . . A4 | - . G4 A4 | C5 - . A4 | G4 . D#4 .
    D4 - - . | D3 . A3 . | D#4 D4 . C4 | A3 - - .
    G3 . . C4 | D4 . D#4 . | G4 - A4 G4 | D#4 . D4 .
    A3 - . D4+A4 | - - . . | D5 C5 A4 G4 | D#4 . D4 -`),
  // Fast runs
  demo('spark', 'SPARK RUN', 120, '1/32', `
    F#4 A4 C#5 E5 | F#5 E5 C#5 A4 | G#4 B4 C#5 E5 | G#5 E5 C#5 B4
    A4 C#5 E5 F#5 | A5 F#5 E5 C#5 | B4 C#5 E5 G#5 | B5 G#5 E5 C#5
    D4 F#4 A4 C#5 | E5 C#5 A4 F#4 | D4 . F#4 . | A4 . C#5 .
    E4 G#4 B4 D5 | E5 D5 B4 G#4 | E4 . E5 . | C#5 B4 G#4 F#4`),
];

const MAX_LENGTH = 64;
const MAX_POLYPHONY = 6;
const LOWEST = 36;
const HIGHEST = 96;

/** What is wrong with a demo; empty when it is fine. */
export function demoProblems({ id, name, bpm, steps }: Demo): string[] {
  const problems: string[] = [];
  const check = (ok: boolean, text: string) => {
    if (!ok) problems.push(`${id}: ${text}`);
  };
  check(/^[A-Z0-9 ]{1,12}$/.test(name), `name "${name}"`);
  check(bpm >= 30 && bpm <= 250, `bpm ${bpm}`);
  check(steps.length > 0 && steps.length <= MAX_LENGTH, `${steps.length} steps`);
  steps.forEach((s, i) => {
    check(s.notes.length <= MAX_POLYPHONY, `step ${i + 1} has ${s.notes.length} notes`);
    check(s.notes.every((n) => n >= LOWEST && n <= HIGHEST), `step ${i + 1} out of range: ${s.notes}`);
    check(new Set(s.notes).size === s.notes.length, `step ${i + 1} repeats a note`);
    if (s.tie) check(i > 0 && s.notes.length > 0, `step ${i + 1} ties to nothing`);
  });
  return problems;
}

if (import.meta.env.DEV) for (const p of DEMOS.flatMap(demoProblems)) console.error('demo', p);
