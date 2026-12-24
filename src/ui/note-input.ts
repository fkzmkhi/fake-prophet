import type { SynthEngine } from '../audio/engine';
import type { ChordState } from '../music/chord';
import type { ScaleState } from '../music/scale';
import type { Arpeggiator } from '../seq/arpeggiator';
import type { StepSequencer } from '../seq/sequencer';
import type { NoteMonitor } from './note-monitor';

/** Notes played by a person. `key` identifies the finger / PC key / MIDI key holding the note. */
export interface NoteInput {
  press(key: string, midi: number, vel: number): void;
  release(key: string): void;
}

/** What one finger set off. Kept until release, so settings may change meanwhile. */
interface Holder {
  /** Notes offered to the sequencer. */
  recorded: number[];
  /** Notes sent to the target. */
  played: number[];
  /** Keys shown as down. */
  lit: number[];
  target: 'arp' | 'engine';
}

/** Routes played notes (scale lock → chord → recording / arpeggiator / engine) and undoes them on release. */
export function createNoteInput(
  engine: SynthEngine,
  arp: Arpeggiator,
  seq: StepSequencer,
  scale: ScaleState,
  chord: ChordState,
  monitor: NoteMonitor,
): NoteInput {
  const holders = new Map<string, Holder>();

  const press = (key: string, midi: number, vel: number) => {
    release(key);
    const root = scale.snap(midi);
    const recorded = chord.notes(root, scale);
    const target = arp.on && !seq.isRecording ? 'arp' : 'engine';
    // Unison has a single note to give: the key that was pressed
    const played = target === 'engine' && engine.params.unison ? [root] : recorded;
    const lit = [...new Set([root, ...played])];
    holders.set(key, { recorded, played, lit, target });
    for (const n of recorded) seq.recordNoteOn(n);
    for (const n of lit) monitor.setPressed(n, true);
    for (const n of played) {
      if (target === 'arp') arp.noteOn(n);
      else monitor.asHuman(() => engine.noteOn(n, vel));
    }
  };

  const release = (key: string) => {
    const h = holders.get(key);
    if (!h) return;
    holders.delete(key);
    // Notes shared by several fingers: only the last one lets go
    const rest = [...holders.values()];
    for (const n of h.lit) if (!rest.some((o) => o.lit.includes(n))) monitor.setPressed(n, false);
    for (const n of h.recorded) if (!rest.some((o) => o.recorded.includes(n))) seq.recordNoteOff(n);
    for (const n of h.played) {
      if (rest.some((o) => o.target === h.target && o.played.includes(n))) continue;
      if (h.target === 'arp') arp.noteOff(n);
      else monitor.asHuman(() => engine.noteOff(n));
    }
  };

  // The engine forgot its held keys, so whatever still holds one here is over too
  monitor.onAllNotesOff(() => {
    for (const [key, h] of [...holders]) if (h.target === 'engine') release(key);
  });

  return { press, release };
}
