import * as THREE from 'three';
import { dragToNorm, wheelDirection, wheelToNorm, type Control } from '../ui/control';
import { strikeVelocity } from '../ui/keyboard';
import type { SynthUi } from '../ui/synth-ui';
import type { Hardware, HitTarget } from './hardware';
import type { ViewRig } from './rig';

/** Screen px for the full throw of a pitch / mod wheel. */
const WHEEL_THROW_PX = 120;
/** Wheel events closer together than this belong to one scroll and keep their first target. */
const SCROLL_GAP_MS = 200;
const TAP_MS = 350;
const TAP_SLOP_PX = 6;

export const sameTarget = (a: HitTarget | null, b: HitTarget | null): boolean =>
  a === b ||
  (!!a &&
    !!b &&
    a.kind === b.kind &&
    (a.kind === 'key'
      ? a.midi === (b as typeof a).midi
      : a.id === (b as typeof a).id && (a.kind !== 'option' || a.index === (b as typeof a).index)));

/** What a pointer does is decided when it goes down and stays that way until it is lifted. */
type Gesture =
  | { kind: 'part'; target: HitTarget; inside: boolean }
  | { kind: 'rotate' | 'pan' }
  /** Resting on the case while something is being played. */
  | { kind: 'idle' };

interface Pointer {
  x: number;
  y: number;
  travel: number;
  gesture: Gesture;
}

export interface InputDeps {
  canvas: HTMLCanvasElement;
  ui: SynthUi;
  hw: Hardware;
  rig: ViewRig;
  wake(): void;
  /** Double click / double tap on the bare case or desk. */
  onHome(): void;
}

/** Mouse, touch and pen on the 3D view: plays the parts or moves the viewpoint. */
export class Input {
  /** Part under a resting mouse, null while something is being operated. */
  hover: HitTarget | null = null;
  /** Control operated last by a pointer that is still down. */
  active: { target: HitTarget; touch: boolean } | null = null;

  private readonly pointers = new Map<number, Pointer>();
  private readonly raycaster = new THREE.Raycaster();
  private readonly abort = new AbortController();
  private mouse: { x: number; y: number } | null = null;
  private hoverStale = false;
  private lastTap: { target: HitTarget | null; time: number; x: number; y: number } | null = null;
  private scroll: { target: HitTarget | null; time: number } | null = null;
  private scrollEnd: { control: Control; timer: number } | null = null;

  constructor(private readonly d: InputDeps) {
    const { canvas } = d;
    const { signal } = this.abort;
    canvas.addEventListener('pointerdown', (e) => this.down(e), { signal });
    canvas.addEventListener('pointermove', (e) => this.moveTo(e), { signal });
    canvas.addEventListener('pointerup', (e) => this.up(e, true), { signal });
    canvas.addEventListener('pointercancel', (e) => this.up(e, false), { signal });
    canvas.addEventListener('lostpointercapture', (e) => this.up(e, false), { signal });
    canvas.addEventListener('pointerleave', () => this.leave(), { signal });
    canvas.addEventListener('wheel', (e) => this.wheel(e), { passive: false, signal });
    canvas.addEventListener('contextmenu', (e) => e.preventDefault(), { signal });
    window.addEventListener('blur', () => this.cancelAll(), { signal });
  }

  /** Call once per frame: the part under the cursor also changes when the view moves. */
  updateHover(viewMoved: boolean) {
    if (!this.hoverStale && !viewMoved) return;
    this.hoverStale = false;
    const next = this.mouse && this.pointers.size === 0 ? this.hit(this.mouse.x, this.mouse.y) : null;
    if (!sameTarget(next, this.hover)) this.d.hw.setHover(next);
    this.hover = next;
    this.paintCursor();
  }

  /** Let go of everything without triggering anything. */
  cancelAll() {
    for (const id of [...this.pointers.keys()]) this.finish(id, false);
    this.endScroll();
    this.leave();
  }

  dispose() {
    this.cancelAll();
    this.abort.abort();
  }

  private hit(x: number, y: number) {
    return this.d.hw.hitTest(this.d.rig.rayAt(x, y, this.raycaster));
  }

  private controlOf(t: HitTarget): Control | undefined {
    return t.kind === 'key' ? undefined : this.d.ui.controls.get(t.id);
  }

  private get playing() {
    return [...this.pointers.values()].some((p) => p.gesture.kind === 'part');
  }

