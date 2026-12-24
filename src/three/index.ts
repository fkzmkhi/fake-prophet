import * as THREE from 'three';
import type { SynthUi } from '../ui/synth-ui';
import { attachDebug } from './debug';
import type { HitTarget } from './hardware';
import { Input, sameTarget } from './input';
import { PART, POWER } from './layout';
import { createHardware } from './model';
import { Opening } from './opening';
import { Overlay } from './overlay';
import { MONO } from './parts/textures';
import { ViewRig } from './rig';
import { createStudio } from './studio';
import { CONTROLS_BY_ID, presetIndex, PRESETS, viewOf } from './viewpoints';

export interface Stage {
  el: HTMLElement;
  /** Take over the screen. */
  show(toolbar: HTMLElement): void;
  /** Off shows the power button in close-up (the state it starts in), on the whole set-up. */
  setPowered(on: boolean, animate: boolean): void;
  /** Mouse and keyboard focus on the start screen in front of it. */
  readonly standby: Pick<Opening, 'point' | 'attend'>;
  /** Stop drawing and let go of everything held here. */
  hide(): void;
  dispose(): void;
}

export interface StageOptions {
  on2d(): void;
  /** The GPU took the picture away; the stage is unusable from now on. */
  onLost(): void;
}

/** Below 40 fps the resolution while the view moves goes down a step; judged over this many consecutive frames. */
const SLOW_MS = 25;
const SLOW_FRAMES = 45;
const PIXEL_RATIOS = [2, 1.5, 1];
/** A lower resolution has to shorten the frames to this share; otherwise something else (30 fps in low power mode) sets the pace. */
const WORTHWHILE = 0.85;
/** A resting view is drawn as sharp as the screen allows. Only a really slow device gives that up. */
const STILL_RATIOS = [3, 2];
const STILL_SLOW_MS = 45;
const STILL_AFTER_MS = 120;
const FONTS = ['500 20px Inter', '600 20px Inter', '700 20px Inter', `500 20px ${MONO}`, `600 20px ${MONO}`];
/** Labels are painted once, so it is worth waiting for the fonts, but not forever. */
const FONT_WAIT_MS = 2500;

