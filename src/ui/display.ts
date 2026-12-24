import { BRAND } from '../brand';
import { createEmitter } from './control';

export interface DisplayHandle {
  el: HTMLElement;
  /** Show a parameter name + value briefly, then fall back to the idle text. */
  show(name: string, value: string): void;
  setIdle(text: string): void;
  /** What is on screen now (name is empty while idle). */
  get(): { name: string; value: string };
  subscribe(fn: () => void): () => void;
}

export function createDisplay(idle = BRAND): DisplayHandle {
  const el = document.createElement('div');
  el.className = 'display';
  const name = document.createElement('span');
  name.className = 'display-name';
  const value = document.createElement('span');
  value.className = 'display-value';
  el.append(name, value);
  const { emit, subscribe } = createEmitter();
  let idleText = idle;
  let timer: number | undefined;
  let current = { name: '', value: '' };
  const write = (n: string, v: string) => {
    if (n === current.name && v === current.value) return;
    current = { name: n, value: v };
    name.textContent = n;
    value.textContent = v;
    emit();
  };
  const showIdle = () => {
    timer = undefined;
    write('', idleText);
  };
  showIdle();
  return {
    el,
    show(n, v) {
      write(n, v);
      clearTimeout(timer);
      timer = window.setTimeout(showIdle, 1800);
    },
    setIdle(text) {
      idleText = text;
      if (timer === undefined) showIdle();
    },
    get: () => current,
    subscribe,
  };
}
