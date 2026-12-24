import { createEmitter, type ButtonControl } from './control';

export interface LedButtonHandle extends ButtonControl {
  el: HTMLButtonElement;
  set(on: boolean): void;
  get(): boolean;
}

export interface LedButtonOptions {
  label: string;
  id?: string;
  section?: string;
  /** Accessible name when the visible label alone is ambiguous. */
  aria?: string;
  color?: 'blue' | 'red' | 'amber';
  /** Momentary: fires onPress, never stays lit. */
  momentary?: boolean;
}

export function createLedButton(
  opts: LedButtonOptions,
  initial: boolean,
  onChange: (on: boolean) => void,
): LedButtonHandle {
  const { color = 'blue', momentary = false } = opts;
  const el = document.createElement('button');
  el.type = 'button';
  el.className = `led-btn led-${color}`;
  if (opts.aria) el.setAttribute('aria-label', opts.aria);
  const led = document.createElement('i');
  led.className = 'led';
  const text = document.createElement('span');
  text.textContent = opts.label;
  el.append(led, text);
  const { emit, subscribe } = createEmitter();
  let on = initial;
  let flashTimer: number | undefined;
  const render = () => {
    el.classList.toggle('on', on);
    if (!momentary) el.setAttribute('aria-pressed', String(on));
  };
  const set = (v: boolean) => {
    if (v === on) return;
    on = v;
    render();
    emit();
  };
  const press = () => {
    if (momentary) {
      set(true);
      clearTimeout(flashTimer);
      flashTimer = window.setTimeout(() => set(false), 90);
      onChange(true);
      return;
    }
    set(!on);
    onChange(on);
  };
  el.addEventListener('click', press);
  render();
  return {
    kind: 'button',
    id: opts.id ?? opts.label,
    label: opts.label,
    section: opts.section ?? '',
    color,
    momentary,
    el,
    set,
    get: () => on,
    isOn: () => on,
    press,
    subscribe,
  };
}
