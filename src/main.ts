import './style.css';
import { BRAND } from './brand';
import { SynthEngine } from './audio/engine';
import type { ArpMode, FxType, LfoShape, TimeDiv } from './audio/params';
import { connectMidiInput } from './midi/input';
import { MidiPlayer } from './midi/player';
import { CHORD_TYPES, ChordState, MAX_INVERSION } from './music/chord';
import { ScaleState } from './music/scale';
import { Arpeggiator } from './seq/arpeggiator';
import { Clock } from './seq/clock';
import { DEMOS } from './seq/demos';
import { StepSequencer, USER_SLOT } from './seq/sequencer';
import { createDisplay } from './ui/display';
import { createGate } from './ui/gate';
import { createKnob } from './ui/knob';
import { createKeyboard } from './ui/keyboard';
import { createLedButton } from './ui/led-button';
import { createLedSelect } from './ui/led-select';
import { createMidiBar } from './ui/midi-bar';
import { createNoteInput } from './ui/note-input';
import { NoteMonitor } from './ui/note-monitor';
import { createScaleBar } from './ui/scale-bar';
import { Panel } from './ui/panel';
import { createSeqGrid } from './ui/seq-grid';
import type { SynthUi } from './ui/synth-ui';
import { createWheels } from './ui/wheels';
import { ViewSwitch } from './view';

const app = document.getElementById('app')!;
const view = new ViewSwitch();

// ---------------------------------------------------------------- start screen
/** What the power button does once the synth exists. */
interface Synth {
  powerOn(): void;
}
let engine: SynthEngine | undefined;
let synth: Promise<Synth> | undefined;

/** Everything is built behind the start screen. Without a click no sound is possible, but none is needed either. */
const prepare = () =>
  (synth ??= SynthEngine.create()
    .then((e) => {
      engine = e;
      return build(e);
    })
    .catch((err) => {
      synth = undefined; // next press tries again
      throw err;
    }));

const gate = createGate({
  async onPress() {
    engine?.resume(); // inside the click, as browsers demand
    try {
      (await prepare()).powerOn();
    } catch (err) {
      console.error('Could not start:', err);
      gate.release();
    }
  },
  onPoint: (at) => view.standby?.point(at),
  onAttend: (on) => view.standby?.attend(on),
});
// Before the panel, so that Tab continues there once it is gone
document.body.prepend(gate.el);
app.inert = true;
prepare()
  .catch(() => {})
  .then(hideLoader);
// A browser that ignored the first try, or suspended the sound later, gets another chance with every touch
for (const type of ['pointerup', 'keydown']) window.addEventListener(type, () => !app.inert && engine?.resume(), true);

/** The loading screen (index.html) goes once the start screen behind it has been drawn in its final form. */
function hideLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      loader.classList.add('done');
      setTimeout(() => loader.remove(), 300);
    }),
  );
}

/** Until the synth is fully in view after switching on. */
const OPENING_MS = 1600;

// ---------------------------------------------------------------- option tables
const LFO_SHAPES: readonly (readonly [LfoShape, string])[] = [
  ['tri', 'Tri'],
  ['revsaw', 'Rev Saw'],
  ['saw', 'Saw'],
  ['square', 'Square'],
  ['random', 'Random'],
];
const FX_TYPES: readonly (readonly [FxType, string])[] = [
  ['off', 'Off'],
  ['bbd', 'BBD Dly'],
  ['ddl', 'Dig Dly'],
  ['chorus', 'Chorus'],
  ['phaser', 'Phaser'],
  ['ringmod', 'Ring Mod'],
  ['hall', 'Hall'],
  ['room', 'Room'],
  ['plate', 'Plate'],
  ['spring', 'Spring'],
];
const ARP_MODES: readonly (readonly [ArpMode, string])[] = [
  ['up', 'Up'],
  ['down', 'Down'],
  ['updown', 'Up+Down'],
  ['random', 'Random'],
  ['assign', 'Assign'],
];
const TIME_DIVS: readonly (readonly [TimeDiv, string])[] = [
  ['1/4', '1/4'],
  ['1/8', '1/8'],
  ['1/8T', '1/8T'],
  ['1/16', '1/16'],
  ['1/16T', '1/16T'],
  ['1/32', '1/32'],
];

