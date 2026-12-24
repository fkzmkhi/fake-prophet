import type { SynthEngine } from '../audio/engine';

export type KeyState = 'off' | 'human' | 'auto' | 'held';
type Source = 'human' | 'auto';

interface NoteEvent {
  time: number;
  note: number;
  /** null = note off */
  on: Source | null;
}

/**
 * Tells which keys are down / sounding, whatever triggered them.
 * Wraps triggerNote / releaseNote / allNotesOff / setHold on the engine *instance*. Their times may lie
 * ahead of the clock (look-ahead scheduling), so they are queued and applied when engine.now gets there.
 */
export class NoteMonitor {
  private readonly queue: NoteEvent[] = []; // sorted by time
  private readonly sounding = new Map<number, Source>();
  private readonly pressed = new Set<number>();
  /** Lit since the last update(): kept for at least one frame so very short notes stay visible. */
  private readonly fresh = new Set<number>();
  private readonly late = new Set<number>();
  private readonly listeners = new Set<() => void>();
  private readonly holdListeners = new Set<(on: boolean) => void>();
  private readonly allOffListeners = new Set<() => void>();
  private source: Source = 'auto';
  private changed = false;
  private frame = 0;

  constructor(private readonly engine: SynthEngine) {
    const triggerNote = engine.triggerNote.bind(engine);
    const releaseNote = engine.releaseNote.bind(engine);
    const allNotesOff = engine.allNotesOff.bind(engine);
    const setHold = engine.setHold.bind(engine);

    engine.triggerNote = (midi, velocity, t) => {
      const before = engine.voices.map((v) => v.note);
      triggerNote(midi, velocity, t);
      // Notes that lost their last voice to this one stop sounding at t
      for (const n of new Set(before)) if (n !== midi && this.isActive(n) && !engine.voices.some((v) => v.note === n)) this.noteOff(n, t);
      this.noteOn(midi, t);
    };
    engine.releaseNote = (midi, t) => {
      releaseNote(midi, t);
      this.noteOff(midi, t);
    };
    engine.allNotesOff = (...args) => {
      allNotesOff(...args);
      const t = args[0] ?? engine.now;
      for (const n of new Set([...this.sounding.keys(), ...this.queue.map((e) => e.note)])) this.noteOff(n, t);
      for (const l of this.allOffListeners) l();
    };
    engine.setHold = (on) => {
      setHold(on);
      this.wake();
      for (const l of this.holdListeners) l(on);
    };
  }

  /** human / auto = key down, held = still ringing through Hold after the key came up. */
  stateOf(midi: number): KeyState {
    const s = this.sounding.get(midi);
    if (s === 'auto') return 'auto';
    if (this.pressed.has(midi)) return 'human';
    return s ? 'held' : 'off';
  }

  /** Nothing sounding and nothing scheduled: no state can change by itself. */
  get idle() {
    return this.queue.length === 0 && this.late.size === 0 && this.sounding.size === 0;
  }

  /**
   * Bring the states up to engine.now. Returns true (and notifies subscribers) if any may have changed.
   * The monitor calls this itself every frame while not idle; extra calls are harmless.
   */
  update(): boolean {
    for (const n of this.late) this.setSounding(n, null);
    this.late.clear();
    this.fresh.clear();
    this.drain();
    // Voices also get reassigned without passing the wrapped calls (unison switch, hold off)
    for (const n of this.sounding.keys()) {
      if (this.late.has(n) || this.queue.some((e) => e.note === n)) continue;
      if (!this.engine.voices.some((v) => v.state === 'held' && v.note === n)) this.setSounding(n, null);
    }
    const changed = this.changed;
    this.changed = false;
    if (changed) for (const l of this.listeners) l();
    return changed;
  }

  subscribe(fn: () => void): () => void {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }

  /** Hold switched from any source (button, MIDI sustain pedal). */
  onHold(fn: (on: boolean) => void) {
    this.holdListeners.add(fn);
    return () => this.holdListeners.delete(fn);
  }

  onAllNotesOff(fn: () => void) {
    this.allOffListeners.add(fn);
    return () => this.allOffListeners.delete(fn);
  }

  // ---------- fed by the note input ----------

  /** A person is holding this key down, independent of what it triggers. */
  setPressed(midi: number, on: boolean) {
    if (on === this.pressed.has(midi)) return;
    if (on) this.pressed.add(midi);
    else this.pressed.delete(midi);
    this.changed = true;
    this.wake();
  }

  /** Notes triggered inside fn count as played by a person. */
  asHuman(fn: () => void) {
    this.source = 'human';
    try {
      fn();
    } finally {
      this.source = 'auto';
    }
  }

  // ---------- event queue ----------

  private noteOn(note: number, t: number) {
    // Retriggering cancels a release scheduled for later
    this.cancel((e) => e.note === note && !e.on && e.time > t);
    this.push({ time: t, note, on: this.source });
  }

  private noteOff(note: number, t: number) {
    this.cancel((e) => e.note === note && !!e.on && e.time > t);
    if (this.isActive(note)) this.push({ time: t, note, on: null });
  }

  private isActive(note: number) {
    return this.sounding.has(note) || this.queue.some((e) => e.note === note);
  }

  private cancel(match: (e: NoteEvent) => boolean) {
    for (let i = this.queue.length - 1; i >= 0; i--) if (match(this.queue[i])) this.queue.splice(i, 1);
  }

  private push(ev: NoteEvent) {
    let i = this.queue.length;
    while (i > 0 && this.queue[i - 1].time > ev.time) i--;
    this.queue.splice(i, 0, ev);
    this.drain(); // keeps the queue short while frames are paused (hidden tab)
    this.wake();
  }

  private drain() {
    const now = this.engine.now;
    while (this.queue.length > 0 && this.queue[0].time <= now) {
      const { note, on } = this.queue.shift()!;
      if (on) {
        this.late.delete(note);
        this.fresh.add(note);
        // Automation keeps its colour when a person plays the same note on top
        if (on === 'auto' || !this.sounding.has(note)) this.setSounding(note, on);
      } else if (this.fresh.has(note)) this.late.add(note);
      else this.setSounding(note, null);
    }
  }

  private setSounding(note: number, s: Source | null) {
    if ((this.sounding.get(note) ?? null) === s) return;
    if (s) this.sounding.set(note, s);
    else this.sounding.delete(note);
    this.changed = true;
  }

  private wake() {
    if (this.frame) return;
    this.frame = requestAnimationFrame(() => {
      this.frame = 0;
      this.update();
      if (!this.idle) this.wake();
    });
  }
}
