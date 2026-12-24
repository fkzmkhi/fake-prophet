import type { SynthEngine } from '../audio/engine';
import type { TimeDiv } from '../audio/params';
import type { Clock } from './clock';
import { DEMOS } from './demos';
import { loadUserSteps, saveUserSteps } from './user-store';

export interface SeqStep {
  notes: number[]; // empty = rest
  tie: boolean; // continue previous step's notes without retrigger
}

export const MAX_STEPS = 64;
/** While playing, another slot takes over at the next multiple of this. */
const SWITCH_GRID = 16;

export const USER_SLOT = 'user';

export type SeqListener = (seq: StepSequencer) => void;

/**
 * 64-step polyphonic step sequencer with hardware-style step recording:
 * play a note/chord to fill the next step, REST inserts a silent step, TIE extends the previous step.
 * The USER slot holds the recording, the other slots are read-only demos.
 */
export class StepSequencer {
  private playing = false;
  private recording = false;
  private user: readonly SeqStep[] = loadUserSteps();
  /** Recording replaced by the one in progress. Comes back if nothing gets recorded. */
  private replaced: readonly SeqStep[] = [];
  /** The user's own tempo while a demo has set another. */
  private userTempo: { bpm: number; div: TimeDiv } | null = null;
  private selected = USER_SLOT;
  private loaded = USER_SLOT;
  private pattern = this.user;
  private pos = 0;
  /** What is heard now. Steps are scheduled ahead, so this follows a little later. */
  private shown: { steps: readonly SeqStep[]; playhead: number } = { steps: this.user, playhead: -1 };
  /** Changes with every start / stop so that late updates of an earlier run are dropped. */
  private run = 0;
  private chord = new Set<number>();
  private chordDown = new Set<number>();
  private sounding: number[] = [];
  private unsubscribe: (() => void) | null = null;
  private readonly listeners = new Set<SeqListener>();

  constructor(
    private readonly engine: SynthEngine,
    private readonly clock: Clock,
  ) {}

  get steps() {
    return this.shown.steps;
  }
  get isPlaying() {
    return this.playing;
  }
  get isRecording() {
    return this.recording;
  }
  get currentStep() {
    return this.shown.playhead;
  }
  get length() {
    return this.shown.steps.length;
  }
  /** Chosen slot. While playing it may still be waiting for its turn. */
  get slot() {
    return this.selected;
  }