// ---------------------------------------------------------------- build
/** Resolves once the synth stands ready behind the start screen, switched off. */
async function build(engine: SynthEngine): Promise<Synth> {
  const notes = new NoteMonitor(engine); // before anything that plays notes
  const clock = new Clock(engine.ctx);
  const arp = new Arpeggiator(engine, clock);
  const seq = new StepSequencer(engine, clock);
  const display = createDisplay(BRAND);
  const panel = new Panel(engine, display);

  // ---- header: logo, display, master ----
  const header = document.createElement('header');
  header.className = 'head';
  const logo = document.createElement('div');
  logo.className = 'logo';
  logo.innerHTML = `<b>${BRAND}</b><span>POLYPHONIC ANALOG-STYLE SYNTHESIZER</span>`;
  let volume = 0.7;
  const master = createKnob(
    { id: 'master', section: 'Header', label: 'Master', min: 0, max: 1, format: (v) => `${Math.round(v * 100)}`, size: 'lg' },
    volume,
    (v) => {
      volume = v;
      engine.setMasterVolume(v);
    },
    (n, v) => display.show(n, v),
  );
  const hold = createLedButton({ id: 'hold', section: 'Header', label: 'Hold' }, false, (on) => {
    engine.setHold(on);
    display.show('Hold', on ? 'ON' : 'OFF');
  });
  notes.onHold((on) => {
    hold.set(on);
    if (!on) arp.holdReleased();
  });
  const holdWrap = document.createElement('div');
  holdWrap.className = 'head-btns';
  let poweredAt = -Infinity;
  const power = createLedButton(
    { id: 'power', section: 'Header', label: 'Power', aria: '電源を切る', color: 'amber', momentary: true },
    false,
    // The second half of a double click on the start screen must not switch off again
    () => performance.now() - poweredAt > OPENING_MS && powerOff(),
  );
  holdWrap.append(power.el, hold.el);
  header.append(logo, display.el, holdWrap, master.el);
  app.appendChild(header);
  app.appendChild(panel.el);

  // ---- sections (left → right, mirroring the hardware layout) ----
  panel.addSection({
    title: 'Voice',
    className: 'span-4',
    rows: [
      [
        {
          kind: 'group',
          label: '',
          items: [
            { kind: 'btn', key: 'unison', label: 'Unison' },
            { kind: 'btn', key: 'glideOn', label: 'Glide' },
          ],
        },
        { kind: 'knob', key: 'unisonDetune', label: 'Detune', size: 'sm' },
        { kind: 'knob', key: 'glideRate', label: 'Glide', size: 'sm' },
        { kind: 'knob', key: 'slop', label: 'Slop', size: 'sm' },
      ],
    ],
  });

  panel.addSection({
    title: 'Poly Mod',
    className: 'span-5',
    rows: [
      [
        { kind: 'knob', key: 'pmFEnvAmt', label: 'Filt Env' },
        { kind: 'knob', key: 'pmOsc2Amt', label: 'Osc 2' },
        {
          kind: 'group',
          label: 'Destination',
          items: [
            { kind: 'btn', key: 'pmOsc1Freq', label: 'Osc1 Freq' },
            { kind: 'btn', key: 'pmOsc1Shape', label: 'Osc1 Shape' },
            { kind: 'btn', key: 'pmLpf', label: 'Low-Pass' },
            { kind: 'btn', key: 'pmHpf', label: 'High-Pass' },
          ],
        },
      ],
    ],
  });

  panel.addSection({
    title: 'LFO',
    className: 'span-8',
    rows: [
      [
        { kind: 'knob', key: 'lfoFreq', label: 'Frequency' },
        { kind: 'knob', key: 'lfoAmt', label: 'Init Amt' },
        { kind: 'sel', key: 'lfoShape', label: 'Shape', options: LFO_SHAPES },
        {
          kind: 'group',
          label: 'Destination',
          items: [
            { kind: 'btn', key: 'lfoOsc1', label: 'Osc1 Freq' },
            { kind: 'btn', key: 'lfoOsc2', label: 'Osc2 Freq' },
            { kind: 'btn', key: 'lfoPw', label: 'Pulse W' },
            { kind: 'btn', key: 'lfoLpf', label: 'Low-Pass' },
            { kind: 'btn', key: 'lfoHpf', label: 'High-Pass' },
            { kind: 'btn', key: 'lfoAmp', label: 'Amp' },
          ],
        },
      ],
    ],
  });

  panel.addSection({
    title: 'Oscillators',
    className: 'span-7',
    rows: [
      [
        { kind: 'knob', key: 'osc1Freq', label: 'Osc1 Freq' },
        { kind: 'knob', key: 'osc1Shape', label: 'Shape', aria: 'Osc1 Shape' },
        { kind: 'knob', key: 'osc1Pw', label: 'Pulse W', aria: 'Osc1 Pulse W' },
        { kind: 'btn', key: 'osc1Sync', label: 'Sync' },
      ],
      [
        { kind: 'knob', key: 'osc2Freq', label: 'Osc2 Freq' },
        { kind: 'knob', key: 'osc2Fine', label: 'Fine', aria: 'Osc2 Fine' },
        { kind: 'knob', key: 'osc2Shape', label: 'Shape', aria: 'Osc2 Shape' },
        { kind: 'knob', key: 'osc2Pw', label: 'Pulse W', aria: 'Osc2 Pulse W' },
        {
          kind: 'group',
          label: '',
          items: [
            { kind: 'btn', key: 'osc2LowFreq', label: 'Low Freq' },
            { kind: 'btn', key: 'osc2KeyTrack', label: 'Key Track' },
          ],
        },
      ],
    ],
  });

  panel.addSection({
    title: 'Mixer',
    className: 'span-4',
    rows: [
      [
        { kind: 'knob', key: 'mixOsc1', label: 'Osc 1' },
        { kind: 'knob', key: 'mixOsc2', label: 'Osc 2' },
        { kind: 'knob', key: 'mixSub', label: 'Sub Osc' },
        { kind: 'knob', key: 'mixNoise', label: 'Noise' },
      ],
    ],
  });

  panel.addSection({
    title: 'Low-Pass Filter',
    className: 'span-6',
    rows: [
      [
        { kind: 'knob', key: 'lpfCutoff', label: 'Cutoff', size: 'lg' },
        { kind: 'knob', key: 'lpfRes', label: 'Resonance' },
        { kind: 'knob', key: 'lpfEnvAmt', label: 'Env Amt' },
        { kind: 'btn', key: 'lpfVelocity', label: 'Velocity' },
        {
          kind: 'sel',
          key: 'lpfKeyTrack',
          label: 'Key Amt',
          options: [
            ['off', 'Off'],
            ['half', 'Half'],
            ['full', 'Full'],
          ],
          columns: 1,
        },
      ],
    ],
  });

  panel.addSection({
    title: 'High-Pass Filter',
    className: 'span-4',
    rows: [
      [
        { kind: 'knob', key: 'hpfCutoff', label: 'Cutoff' },
        { kind: 'knob', key: 'hpfRes', label: 'Resonance' },
        { kind: 'knob', key: 'hpfEnvAmt', label: 'Env Amt' },
      ],
    ],
  });

  panel.addSection({
    title: 'Filter Envelope',
    className: 'span-4',
    rows: [
      [
        { kind: 'knob', key: 'fAttack', label: 'Attack' },
        { kind: 'knob', key: 'fDecay', label: 'Decay' },
        { kind: 'knob', key: 'fSustain', label: 'Sustain' },
        { kind: 'knob', key: 'fRelease', label: 'Release' },
      ],
    ],
  });

  panel.addSection({
    title: 'Amplifier Envelope',
    className: 'span-6',
    rows: [
      [
        { kind: 'knob', key: 'aAttack', label: 'Attack' },
        { kind: 'knob', key: 'aDecay', label: 'Decay' },
        { kind: 'knob', key: 'aSustain', label: 'Sustain' },
        { kind: 'knob', key: 'aRelease', label: 'Release' },
        { kind: 'btn', key: 'aVelocity', label: 'Velocity' },
      ],
    ],
  });

  panel.addSection({
    title: 'Effects',
    className: 'span-13',
    rows: [
      [
        { kind: 'btn', key: 'fxOn', label: 'On' },
        { kind: 'knob', key: 'distortion', label: 'Distortion' },
        { kind: 'sel', key: 'fx1Type', label: 'FX 1', options: FX_TYPES, columns: 2 },
        { kind: 'knob', key: 'fx1Mix', label: 'Mix', aria: 'FX 1 Mix', size: 'sm' },
        { kind: 'knob', key: 'fx1P1', label: 'Param 1', aria: 'FX 1 Param 1', size: 'sm' },
        { kind: 'knob', key: 'fx1P2', label: 'Param 2', aria: 'FX 1 Param 2', size: 'sm' },
        { kind: 'sel', key: 'fx2Type', label: 'FX 2', options: FX_TYPES, columns: 2 },
        { kind: 'knob', key: 'fx2Mix', label: 'Mix', aria: 'FX 2 Mix', size: 'sm' },
        { kind: 'knob', key: 'fx2P1', label: 'Param 1', aria: 'FX 2 Param 1', size: 'sm' },
        { kind: 'knob', key: 'fx2P2', label: 'Param 2', aria: 'FX 2 Param 2', size: 'sm' },
      ],
    ],
  });

  panel.addSection({
    title: 'Arpeggiator',
    className: 'sec-arp span-7',
    rows: [
      [
        { kind: 'btn', key: 'arpOn', label: 'Arp On' },
        { kind: 'sel', key: 'arpMode', label: 'Mode', options: ARP_MODES },
        {
          kind: 'sel',
          key: 'arpRange',
          label: 'Range',
          options: [
            [1, '1 Oct'],
            [2, '2 Oct'],
            [3, '3 Oct'],
          ],
        },
        { kind: 'knob', key: 'bpm', label: 'BPM' },
        { kind: 'sel', key: 'timeDiv', label: 'Time', options: TIME_DIVS, columns: 2 },
      ],
    ],
  });

  // ---- chord mode ----
  const chord = new ChordState();
  const chordOn = createLedButton({ id: 'chordOn', section: 'Chord', label: 'On', aria: 'Chord On' }, chord.on, (on) => {
    chord.on = on;
    chord.emit();
    display.show('Chord', on ? 'ON' : 'OFF');
  });
  const chordType = createLedSelect(
    { id: 'chordType', section: 'Chord', label: 'Type', aria: 'Chord Type', options: CHORD_TYPES, columns: 2 },
    chord.type,
    (type) => {
      chord.type = type;
      chord.emit();
      display.show('Chord', CHORD_TYPES.find(([t]) => t === type)![1]);
    },
  );
  const chordInv = createKnob(
    { id: 'chordInv', section: 'Chord', label: 'Inversion', aria: 'Chord Inversion', min: 0, max: MAX_INVERSION, step: 1, format: (v) => `${v}` },
    chord.inversion,
    (v) => {
      chord.inversion = v;
      chord.emit();
    },
    (n, v) => display.show(n, v),
  );
  panel.addSection({
    title: 'Chord',
    className: 'span-4',
    rows: [
      [
        { kind: 'custom', control: chordOn },
        { kind: 'custom', control: chordType },
        { kind: 'custom', control: chordInv },
      ],
    ],
  });

  // ---- sequencer: a separate unit below the synth ----
  const section = 'Sequencer';
  const slot = createLedSelect<string>(
    {
      id: 'seqSlot',
      section,
      label: 'Pattern',
      aria: 'Sequencer Pattern',
      options: [[USER_SLOT, 'USER'], ...DEMOS.map((d) => [d.id, d.name] as const)],
      columns: 3,
    },
    seq.slot,
    (id) => {
      const waits = seq.isPlaying;
      seq.selectSlot(id);
      display.show(waits ? 'Next' : 'Pattern', DEMOS.find((d) => d.id === id)?.name ?? 'USER');
    },
  );
  const play = createLedButton({ id: 'seqPlay', section, label: 'Play', aria: 'Sequencer Play' }, false, (on) => {
    if (!on) return seq.stop();
    seq.play();
    // An empty sequence does not start
    if (!seq.isPlaying) {
      play.set(false);
      display.show('Seq', 'EMPTY');
    }
  });
  const rec = createLedButton({ id: 'seqRec', section, label: 'Record', aria: 'Sequencer Record', color: 'red' }, false, (on) => seq.setRecording(on));
  const rest = createLedButton({ id: 'seqRest', section, label: 'Rest', aria: 'Sequencer Rest', momentary: true }, false, () => seq.rest());
  const tie = createLedButton({ id: 'seqTie', section, label: 'Tie', aria: 'Sequencer Tie', momentary: true }, false, () => seq.tie());
  const clear = createLedButton({ id: 'seqClear', section, label: 'Clear', aria: 'Sequencer Clear', momentary: true, color: 'amber' }, false, () => {
    display.show('Clear', seq.clear() ? 'USER' : 'USER ONLY');
  });
  const seqGrid = createSeqGrid(seq);
  seq.onChange(() => {
    slot.set(seq.slot);
    play.set(seq.isPlaying);
    rec.set(seq.isRecording);
    display.setIdle(seq.isRecording ? `REC ${seq.length}/64` : seq.isPlaying ? `SEQ ${seq.currentStep + 1}/${seq.length}` : BRAND);
  });
  const seqSection = panel.addSection({
    title: section,
    rows: [
      [
        { kind: 'custom', control: slot },
        {
          kind: 'group',
          label: 'Transport',
          items: [
            { kind: 'custom', control: play },
            { kind: 'custom', control: rec },
            { kind: 'custom', control: rest },
            { kind: 'custom', control: tie },
            { kind: 'custom', control: clear },
          ],
        },
        { kind: 'knob', key: 'bpm', id: 'seqTempo', label: 'Tempo' },
        { kind: 'sel', key: 'timeDiv', id: 'seqTime', label: 'Time', options: TIME_DIVS, columns: 2 },
      ],
    ],
  });
  seqSection.querySelector('.sec-row')!.append(seqGrid.el);
  const seqUnit = document.createElement('div');
  seqUnit.className = 'seq-unit';
  seqUnit.append(seqSection);

  // ---- wiring: params → arp / clock ----
  clock.bpm = engine.params.bpm;
  clock.div = engine.params.timeDiv;
  arp.mode = engine.params.arpMode;
  arp.range = engine.params.arpRange;
  engine.onChange((key, value) => {
    switch (key) {
      case 'arpOn':
        arp.setEnabled(value as boolean);
        break;
      case 'arpMode':
        arp.mode = value as ArpMode;
        break;
      case 'arpRange':
        arp.range = value as 1 | 2 | 3;
        break;
      case 'bpm':
        clock.bpm = value as number;
        break;
      case 'timeDiv':
        clock.div = value as TimeDiv;
        break;
    }
  });

  // ---- keyboard ----
  const bottom = document.createElement('div');
  bottom.className = 'bottom';
  app.appendChild(bottom);
  const scale = new ScaleState();
  scale.onChange(() => {
    engine.allNotesOff();
    display.show('Scale', scale.label);
  });
  const input = createNoteInput(engine, arp, seq, scale, chord, notes);
  const player = new MidiPlayer(engine);
  const midiBar = createMidiBar(player, {
    onMidiInToggle: () => connectMidiInput(engine, {
        noteOn: (m, vel) => !app.inert && input.press(`midi:${m}`, m, vel),
        noteOff: (m) => input.release(`midi:${m}`),
      }),
    onMessage: (text) => display.show('MIDI', text),
  });
  const toolbar = document.createElement('div');
  toolbar.className = 'toolbar';
  toolbar.append(midiBar, createScaleBar(scale));
  app.insertBefore(toolbar, bottom);
  const wheels = createWheels(
    (v) => engine.setPitchBend(v),
    (v) => engine.setModWheel(v),
    (n, v) => display.show(n, v),
  );
  engine.onWheel((bend, mod) => {
    wheels.setBend(bend);
    wheels.setMod(mod);
  });
  const keyboard = createKeyboard(input, notes, scale);
  bottom.append(wheels.el, keyboard.el);

  const help = document.createElement('p');
  help.className = 'help';
  help.textContent = 'Keys: A W S E D F T G Y H U J K O L P ; \'  ·  Z / X octave  ·  knobs: drag / wheel / double-click reset / shift = fine';
  app.append(help, seqUnit);

  const controls: SynthUi['controls'] = new Map(panel.controls);
  for (const c of [master, power, hold, wheels.pitch, wheels.mod]) controls.set(c.id, c);
  const ui: SynthUi = { controls, display, seqView: seqGrid, keyboard, notes, scale };
  if (import.meta.env.DEV) Object.assign(window, { __fk6: { engine, ui } });
  await view.mount(ui, { app, toolbar });

  /** Silence without touching any setting or the recording. */
  function powerOff() {
    if (seq.isRecording) seq.setRecording(false);
    seq.stop();
    player.stop();
    keyboard.releaseAll();
    arp.setEnabled(false);
    engine.allNotesOff();
    engine.setMasterVolume(0); // effects may still be ringing
    app.inert = true;
    view.setPowered(false);
    gate.show();
  }
  return {
    powerOn() {
      engine.resume();
      engine.setMasterVolume(volume);
      arp.setEnabled(engine.params.arpOn);
      poweredAt = performance.now();
      power.set(true);
      app.inert = false;
      view.setPowered(true);
      gate.leave();
    },
  };
}