/** Rejects with an error named 'NoWebGL' when the browser cannot draw it. */
export async function createStage(ui: SynthUi, opts: StageOptions): Promise<Stage> {
  const el = document.createElement('div');
  el.className = 'stage';
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true'); // names and values are read from the 2D elements
  el.append(canvas);

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  } catch (cause) {
    throw Object.assign(new Error('WebGL unavailable', { cause }), { name: 'NoWebGL' });
  }
  await Promise.race([
    Promise.all(FONTS.map((f) => document.fonts.load(f))).catch(() => {}),
    new Promise((done) => setTimeout(done, FONT_WAIT_MS)),
  ]);
  const scene = new THREE.Scene();
  const studio = createStudio(renderer);
  studio.attach(scene);
  const hw = createHardware(ui, { maxAnisotropy: renderer.capabilities.getMaxAnisotropy() });
  scene.add(hw.root);

  // ---------------------------------------------------------------- drawing on demand
  let visible = false;
  let frame = 0;
  let last = 0;
  let renders = 0;
  let stale = true;
  const wake = () => {
    if (visible && !frame) frame = requestAnimationFrame(tick);
  };
  const rig = new ViewRig(wake);
  const input = new Input({ canvas, ui, hw, rig, wake, onHome: () => rig.goTo(presetIndex('overview')) });
  const overlay = new Overlay(ui, { onPreset: (i) => rig.goTo(i), on2d: opts.on2d }, wake);
  rig.onPreset = (i) => overlay.setPreset(i);
  el.append(overlay.el);

  const opening = new Opening({ rig, hw, studio, canvas, onChrome: (shown) => overlay.setShown(shown), wake });
  overlay.setShown(false);
  /** Development: stop the opening at this second. */
  const hold = { at: Infinity };

  let focus: HitTarget | null = null;
  const anchor = new THREE.Vector3();

  const tick = (now: number) => {
    frame = 0;
    const consecutive = last > 0;
    const elapsed = consecutive ? now - last : 1000 / 60;
    last = now;
    const dt = opening.phase === 'opening' && opening.time >= hold.at ? 0 : Math.min(0.1, elapsed / 1000);

    ui.notes.update(); // same frame as the picture instead of one later
    const playing = opening.update(dt);
    const view = rig.update(dt);
    input.updateHover(view.changed);
    const model = hw.update(dt);
    if (model.shadow) studio.refreshShadows();
    if (view.changed) studio.setViewDistance(rig.current.dist);
    watchMotion(view.changed);
    const draw = stale || view.changed || model.dirty;
    if (draw) {
      stale = false;
      renderer.render(scene, rig.camera);
      renders++;
      if (consecutive) watchSpeed(elapsed, now);
      if (stale) {
        // The resolution just changed, which cleared the canvas
        stale = false;
        renderer.render(scene, rig.camera);
      }
    }
    updateTooltip(now);

    if (playing || view.active || model.active || !ui.notes.idle) wake();
    if (!frame) last = 0;
  };

  const updateTooltip = (now: number) => {
    // Keys have no tooltip; a mouse resting on one does not hide that of the focused part
    const hover = input.hover?.kind === 'key' ? null : input.hover;
    const target = input.active?.target ?? hover ?? focus;
    if (!target) return overlay.setTooltip(null, null, now, false);
    overlay.setTooltip(target, input.active?.touch ? null : topOf(target), now, !!input.active);
  };
  const topOf = (t: HitTarget) => {
    const at = rig.toScreen(hw.anchorOf(t, anchor));
    if (!at) return null;
    const placement = t.kind === 'knob' ? CONTROLS_BY_ID[t.id] : undefined;
    const reach = placement?.kind === 'knob' ? PART.knob[placement.size].r : t.kind === 'button' && t.id === POWER.id ? POWER.ringR : 0.4;
    return { x: at.x, y: at.y - reach * rig.pixelsPerUnit };
  };

  // ---------------------------------------------------------------- resolution
  let quality = 0;
  let judgeFrom = 0;
  let frames = 0;
  let sum = 0;
  /** Average frame time before the last step down. */
  let slowBefore = 0;
  /** Lower resolutions turned out not to help. */
  let paced = false;
  let still = false;
  let stillQuality = 0;
  let stillTimer: number | undefined;
  const pixelRatio = () => Math.min(devicePixelRatio, still ? STILL_RATIOS[stillQuality] : PIXEL_RATIOS[quality]);
  const applyRatio = () => {
    if (renderer.getPixelRatio() === pixelRatio()) return;
    renderer.setPixelRatio(pixelRatio()); // clears the canvas
    stale = true;
    wake();
  };
  const setStill = (on: boolean) => {
    if (on === still) return;
    still = on;
    sum = frames = 0;
    applyRatio();
  };
  /** Called for every frame, before drawing. The last one of a move may be followed by none, hence the timer. */
  const watchMotion = (moving: boolean) => {
    if (opening.phase !== 'on') moving = true;
    if (moving) setStill(false);
    else if (still || stillTimer) return;
    clearTimeout(stillTimer);
    stillTimer = window.setTimeout(() => {
      stillTimer = undefined;
      if (visible && opening.phase === 'on') setStill(true);
    }, STILL_AFTER_MS);
  };
  const watchSpeed = (ms: number, now: number) => {
    // Leave out the start-up second and pauses such as a hidden tab
    if (now < judgeFrom || ms > 250) return;
    sum += ms;
    if (++frames < SLOW_FRAMES) return;
    const average = sum / frames;
    sum = frames = 0;
    if (still) {
      if (average <= STILL_SLOW_MS || stillQuality === STILL_RATIOS.length - 1) return;
      stillQuality++;
      judgeFrom = now + 500;
      return applyRatio();
    }
    if (paced) return;
    if (slowBefore && average > slowBefore * WORTHWHILE) {
      paced = true;
      quality--;
      return applyRatio();
    }
    slowBefore = 0;
    if (average <= SLOW_MS) return;
    const before = pixelRatio();
    while (quality < PIXEL_RATIOS.length - 1 && pixelRatio() === before) quality++;
    if (pixelRatio() === before) studio.setShadowSize(1024);
    else slowBefore = average;
    judgeFrom = now + 500;
    resize();
  };

  const resize = () => {
    if (!visible) return;
    const width = innerWidth;
    const height = innerHeight;
    renderer.setPixelRatio(pixelRatio());
    renderer.setSize(width, height, false);
    rig.resize({ width, height, bottom: overlay.inset });
    opening.resize();
    stale = true;
    wake();
  };

  // ---------------------------------------------------------------- listeners
  const abort = new AbortController();
  const { signal } = abort;
  const cleanups: (() => void)[] = [
    overlay.onResize(resize),
    ui.display.subscribe(wake),
    ui.seqView.subscribe(wake),
    ui.notes.subscribe(wake),
    ...[...ui.controls.values()].map((c) => c.subscribe(wake)),
  ];
  ui.scale.onChange(wake);
  window.addEventListener('resize', resize, { signal });
  // Late web fonts are painted onto the panel once they arrive
  document.fonts.addEventListener('loadingdone', () => setTimeout(wake, 50), { signal });

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const applyMotion = () => {
    rig.reducedMotion = motion.matches;
    hw.setReducedMotion(motion.matches);
    wake();
  };
  motion.addEventListener('change', applyMotion, { signal });
  applyMotion();

  window.addEventListener(
    'keydown',
    (e) => {
      if (!visible || !opening.powered || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.target instanceof Element && e.target.matches('input, select, textarea')) return;
      const i = /^[1-9]$/.test(e.key) ? Number(e.key) - 1 : -1;
      if (i in PRESETS) rig.goTo(i);
    },
    { signal },
  );

  // Keyboard focus lives in the unseen 2D panel and is mirrored onto the model
  const targetOf = (node: Element): HitTarget | null => {
    for (const c of ui.controls.values()) {
      if (!c.el.contains(node)) continue;
      if (c.kind !== 'select') return { kind: c.kind, id: c.id };
      return { kind: 'option', id: c.id, index: Math.max(0, [...c.el.querySelectorAll('[role=radio]')].indexOf(node)) };
    }
    return null;
  };
  const setFocus = (next: HitTarget | null) => {
    if (sameTarget(next, focus)) return;
    focus = next;
    hw.setFocus(next);
    if (next) bringIntoView(next);
    wake();
  };
  const bringIntoView = (t: HitTarget) => {
    if (t.kind === 'key') return;
    const at = rig.toScreen(hw.anchorOf(t, anchor), true);
    const { width, height, bottom } = rig.viewport;
    const margin = 24;
    const inside = at && at.x > margin && at.x < width - margin && at.y > margin && at.y < height - bottom - margin;
    const facing = Math.cos((rig.destination.az * Math.PI) / 180) > 0 || rig.destination.el > 45;
    if (inside && facing) return;
    // With reduced motion this is a cut; leaving the focus off screen would be worse
    const { preset, step } = viewOf(t.id, rig.viewport);
    if (preset === rig.currentPreset && step === rig.presetStep) rig.goTo(presetIndex('overview'));
    else rig.goTo(preset, { step });
  };
  document.addEventListener(
    'focusin',
    (e) => {
      const node = e.target as Element;
      setFocus(visible && node.matches(':focus-visible') ? targetOf(node) : null);
    },
    { signal },
  );
  document.addEventListener(
    'focusout',
    (e) => {
      if (!e.relatedTarget) setFocus(null);
    },
    { signal },
  );
  canvas.addEventListener('webglcontextlost', () => opts.onLost(), { signal });

  // ---------------------------------------------------------------- ready
  await renderer.compileAsync(scene, rig.camera);

  const stage: Stage = {
    el,
    standby: opening,
    show(toolbar) {
      visible = true;
      overlay.adopt(toolbar);
      resize();
      judgeFrom = performance.now() + 1500;
      wake();
    },
    setPowered(on, animate) {
      input.cancelAll();
      setFocus(null);
      judgeFrom = performance.now() + 2000;
      opening.setPowered(on, animate);
    },
    hide() {
      input.cancelAll();
      ui.keyboard.releaseAll();
      setFocus(null);
      visible = false;
      clearTimeout(stillTimer);
      stillTimer = undefined;
      still = false;
      cancelAnimationFrame(frame);
      frame = last = 0;
    },
    dispose() {
      stage.hide();
      abort.abort();
      for (const c of cleanups) c();
      input.dispose();
      hw.dispose();
      studio.dispose();
      renderer.dispose();
      el.remove();
    },
  };
  if (import.meta.env.DEV) attachDebug({ ui, hw, rig, renderer, renders: () => renders, pixelRatio, opening, hold });
  return stage;
}
