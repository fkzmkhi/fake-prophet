import type { ScaleState } from '../music/scale';
import type { Control } from './control';
import type { DisplayHandle } from './display';
import type { KeyboardHandle } from './keyboard';
import type { NoteMonitor } from './note-monitor';
import type { SeqView } from './seq-grid';

/** Everything an alternative view needs to show and play the synth. */
export interface SynthUi {
  controls: Map<string, Control>;
  display: DisplayHandle;
  seqView: SeqView;
  keyboard: KeyboardHandle;
  notes: NoteMonitor;
  scale: ScaleState;
}
