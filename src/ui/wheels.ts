import { createEmitter, wheelDirection, type WheelControl } from './control';

export interface WheelsHandle {
  el: HTMLElement;
  pitch: WheelControl;
  mod: WheelControl;
  setBend(v: number): void; // -1..1
  setMod(v: number): void; // 0..1
}

interface WheelOpts {
  id: string;
  label: string;
  /** Value range mapping: bipolar wheels rest at centre and spring back. */
  bipolar: boolean;
}

function wheel(
  opts: WheelOpts,
  onChange: (v: number) => void,
  onTouch?: (label: string, text: string) => void,
): WheelControl & { set(v: number): void } {
  const el = document.createElement('div');
  el.className = 'wheel';
  el.tabIndex = 0;
  el.setAttribute('role', 'slider');
  el.setAttribute('aria-orientation', 'vertical');
  el.setAttribute('aria-label', opts.label);
  el.setAttribute('aria-valuemin', opts.bipolar ? '-100' : '0');
  el.setAttribute('aria-valuemax', '100');
  const track = document.createElement('div');
  track.className = 'wheel-track';
  const ridges = document.createElement('div');
  ridges.className = 'wheel-ridges';
  const marker = document.createElement('div');
  marker.className = 'wheel-marker';
  track.append(ridges, marker);
  const label = document.createElement('span');
  label.className = 'wheel-label';
  label.textContent = opts.label;
  el.append(track, label);

  const { emit, subscribe } = createEmitter();
  let value = 0; // bipolar: -1..1, else 0..1
  const fmt = () => (opts.bipolar ? `${value >= 0 ? '+' : ''}${Math.round(value * 100)}` : `${Math.round(value * 100)}`);
  const render = () => {
    const n = opts.bipolar ? (value + 1) / 2 : value; // 0..1, 1 = top
    marker.style.top = `${(1 - n) * 100}%`;
    ridges.style.backgroundPositionY = `${n * 60}px`;
    el.setAttribute('aria-valuenow', String(Math.round(value * 100)));
    el.setAttribute('aria-valuetext', fmt());
  };
  const set = (v: number, notify = true) => {
    const next = Math.min(1, Math.max(opts.bipolar ? -1 : 0, v));
    const changed = next !== value;
    value = next;
    render();
    if (notify) {
      onChange(value);
      onTouch?.(opts.label, fmt());
    }
    if (changed) emit();
  };
  const nudge = (d: number) => {
    clearTimeout(springTimer);
    set(value + d);
  };
  const release = () => {
    clearTimeout(springTimer);
    if (opts.bipolar) set(0); // spring back
  };
  let springTimer: number | undefined;

  let pointer: number | undefined;
  let lastY = 0;
  el.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || pointer !== undefined) return;
    pointer = e.pointerId;
    lastY = e.clientY;
    el.setPointerCapture(e.pointerId);
    e.preventDefault();
  });
  el.addEventListener('pointermove', (e) => {
    if (e.pointerId !== pointer) return;
    const span = track.clientHeight || 100;
    nudge(((lastY - e.clientY) / span) * (opts.bipolar ? 2 : 1));
    lastY = e.clientY;
  });
  const end = (e: PointerEvent) => {
    if (e.pointerId !== pointer) return;
    pointer = undefined;
    release();
  };
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);
  el.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      nudge(wheelDirection(e) * 0.05);
      if (opts.bipolar && pointer === undefined) springTimer = window.setTimeout(release, 250);
    },
    { passive: false },
  );
  // Arrow keys; a bipolar wheel springs back once the key is let go
  let keyed = false;
  el.addEventListener('keydown', (e) => {
    const d = e.key === 'ArrowUp' || e.key === 'ArrowRight' ? 0.05 : e.key === 'ArrowDown' || e.key === 'ArrowLeft' ? -0.05 : 0;
    if (!d) return;
    e.preventDefault();
    keyed = true;
    nudge(d);
  });
  const endKey = () => {
    if (keyed) release();
    keyed = false;
  };
  el.addEventListener('keyup', endKey);
  el.addEventListener('blur', endKey);

  render();
  return {
    kind: 'wheel',
    id: opts.id,
    label: opts.label,
    section: 'Wheels',
    bipolar: opts.bipolar,
    el,
    set: (v) => set(v, false),
    value: () => value,
    nudge,
    release,
    subscribe,
  };
}

export function createWheels(
  onBend: (v: number) => void,
  onMod: (v: number) => void,
  onTouch?: (label: string, text: string) => void,
): WheelsHandle {
  const el = document.createElement('div');
  el.className = 'wheels';
  const pitch = wheel({ id: 'pitch', label: 'Pitch', bipolar: true }, onBend, onTouch);
  const mod = wheel({ id: 'mod', label: 'Mod', bipolar: false }, onMod, onTouch);
  el.append(pitch.el, mod.el);
  return { el, pitch, mod, setBend: pitch.set, setMod: mod.set };
}
