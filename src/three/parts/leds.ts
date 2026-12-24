import * as THREE from 'three';
import { ACTIVE, DIRTY, glow, instanced, type Part, type PartContext } from './common';
import { createGlowTexture } from './textures';

export interface LedColor {
  led: THREE.Color;
  halo: THREE.Color;
}

const lit = (css: string, intensity: number, halo: string): LedColor => ({ led: glow(css, intensity), halo: new THREE.Color(halo) });
const BLACK = new THREE.Color(0);
const dark = (css: string): LedColor => ({ led: new THREE.Color(css), halo: BLACK });

/** Kept at 1.5 or below: brighter cores clip to white and lose their colour. */
export const LED = {
  blue: lit('#2f7bff', 1.5, '#3d82ff'),
  red: lit('#ff3a28', 1.5, '#ff4030'),
  amber: lit('#ff9620', 1.4, '#ff9c28'),
  auto: lit('#ff8a1c', 1.4, '#ff8a1c'),
  held: { led: glow('#2f7bff', 0.2), halo: BLACK } as LedColor,
} as const;
export const LED_OFF = { blue: dark('#1c2028'), red: dark('#3a1c18'), amber: dark('#3a2a18'), lamp: dark('#2b2a28') } as const;

export interface LedSpec {
  mesh: THREE.InstancedMesh;
  index: number;
  off: LedColor;
  /** Colour shown by the power-on sweep. */
  flash: LedColor;
  /** Halo placement in synth space. */
  halo: THREE.Matrix4;
  /** Seconds to go dark; lighting up is immediate. */
  fade: number;
  /** Shows its real state even while the sweep runs (keys can already be played). */
  live: boolean;
}

interface Led extends LedSpec {
  target: LedColor;
  bright: boolean;
  led: THREE.Color;
  glow: THREE.Color;
  delay: number;
}

const SWEEP = { start: 0.35, end: 1, step: 0.02, flash: 0.1 };
const HIDDEN = new THREE.Matrix4().makeScale(0, 0, 0);

const differs = (a: THREE.Color, b: THREE.Color) => Math.abs(a.r - b.r) + Math.abs(a.g - b.g) + Math.abs(a.b - b.b) > 0.004;

/** All LEDs of the synth: colours, fading, the light they spill and the power-on sweep. */
export class Leds implements Part {
  readonly object = new THREE.Group();
  private readonly leds: Led[] = [];
  private halos?: THREE.InstancedMesh;
  private stale = true;
  private sweep = -1;
  private powered = false;

  constructor(private readonly ctx: PartContext) {}

  add(spec: LedSpec): number {
    const e = spec.halo.elements;
    // Diagonal wave from the rear left to the front right, across both units
    const wave = ((e[12] + 31) / 62) * 0.6 + ((e[14] + 36) / 42) * 0.4;
    const steps = (SWEEP.end - SWEEP.start - SWEEP.flash) / SWEEP.step;
    this.leds.push({
      ...spec,
      target: spec.off,
      bright: false,
      led: spec.off.led.clone(),
      glow: new THREE.Color(0),
      delay: SWEEP.start + Math.round(THREE.MathUtils.clamp(wave, 0, 1) * steps) * SWEEP.step,
    });
    return this.leds.length - 1;
  }

  /** Call once after every add(). */
  build() {
    const material = new THREE.MeshBasicMaterial({
      map: createGlowTexture(),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      fog: false,
    });
    this.halos = instanced(new THREE.PlaneGeometry(1, 1), material, this.leds.length);
    this.halos.renderOrder = 5;
    this.leds.forEach((l, i) => this.write(l, i));
    this.object.add(this.halos);
  }

  set(id: number, target: LedColor, bright: boolean) {
    const l = this.leds[id];
    if (l.target === target) return;
    l.target = target;
    l.bright = bright;
    this.stale = true;
  }

  setPowered(on: boolean, sweep: boolean) {
    this.powered = on;
    this.sweep = on && sweep ? 0 : -1;
    this.stale = true;
  }

  update(dt: number): number {
    if (!this.stale) return 0;
    this.stale = false;
    if (this.sweep >= 0) this.sweep += dt;
    if (this.sweep >= SWEEP.end || this.ctx.motion.reduced) this.sweep = -1;
    const t = this.sweep;
    let flags = 0;
    this.leds.forEach((l, i) => {
      let { target, bright } = l;
      if (!this.powered) {
        bright = false;
        target = l.off;
      } else if (t >= 0 && !(l.live && l.bright)) {
        bright = t >= l.delay && t < l.delay + SWEEP.flash;
        target = bright ? l.flash : l.off;
      }
      const ledMoves = differs(l.led, target.led);
      const glowMoves = differs(l.glow, target.halo);
      if (!ledMoves && !glowMoves) return;
      const k = bright || this.ctx.motion.reduced ? 1 : 1 - Math.exp((-3.5 * dt) / l.fade);
      l.led.lerp(target.led, k);
      l.glow.lerp(target.halo, k);
      if (!differs(l.led, target.led)) l.led.copy(target.led);
      else this.stale = true;
      if (!differs(l.glow, target.halo)) l.glow.copy(target.halo);
      else this.stale = true;
      this.write(l, i);
      flags |= DIRTY;
    });
    if (this.sweep >= 0) this.stale = true;
    return this.stale ? flags | ACTIVE : flags;
  }

  private write(l: Led, i: number) {
    l.mesh.setColorAt(l.index, l.led);
    l.mesh.instanceColor!.needsUpdate = true;
    const halos = this.halos!;
    halos.setColorAt(i, l.glow);
    halos.setMatrixAt(i, l.glow.r + l.glow.g + l.glow.b > 0 ? l.halo : HIDDEN);
    halos.instanceColor!.needsUpdate = halos.instanceMatrix.needsUpdate = true;
  }
}

/** Unlit, so the colour on screen does not depend on the daylight. */
export const createLedMaterial = () => new THREE.MeshBasicMaterial({ fog: false });
