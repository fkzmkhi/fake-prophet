import { BRAND } from '../brand';

/** A second press this soon belongs to a double click. */
const DOUBLE_CLICK_MS = 500;
const LEAVE_MS = 400;

export interface GateHandlers {
  /** The button went down (it does not wait for the release). */
  onPress(): void;
  /** Mouse position over the start screen, null once it left. */
  onPoint(at: { x: number; y: number } | null): void;
  /** Keyboard focus came or went. */
  onAttend(on: boolean): void;
}

/**
 * Start screen: the whole page is one power button. It draws a flat picture of the button unless the
 * 3D view stands behind it (style.css, `.in-3d .gate-face`) and swallows every other input.
 */
export function createGate(h: GateHandlers) {
  const el = document.createElement('button');
  el.type = 'button';
  el.className = 'gate';
  el.setAttribute('aria-label', `${BRAND} POWER 電源を入れる`);
  el.innerHTML = `
    <span class="gate-face" aria-hidden="true">
      <span class="gate-ring">
        <svg viewBox="-118 -118 236 236"><path id="gate-arc" d="M-90 0A90 90 0 0 1 90 0" fill="none"/>
          <text text-anchor="middle"><textPath href="#gate-arc" startOffset="50%">${BRAND}</textPath></text></svg>
        <span class="gate-gap"></span><span class="gate-cap"><span class="gate-lamp"></span></span>
      </span>
      <span class="gate-label">POWER</span>
    </span>`;

  let open = true;
  let shownAt = -Infinity;
  let timer: number | undefined;
  const press = () => {
    if (!open || el.classList.contains('pressed') || performance.now() - shownAt < DOUBLE_CLICK_MS) return;
    el.classList.add('pressed');
    h.onPress();
  };
  el.addEventListener('pointerdown', (e) => e.button === 0 && press());
  el.addEventListener('click', press); // screen readers click without a pointer
  el.addEventListener('pointermove', (e) => open && e.pointerType === 'mouse' && h.onPoint({ x: e.clientX, y: e.clientY }));
  el.addEventListener('pointerleave', () => h.onPoint(null));
  el.addEventListener('focus', () => h.onAttend(open && el.matches(':focus-visible')));
  el.addEventListener('blur', () => h.onAttend(false));

  // Registered first and in the capture phase: no key reaches the synth while it is off
  window.addEventListener(
    'keydown',
    (e) => {
      if (!open) return;
      e.stopImmediatePropagation();
      if (e.metaKey || e.ctrlKey || e.altKey || (e.key !== 'Enter' && e.key !== ' ')) return;
      e.preventDefault();
      if (!e.repeat) press();
    },
    true,
  );

  return {
    el,
    /** Starting did not work: let the person try again. */
    release: () => el.classList.remove('pressed'),
    show() {
      clearTimeout(timer);
      open = true;
      shownAt = performance.now();
      el.hidden = false;
      el.classList.remove('pressed', 'leaving');
      el.focus({ preventScroll: true });
    },
    /** Keys go to the synth at once; the pointer follows when a double click can no longer hit a part. */
    leave() {
      open = false;
      el.classList.add('leaving');
      timer = window.setTimeout(() => (el.hidden = true), LEAVE_MS);
    },
  };
}
