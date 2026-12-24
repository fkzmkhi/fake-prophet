import type * as THREE from 'three';
import type { PowerLook } from './parts/power';

/** What the pointer can hit. `control` ids match `SynthUi.controls`. */
export type HitTarget =
  | { kind: 'knob'; id: string }
  | { kind: 'button'; id: string }
  | { kind: 'option'; id: string; index: number }
  | { kind: 'wheel'; id: string }
  /** `depth` is 0 at the back of the key and 1 at its front edge (drives velocity). */
  | { kind: 'key'; midi: number; depth: number };

/** The synth model: built from layout.ts, mirrors SynthUi, holds no parameter state of its own. */
export interface Hardware {
  root: THREE.Object3D;
  /** Nearest target under the ray, or null for the bare chassis / nothing. Allocation-light: runs per pointer event. */
  hitTest(raycaster: THREE.Raycaster): HitTarget | null;
  /** World-space anchor of a target's top centre (tooltips, tests, focus framing). */
  anchorOf(target: HitTarget, out: THREE.Vector3): THREE.Vector3;
  setHover(target: HitTarget | null): void;
  setFocus(target: HitTarget | null): void;
  /** Target currently being pressed or dragged by a pointer (button travel, knob value arc). */
  setPressed(target: HitTarget, pressed: boolean): void;
  setReducedMotion(on: boolean): void;
  /** Everything that glows goes dark or comes up, with an LED sweep unless `sweep` is off or motion is reduced. Starts dark. */
  setPowered(on: boolean, sweep?: boolean): void;
  /** The power button by itself; hover and press come on top. */
  setPower(look: PowerLook): void;
  /**
   * Advance animations. `dirty`: something visible changed, so a frame must be rendered.
   * `shadow`: a shadow caster moved. `active`: call again next frame even without new input.
   */
  update(dt: number): { dirty: boolean; shadow: boolean; active: boolean };
  dispose(): void;
}