  // ---------- pointers ----------

  private down(e: PointerEvent) {
    // A second mouse button never changes what the first one started
    if (this.pointers.has(e.pointerId) || e.button > 2 || e.button === 1) return;
    const { canvas, rig } = this.d;
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch {
      // Already lifted again; the pointerup still arrives
    }
    if (e.pointerType === 'mouse') this.mouse = { x: e.clientX, y: e.clientY };
    const pointer: Pointer = { x: e.clientX, y: e.clientY, travel: 0, gesture: { kind: 'idle' } };
    this.pointers.set(e.pointerId, pointer);
    this.hoverStale = true;

    // ctrl + click is the Mac's right click
    if (e.button === 2 || (e.pointerType === 'mouse' && e.ctrlKey)) pointer.gesture = { kind: 'pan' };
    else {
      const target = this.hit(e.clientX, e.clientY);
      if (target && this.start(e, target)) {
        pointer.gesture = { kind: 'part', target, inside: true };
        // Playing wins: the view holds still until the fingers resting on it are lifted
        rig.stop();
        for (const p of this.pointers.values()) if (p.gesture.kind !== 'part') p.gesture = { kind: 'idle' };
      } else if (!target && !this.playing) pointer.gesture = { kind: 'rotate' };
    }
    this.paintCursor();
    this.d.wake();
  }

  /** Returns false if the part is already in someone's hand. */
  private start(e: PointerEvent, target: HitTarget): boolean {
    const { ui, hw } = this.d;
    if (target.kind === 'key') {
      ui.keyboard.press(e.pointerId, target.midi, strikeVelocity(target.depth));
      return true;
    }
    for (const p of this.pointers.values()) if (p.gesture.kind === 'part' && sameTarget(p.gesture.target, target)) return false;
    const control = this.controlOf(target);
    if (!control) return false;
    this.endScroll();
    if (control.kind === 'knob') {
      control.endNudge();
      ui.display.show(control.label, control.text());
    }
    hw.setPressed(target, true);
    this.active = { target, touch: e.pointerType === 'touch' };
    return true;
  }

  private moveTo(e: PointerEvent) {
    if (e.pointerType === 'mouse') this.mouse = { x: e.clientX, y: e.clientY };
    this.hoverStale = true;
    this.d.wake();
    const p = this.pointers.get(e.pointerId);
    if (!p) return;
    const dx = e.clientX - p.x;
    const dy = e.clientY - p.y;
    p.travel += Math.abs(dx) + Math.abs(dy);
    const g = p.gesture;
    if (g.kind === 'part') this.drag(e, g, dy);
    else if (g.kind === 'pan') this.d.rig.pan(dx, dy);
    else if (g.kind === 'rotate') {
      const other = [...this.pointers.values()].find((o) => o !== p && o.gesture.kind === 'rotate');
      if (!other) this.d.rig.rotate(dx, dy);
      else {
        // Two fingers: spread to zoom around their middle, move together to pan
        const before = Math.hypot(p.x - other.x, p.y - other.y);
        const after = Math.hypot(e.clientX - other.x, e.clientY - other.y);
        this.d.rig.pan(dx / 2, dy / 2);
        if (before > 1 && after > 1) this.d.rig.zoom(before / after, (e.clientX + other.x) / 2, (e.clientY + other.y) / 2);
      }
    }
    p.x = e.clientX;
    p.y = e.clientY;
  }

  private drag(e: PointerEvent, g: Gesture & { kind: 'part' }, dy: number) {
    const { target } = g;
    if (target.kind === 'key') {
      // All positions since the last frame, so a fast glissando does not skip keys
      const path = e.getCoalescedEvents?.() ?? [];
      for (const c of path.length > 0 ? path : [e]) {
        const over = this.hit(c.clientX, c.clientY);
        this.d.ui.keyboard.move(e.pointerId, over?.kind === 'key' ? over.midi : -1);
      }
      return;
    }
    const control = this.controlOf(target)!;
    if (control.kind === 'knob') control.nudge(dragToNorm(dy, e.shiftKey));
    else if (control.kind === 'wheel') control.nudge((-dy / WHEEL_THROW_PX) * (control.bipolar ? 2 : 1));
    else {
      const inside = sameTarget(this.hit(e.clientX, e.clientY), target);
      if (inside !== g.inside) this.d.hw.setPressed(target, inside);
      g.inside = inside;
    }
  }

