/**
 * Contract shared by every on-panel control. The 2D widgets implement it and any other view
 * (e.g. the 3D one) reads and drives the same instance, so no state is ever duplicated.
 */

export interface Base {
  /** Param key for patch params, otherwise master / hold / seqPlay / ... */
  id: string;
  label: string;
  /** Title of the panel section the control belongs to. */
  section: string;
  /** Focusable 2D element (role / aria values live here). */
  el: HTMLElement;
  /** Fires after the value changed, whatever the source. Returns an unsubscribe function. */
  subscribe(fn: () => void): () => void;
}

export interface KnobControl extends Base {
  kind: 'knob';
  bipolar: boolean;
  /** Current position 0..1 (after stepping). */
  norm(): number;
  text(): string;
  /** Move by a 0..1 amount. The unrounded position is accumulated until endNudge(). */
  nudge(dNorm: number): void;
  endNudge(): void;
  reset(): void;
}

export interface ButtonControl extends Base {
  kind: 'button';
  color: 'blue' | 'red' | 'amber';
  momentary: boolean;
  /** LED state. Momentary buttons light briefly after press(). */
  isOn(): boolean;
  press(): void;
}

export interface SelectControl extends Base {
  kind: 'select';
  options: readonly { value: string | number; label: string }[];
  index(): number;
  pick(i: number): void;
}

export interface WheelControl extends Base {
  kind: 'wheel';
  bipolar: boolean;
  /** -1..1 when bipolar, else 0..1. */
  value(): number;
  /** Move by an amount in value units. */
  nudge(d: number): void;
  /** Let go: bipolar wheels spring back to 0, others stay. */
  release(): void;
}

export type Control = KnobControl | ButtonControl | SelectControl | WheelControl;

export function createEmitter() {
  const listeners = new Set<() => void>();
  return {
    emit() {
      for (const l of listeners) l();
    },
    subscribe(fn: () => void) {
      listeners.add(fn);
      return () => {
        listeners.delete(fn);
      };
    },
  };
}

// ---- input → amount mapping, shared by all views ----

/** Knob amount for a vertical drag of `dy` screen px (down = positive). */
export const dragToNorm = (dy: number, fine: boolean) => -dy / (fine ? 1600 : 180);

/** Wheel direction: 1 = up, -1 = down. macOS turns shift+wheel into deltaX. */
export const wheelDirection = (e: WheelEvent) => -Math.sign(e.deltaY || e.deltaX);

/** Knob amount for one wheel event. */
export const wheelToNorm = (e: WheelEvent) => wheelDirection(e) * (e.shiftKey ? 0.004 : 0.03);
