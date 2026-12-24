import * as THREE from 'three';
import type { Hardware } from './hardware';
import { POWER } from './layout';
import { SYNTH_UNIT } from './parts/units';
import type { ViewRig } from './rig';
import type { Studio } from './studio';
import { FOV, presetIndex, type Pose, type Viewport } from './viewpoints';

type Span = readonly [from: number, to: number];

/** Seconds after the button was pressed. */
const ON = {
  sink: [0, 0.08],
  rise: [0.08, 0.22],
  flash: [0.04, 0.1],
  flashFade: [0.16, 0.7],
  electronics: 0.1,
  view: [0.12, 1.6],
  plate: [0.2, 0.6],
  light: [0.2, 1.3],
  rim: [0.5, 1.3],
  /** The bar at the bottom appears. */
  bar: 1.3,
  end: 1.6,
} as const;
const OFF = { rim: [0, 0.3], light: [0.1, 1], view: [0.05, 1.2], plate: [0.75, 1.15], end: 1.2 } as const satisfies Record<string, Span | number>;

/** Rim of the button while the synth is on. */
const RIM_ON = 0.28;
const BREATH = { low: 0.35, high: 0.75, period: 3.5, still: 0.75 };
/** While only the lamp breathes this many pictures per second are enough. */
const IDLE_FPS = 30;
/** Seconds the overview takes to replace the close-up when motion is reduced. */
const DISSOLVE_MS = 200;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const within = (t: number, [from, to]: Span) => clamp01((t - from) / (to - from));
const easeOut = (t: number) => 1 - (1 - t) ** 3;
const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);
const mix = THREE.MathUtils.lerp;

const onPanel = (dx: number, dy: number, z: number) =>
  new THREE.Vector3(POWER.x + dx, POWER.y + dy, z).applyMatrix4(SYNTH_UNIT.matrix);

/** The button in close-up: `high` cm of the panel, or `wide` cm where the screen is narrower than that. */
function closeUp({ width, height }: Viewport): Pose {
  const portrait = width < height;
  const wide = portrait ? 2.7 : 2.95;
  const high = Math.max(4.2, wide / (width / height));
  return {
    az: -3,
    el: portrait ? 66 : 60,
    dist: high / (2 * Math.tan(THREE.MathUtils.degToRad(FOV / 2))),
    // Tall screens show more of the panel: aim low enough to keep the desk behind it out of sight
    target: onPanel(0, portrait ? Math.min(-0.7, 1.35 - high / 2) : -0.45, 0.1),
  };
}

export interface OpeningDeps {
  rig: ViewRig;
  hw: Hardware;
  studio: Studio;
  canvas: HTMLCanvasElement;
  /** The rest of the screen may be shown (or has to go). */
  onChrome(shown: boolean): void;
  wake(): void;
}

/** Start screen: the power button in close-up, the pull back to the whole set-up, and the way back when switched off. */
export class Opening {
  phase: 'standby' | 'opening' | 'on' | 'closing' = 'standby';
  /** Seconds into the current phase. */
  time = 0;
  private pointer: { x: number; y: number } | null = null;
  private attended = false;
  private hovered = false;
  private light = 0;
  private plate = 1;
  /** Where light and plate were when the phase began: a press may come before the last one has played out. */
  private from = { light: 0, plate: 1 };
  private sinceDrawn = 0;
  private readonly centre = onPanel(0, 0, POWER.ringH);
  private readonly edge = onPanel(POWER.ringR, 0, POWER.ringH);

  constructor(private readonly d: OpeningDeps) {
    d.studio.setDaylight(0);
  }

  get powered() {
    return this.phase === 'opening' || this.phase === 'on';
  }

  /** Mouse over the start screen; null once it left. */
  point(at: { x: number; y: number } | null) {
    this.pointer = at;
    this.d.wake();
  }

  /** Keyboard focus on the start screen. */
  attend(on: boolean) {
    this.attended = on;
    this.d.wake();
  }

  setPowered(on: boolean, animate: boolean) {
    const { hw, rig } = this.d;
    if (on === this.powered && animate) return;
    this.from = { light: this.light, plate: this.plate };
    this.time = 0;
    this.phase = on ? 'opening' : 'closing';
    this.pointer = null;
    this.d.onChrome(false);
    this.setHover(false);
    if (!on) hw.setPowered(false);
    if (!animate || rig.reducedMotion) this.finish(animate);
    this.d.wake();
  }

  /** Call when the screen changed size. */
  resize() {
    if (this.powered) return;
    const left = this.phase === 'closing' ? Math.max(0, OFF.view[1] - this.time) : 0;
    this.d.rig.moveTo(closeUp(this.d.rig.viewport), left * 1000);
  }