  private up(e: PointerEvent, commit: boolean) {
    const p = this.pointers.get(e.pointerId);
    if (!p) return;
    this.finish(e.pointerId, commit);
    if (commit) this.tap(e, p);
  }

  private finish(id: number, commit: boolean) {
    const p = this.pointers.get(id)!;
    this.pointers.delete(id);
    this.hoverStale = true;
    this.d.wake();
    if (p.gesture.kind === 'part') {
      const { target, inside } = p.gesture;
      if (target.kind === 'key') this.d.ui.keyboard.release(id);
      else {
        this.d.hw.setPressed(target, false);
        if (sameTarget(this.active?.target ?? null, target)) this.active = null;
        const control = this.controlOf(target)!;
        if (control.kind === 'knob') control.endNudge();
        else if (control.kind === 'wheel') control.release();
        else if (commit && inside) {
          if (control.kind === 'button') control.press();
          else if (target.kind === 'option') control.pick(target.index);
        }
      }
    }
    this.paintCursor();
  }

  /** Double click / tap: knobs go back to their default, the bare case returns to the overview. */
  private tap(e: PointerEvent, p: Pointer) {
    const g = p.gesture;
    if (p.travel > TAP_SLOP_PX || (g.kind !== 'rotate' && !(g.kind === 'part' && g.target.kind === 'knob'))) {
      this.lastTap = null;
      return;
    }
    const target = g.kind === 'part' ? g.target : null;
    const last = this.lastTap;
    this.lastTap = { target, time: e.timeStamp, x: e.clientX, y: e.clientY };
    if (!last || e.timeStamp - last.time > TAP_MS || !sameTarget(last.target, target)) return;
    if (Math.hypot(e.clientX - last.x, e.clientY - last.y) > 24) return;
    this.lastTap = null;
    if (!target) return this.d.onHome();
    const control = this.controlOf(target);
    if (control?.kind === 'knob') control.reset();
  }

  private leave() {
    this.mouse = null;
    this.hoverStale = true;
    this.d.wake();
  }

  // ---------- scroll wheel ----------

  private wheel(e: WheelEvent) {
    e.preventDefault();
    const { rig } = this.d;
    const unit = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : 1;
    const zoom = (rate: number) => {
      if (!this.playing) rig.zoom(Math.exp((e.deltaY || e.deltaX) * unit * rate), e.clientX, e.clientY);
    };
    if (e.ctrlKey) return zoom(0.01); // trackpad pinch
    const fresh = !this.scroll || e.timeStamp - this.scroll.time > SCROLL_GAP_MS;
    this.scroll = { target: fresh ? this.hit(e.clientX, e.clientY) : this.scroll!.target, time: e.timeStamp };
    const { target } = this.scroll;
    const control = target ? this.controlOf(target) : undefined;
    if (control?.kind !== 'knob' && control?.kind !== 'wheel') return zoom(0.0012);
    if (!wheelDirection(e)) return;
    rig.stop();
    if (this.scrollEnd && this.scrollEnd.control !== control) this.endScroll();
    if (control.kind === 'knob') control.nudge(wheelToNorm(e));
    else control.nudge(wheelDirection(e) * 0.05);
    clearTimeout(this.scrollEnd?.timer);
    this.scrollEnd = { control, timer: window.setTimeout(() => this.endScroll(), 250) };
  }

  private endScroll() {
    if (!this.scrollEnd) return;
    const { control, timer } = this.scrollEnd;
    clearTimeout(timer);
    this.scrollEnd = null;
    const held = [...this.pointers.values()].some((p) => p.gesture.kind === 'part' && this.controlOf(p.gesture.target) === control);
    if (held) return;
    if (control.kind === 'knob') control.endNudge();
    else if (control.kind === 'wheel') control.release();
  }

  private paintCursor() {
    let cursor = 'grab';
    const target = this.active?.target ?? this.hover;
    const busy = [...this.pointers.values()].find((p) => p.gesture.kind !== 'idle')?.gesture.kind;
    if (busy === 'rotate' || busy === 'pan') cursor = 'grabbing';
    else if (busy === 'part' && !this.active) cursor = 'pointer';
    else if (target) cursor = target.kind === 'knob' || target.kind === 'wheel' ? 'ns-resize' : 'pointer';
    const { style } = this.d.canvas;
    if (style.cursor !== cursor) style.cursor = cursor;
  }
}