  onChange(fn: SeqListener) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }
  private emit() {
    for (const l of this.listeners) l(this);
  }
  private show(steps: readonly SeqStep[], playhead = -1) {
    this.shown = { steps, playhead };
    this.emit();
  }

  // ---------- slots ----------

  /** Demos start right away; USER only takes over if something is playing. */
  selectSlot(slot: string) {
    if (slot === this.selected) return;
    this.endRecording();
    this.selected = slot;
    if (this.playing) return this.emit(); // step() changes over
    this.load(slot);
    this.show(this.pattern);
    if (slot !== USER_SLOT) this.play();
  }

  /** Make a slot the playing pattern and bring its tempo along. */
  private load(slot: string) {
    if (slot === this.loaded) return;
    const { bpm, timeDiv } = this.engine.params;
    if (this.loaded === USER_SLOT) this.userTempo = { bpm, div: timeDiv };
    this.loaded = slot;
    this.pos = 0;
    const demo = DEMOS.find((d) => d.id === slot);
    this.pattern = demo ? demo.steps : this.user;
    const tempo = demo ?? this.userTempo;
    if (tempo) {
      this.engine.setParam('bpm', tempo.bpm);
      this.engine.setParam('timeDiv', tempo.div);
    }
  }

  private setUser(steps: readonly SeqStep[]) {
    this.user = steps;
    this.pattern = steps;
    this.pos = 0;
  }

  // ---------- transport ----------

  play() {
    if (this.playing) return;
    this.endRecording();
    if (this.pattern.length === 0) return this.emit();
    this.playing = true;
    this.run++;
    this.pos = 0;
    this.unsubscribe = this.clock.onStep((t, dur) => this.step(t, dur));
    if (!this.clock.running) this.clock.start();
    this.emit();
  }

  stop() {
    if (!this.playing) return;
    this.playing = false;
    this.run++;
    this.unsubscribe?.();
    this.unsubscribe = null;
    const t = this.engine.now;
    for (const n of this.sounding) this.engine.releaseNote(n, t);
    this.sounding = [];
    this.load(this.selected);
    this.show(this.pattern);
  }

  setRecording(on: boolean) {
    if (on && !this.recording) {
      this.stop();
      this.selected = USER_SLOT;
      this.load(USER_SLOT);
      this.replaced = this.user;
      this.setUser([]);
      this.chord.clear();
      this.chordDown.clear();
      this.recording = true;
    } else if (!on) this.endRecording();
    this.show(this.pattern);
  }

  private endRecording() {
    if (!this.recording) return;
    this.recording = false;
    if (this.user.length === 0) this.setUser(this.replaced);
    this.replaced = [];
    this.shown = { steps: this.pattern, playhead: -1 };
  }

  /** Erase the recording. Demos cannot be erased: returns false and leaves everything alone. */
  clear(): boolean {
    if (this.selected !== USER_SLOT) return false;
    this.stop();
    this.replaced = [];
    this.setUser([]);
    saveUserSteps(this.user);
    this.show(this.pattern);
    return true;
  }

  // ---------- recording ----------

  /** Keyboard input while recording. Returns true if consumed. */
  recordNoteOn(midi: number) {
    if (!this.recording) return false;
    if (this.chordDown.size === 0) this.chord.clear();
    this.chord.add(midi);
    this.chordDown.add(midi);
    return true;
  }

  recordNoteOff(midi: number) {
    if (!this.recording) return false;
    this.chordDown.delete(midi);
    if (this.chordDown.size === 0 && this.chord.size > 0) {
      this.push({ notes: [...this.chord].sort((a, b) => a - b), tie: false });
      this.chord.clear();
    }
    return true;
  }

  rest() {
    if (!this.recording) return;
    this.push({ notes: [], tie: false });
  }

  tie() {
    if (!this.recording || this.user.length === 0) return;
    const prev = this.user[this.user.length - 1];
    this.push({ notes: prev.notes, tie: prev.notes.length > 0 });
  }

  private push(step: SeqStep) {
    this.setUser([...this.user, step]);
    saveUserSteps(this.user);
    if (this.user.length >= MAX_STEPS) this.endRecording();
    this.show(this.pattern);
  }

  // ---------- playback ----------

  private step(t: number, dur: number) {
    const steps = this.pattern;
    const i = this.pos;
    const s = steps[i];
    this.pos = (i + 1) % steps.length;

    if (!s.tie) {
      for (const n of this.sounding) this.engine.releaseNote(n, t - 0.001);
      this.sounding = [];
      for (const n of s.notes) this.engine.triggerNote(n, 0.9, t);
      this.sounding = [...s.notes];
    }
    // Change over after the last step before the boundary, so the next one already runs at the new tempo
    if (this.selected !== this.loaded && this.pos % SWITCH_GRID === 0) this.load(this.selected);
    // Release before the next step unless it ties
    const next = this.pattern[this.pos];
    if (!next?.tie || this.pattern !== steps) {
      const notes = this.sounding;
      for (const n of notes) this.engine.releaseNote(n, t + dur * 0.6);
      this.sounding = [];
    }
    if (!next) return this.stop(); // changed over to an empty USER slot
    const run = this.run;
    const delay = Math.max(0, (t - this.engine.now) * 1000);
    window.setTimeout(() => {
      if (run === this.run) this.show(steps, i);
    }, delay);
  }
}
