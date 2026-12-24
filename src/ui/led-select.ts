import { createEmitter, type SelectControl } from './control';

export interface LedSelectHandle<T extends string | number> extends SelectControl {
  set(v: T): void;
  get(): T;
}

export interface LedSelectOptions<T extends string | number> {
  label?: string;
  id?: string;
  section?: string;
  /** Accessible name when the visible label alone is ambiguous. */
  aria?: string;
  options: readonly (readonly [T, string])[];
  /** Number of columns for the option list (default 1). */
  columns?: number;
}

export function createLedSelect<T extends string | number>(
  opts: LedSelectOptions<T>,
  initial: T,
  onChange: (v: T) => void,
): LedSelectHandle<T> {
  const el = document.createElement('div');
  el.className = 'led-select';
  el.setAttribute('role', 'radiogroup');
  const name = opts.aria ?? opts.label;
  if (name) el.setAttribute('aria-label', name);
  if (opts.label) {
    const h = document.createElement('span');
    h.className = 'led-select-label';
    h.textContent = opts.label;
    el.appendChild(h);
  }
  const list = document.createElement('div');
  list.className = 'led-select-list';
  list.style.gridTemplateColumns = `repeat(${opts.columns ?? 1}, auto)`;
  el.appendChild(list);
  const { emit, subscribe } = createEmitter();
  let value = initial;
  const index = () => opts.options.findIndex(([v]) => v === value);
  const set = (v: T) => {
    if (v === value) return;
    value = v;
    render();
    emit();
  };
  const pick = (i: number) => {
    const option = opts.options[i];
    if (!option || option[0] === value) return;
    set(option[0]);
    onChange(option[0]);
  };
  const items = opts.options.map(([, text], i) => {
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'led-item';
    item.setAttribute('role', 'radio');
    const led = document.createElement('i');
    led.className = 'led';
    const span = document.createElement('span');
    span.textContent = text;
    item.append(led, span);
    item.addEventListener('click', () => pick(i));
    list.appendChild(item);
    return item;
  });
  const render = () => {
    const current = index();
    items.forEach((item, i) => {
      item.classList.toggle('on', i === current);
      item.setAttribute('aria-checked', String(i === current));
      // One tab stop per group; arrows move inside it
      item.tabIndex = i === Math.max(0, current) ? 0 : -1;
    });
  };
  el.addEventListener('keydown', (e) => {
    const n = items.length;
    let i: number;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') i = (index() + 1) % n;
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') i = (index() - 1 + n) % n;
    else if (e.key === 'Home') i = 0;
    else if (e.key === 'End') i = n - 1;
    else return;
    e.preventDefault();
    pick(i);
    items[i].focus();
  });
  render();
  return {
    kind: 'select',
    id: opts.id ?? opts.label ?? '',
    label: opts.label ?? '',
    section: opts.section ?? '',
    options: opts.options.map(([v, label]) => ({ value: v, label })),
    el,
    set,
    get: () => value,
    index,
    pick,
    subscribe,
  };
}