  /** Returns true while it has to be called again next frame. */
  update(dt: number): boolean {
    const before = this.time;
    this.time += dt;
    const reached = (t: number) => before < t && this.time >= t;
    switch (this.phase) {
      case 'standby':
        return this.standBy(dt);
      case 'opening':
        this.open(reached);
        break;
      case 'closing':
        this.close(before);
        break;
    }
    return this.phase !== 'on';
  }

  private standBy(dt: number) {
    const { hw, rig } = this.d;
    const reduced = rig.reducedMotion;
    const near = this.nearness();
    this.setHover(this.attended || near >= 1);
    this.sinceDrawn += dt;
    if (!reduced && near === 0 && this.sinceDrawn < 0.9 / IDLE_FPS) return true;
    this.sinceDrawn = 0;
    const wave = 0.5 - 0.5 * Math.cos((this.time / BREATH.period) * Math.PI * 2);
    const breath = reduced ? BREATH.still : mix(BREATH.low, BREATH.high, wave);
    hw.setPower({ lamp: mix(breath, 1, THREE.MathUtils.smoothstep(near, 0, 1)), rim: 0, press: 0, white: 0, plate: 1 });
    return !reduced;
  }

  private setHover(on: boolean) {
    if (on === this.hovered) return;
    this.hovered = on;
    this.d.hw.setHover(on ? { kind: 'button', id: POWER.id } : null);
  }

  /** 0 far from the button, 1 on it. */
  private nearness() {
    const { rig } = this.d;
    const c = rig.toScreen(this.centre);
    const e = rig.toScreen(this.edge);
    if (!this.pointer || !c || !e) return 0;
    const r = Math.hypot(e.x - c.x, e.y - c.y);
    return clamp01((3 * r - Math.hypot(this.pointer.x - c.x, this.pointer.y - c.y)) / (2 * r));
  }

  private open(reached: (t: number) => boolean) {
    const { hw, rig } = this.d;
    const t = this.time;
    if (reached(ON.electronics)) hw.setPowered(true);
    if (reached(ON.view[0])) rig.goTo(presetIndex('overview'), { ms: (ON.view[1] - ON.view[0]) * 1000 });
    if (reached(ON.bar)) this.d.onChrome(true);
    this.show({
      lamp: 1,
      rim: mix(1, RIM_ON, within(t, ON.rim)),
      press: within(t, ON.sink) - easeOut(within(t, ON.rise)),
      white: within(t, ON.flash) * (1 - easeOut(within(t, ON.flashFade))),
      plate: mix(this.from.plate, 0, within(t, ON.plate)),
      light: mix(this.from.light, 1, easeInOut(within(t, ON.light))),
    });
    if (t >= ON.end) this.phase = 'on';
  }

  private close(before: number) {
    const { rig } = this.d;
    const t = this.time;
    if (before === 0) rig.moveTo(closeUp(rig.viewport), (OFF.view[1] - OFF.view[0]) * 1000);
    this.show({
      lamp: mix(1, BREATH.low, within(t, OFF.rim)),
      rim: mix(RIM_ON, 0, within(t, OFF.rim)),
      press: 0,
      white: 0,
      plate: mix(this.from.plate, 1, within(t, OFF.plate)),
      light: mix(this.from.light, 0, easeInOut(within(t, OFF.light))),
    });
    if (t < OFF.end) return;
    this.phase = 'standby';
    this.time = 0;
  }

  /** Straight to the end of the phase. */
  private finish(dissolve: boolean) {
    const { hw, rig, canvas } = this.d;
    const on = this.phase === 'opening';
    if (on) {
      hw.setPowered(true, false);
      rig.goTo(presetIndex('overview'), { animate: false, step: 0 });
      this.d.onChrome(true);
    } else rig.moveTo(closeUp(rig.viewport), 0);
    this.show({ lamp: on ? 1 : BREATH.still, rim: on ? RIM_ON : 0, press: 0, white: 0, plate: on ? 0 : 1, light: on ? 1 : 0 });
    this.phase = on ? 'on' : 'standby';
    this.time = 0;
    if (dissolve) canvas.animate([{ opacity: 0 }, { opacity: 1 }], DISSOLVE_MS);
  }

  private show({ light, ...look }: { lamp: number; rim: number; press: number; white: number; plate: number; light: number }) {
    this.light = light;
    this.plate = look.plate;
    this.d.hw.setPower(look);
    this.d.studio.setDaylight(light);
  }
}
