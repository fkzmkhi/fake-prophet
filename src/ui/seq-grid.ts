import { noteName } from '../audio/note';
import { MAX_STEPS, type StepSequencer } from '../seq/sequencer';
import { createEmitter } from './control';

export interface SeqCell {
  /** Note name (first note +n), '·' for a rest, '—' for a tie, '' when empty. */
  text: string;
  kind: 'empty' | 'rest' | 'tie' | 'note';
  /** Playhead is here. */
  play: boolean;
  /** Next step to be recorded. */
  next: boolean;
}

/** Read-only view of the sequencer screen (MAX_STEPS cells, 16 per row). */
export interface SeqView {
  cells(): readonly SeqCell[];
  subscribe(fn: () => void): () => void;
}

function readCell(seq: StepSequencer, i: number): SeqCell {
  const s = seq.steps[i];
  const play = i === seq.currentStep;
  const next = seq.isRecording && i === seq.length;
  if (!s) return { text: '', kind: 'empty', play, next };
  if (s.tie) return { text: '—', kind: 'tie', play, next };
  if (s.notes.length === 0) return { text: '·', kind: 'rest', play, next };
  const first = noteName(s.notes[0]);
  return { text: s.notes.length === 1 ? first : `${first}+${s.notes.length - 1}`, kind: 'note', play, next };
}

/** 64-step grid (4 rows × 16) showing recorded steps and the playhead. */
export function createSeqGrid(seq: StepSequencer): SeqView & { el: HTMLElement } {
  const el = document.createElement('div');
  el.className = 'seq-grid';
  const els: HTMLElement[] = [];
  for (let i = 0; i < MAX_STEPS; i++) {
    const c = document.createElement('div');
    c.className = 'seq-cell';
    if (i % 16 === 0) c.classList.add('bar');
    const idx = document.createElement('i');
    idx.textContent = String(i + 1);
    const txt = document.createElement('span');
    c.append(idx, txt);
    el.appendChild(c);
    els.push(c);
  }

  const { emit, subscribe } = createEmitter();
  let cells: SeqCell[] = [];
  const render = () => {
    cells = els.map((_, i) => readCell(seq, i));
    cells.forEach((cell, i) => {
      const c = els[i];
      c.classList.toggle('empty', cell.kind === 'empty');
      c.classList.toggle('rest', cell.kind === 'rest');
      c.classList.toggle('tie', cell.kind === 'tie');
      c.classList.toggle('play', cell.play);
      c.classList.toggle('next', cell.next);
      c.lastElementChild!.textContent = cell.text;
    });
    emit();
  };
  seq.onChange(render);
  render();
  return { el, cells: () => cells, subscribe };
}
