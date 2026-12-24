import type { Control } from '../ui/control';
import type { SynthUi } from '../ui/synth-ui';
import type { HitTarget } from './hardware';
import { PRESETS } from './viewpoints';

const TOOLTIP_DELAY_MS = 120;
/** Distance from the screen edge, and between a part and its tooltip. */
const GAP = 12;

export interface OverlayActions {
  onPreset(i: number): void;
  on2d(): void;
}

function make<K extends keyof HTMLElementTagNameMap>(tag: K, className = '', text = '') {
  const el = document.createElement(tag);
  if (className) el.className = className;
  el.textContent = text;
  return el;
}

function button(text: string, onClick: () => void) {
  const b = make('button', 'stage-btn', text);
  b.type = 'button';
  b.addEventListener('click', onClick);
  return b;
}

/** The visible label, or the longer spoken name where the label alone is ambiguous (Osc2 Shape). */
function nameOf(c: Control) {
  const aria = c.el.getAttribute('aria-label') ?? c.label;
  return aria.startsWith(`${c.section} `) ? c.label : aria;
}

function describe(ui: SynthUi, t: HitTarget): { name: string; value: string } | null {
  if (t.kind === 'key') return null; // would sit in the way of playing
  const c = ui.controls.get(t.id);
  if (!c) return null;
  const name = nameOf(c);
  switch (c.kind) {
    case 'knob':
      return { name, value: c.text() };
    case 'wheel':
      return { name, value: c.el.getAttribute('aria-valuetext') ?? '' };
    case 'button':
      return { name, value: c.momentary ? '' : c.isOn() ? 'ON' : 'OFF' };
    case 'select':
      return { name, value: t.kind === 'option' ? c.options[t.index].label : '' };
  }
}

const HELP: readonly (readonly [string, string])[] = [
  ['つまみ', '上下にドラッグ、またはホイール。Shiftで微調整、ダブルクリックで初期値'],
  ['鍵盤', '押すと発音。手前ほど強く、滑らせるとグリッサンド'],
  ['PCキー', "A〜' が鍵盤、Z / X でオクターブ"],
  ['視点', '余白をドラッグで回転、右ドラッグか2本指で移動、ホイールかピンチで拡大'],
  [`1〜${PRESETS.length}`, '視点の切り替え。4〜6は繰り返し押すと半分ずつ拡大'],
  ['電源', 'もう一度押すと切れて、最初の画面に戻る。設定と録音は残る'],
  ['全体に戻る', '余白をダブルクリック'],
  ['Tab', '部品を順に選ぶ。矢印キーで値を変更'],
];

/** HTML on top of the 3D view: bottom bar, tooltip and help. */
export class Overlay {
  readonly el = make('div', 'stage-ui');
  private readonly bar = make('div', 'stage-bar');
  private readonly slot = make('div', 'stage-slot');
  private readonly tip = make('div', 'stage-tip');
  private readonly tipName = make('span');
  private readonly tipValue = make('b');
  private readonly presetButtons: HTMLButtonElement[];
  private tipSince = 0;
  private tipSize = { w: 0, h: 0 };
  private tipTimer: number | undefined;

  constructor(
    private readonly ui: SynthUi,
    actions: OverlayActions,
    private readonly wake: () => void,
  ) {
    const views = make('div', 'stage-views');
    views.setAttribute('role', 'group');
    views.setAttribute('aria-label', '視点');
    this.presetButtons = PRESETS.map(({ name }, i) => {
      const b = button('', () => actions.onPreset(i));
      b.append(make('span', 'stage-key', String(i + 1)), name);
      b.setAttribute('aria-label', `視点 ${name}`);
      b.setAttribute('aria-keyshortcuts', String(i + 1));
      views.append(b);
      return b;
    });

    const help = make('div', 'stage-help');
    help.hidden = true;
    const list = make('dl');
    for (const [k, v] of HELP) list.append(make('dt', '', k), make('dd', '', v));
    help.append(list);

    // Everything that opens above the bar; on narrow screens that includes the bar's own groups
    const openers = new Map<string, HTMLButtonElement>();
    const toggle = (id: string) => {
      const open = this.el.dataset.open === id ? '' : id;
      this.el.dataset.open = open;
      help.hidden = open !== 'help';
      for (const [key, b] of openers) b.setAttribute('aria-expanded', String(open === key));
    };
    const opener = (id: string, text: string) => {
      const b = button(text, () => toggle(id));
      b.setAttribute('aria-expanded', 'false');
      openers.set(id, b);
      return b;
    };
    const tabs = make('div', 'stage-tabs');
    tabs.append(opener('midi', 'MIDI'), opener('scale', 'Scale'), opener('views', '視点'));
    const helpButton = opener('help', '?');
    helpButton.setAttribute('aria-label', '操作ヘルプ');
    this.el.addEventListener('keydown', (e) => {
      const open = this.el.dataset.open;
      if (e.key !== 'Escape' || !open) return;
      toggle(open);
      openers.get(open)!.focus();
    });

    const to2d = button('2D', actions.on2d);
    to2d.setAttribute('aria-label', '2D表示に切り替え');
    to2d.setAttribute('data-to-2d', '');
    this.bar.append(this.slot, views, tabs, to2d, helpButton);
    this.tip.hidden = true;
    this.tip.setAttribute('aria-hidden', 'true'); // the focused 2D element already says this
    this.tip.append(this.tipName, this.tipValue);
    this.el.append(this.tip, help, this.bar);
  }

  /** The existing MIDI / scale strips live here while the 3D view is shown. */
  adopt(toolbar: HTMLElement) {
    this.slot.append(toolbar);
  }

  /** Bar and help; hidden while the synth is off or being switched on. */
  setShown(on: boolean) {
    this.el.classList.toggle('dark', !on);
    this.el.inert = !on;
    if (!on && this.el.dataset.open) this.el.querySelector<HTMLElement>('[aria-expanded=true]')?.click();
  }

  /** px covered at the bottom of the screen. */
  get inset() {
    return this.bar.offsetHeight + GAP;
  }

  onResize(fn: () => void) {
    const observer = new ResizeObserver(fn);
    observer.observe(this.bar);
    return () => observer.disconnect();
  }

  setPreset(current: number | null) {
    this.presetButtons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === current)));
  }

  /**
   * Show name and value of a part. `at` is the top of the part in client px; null pins the tooltip
   * to the top of the screen (touch: the finger covers the part).
   */
  setTooltip(target: HitTarget | null, at: { x: number; y: number } | null, now: number, immediate: boolean) {
    const info = target && describe(this.ui, target);
    if (!info) {
      this.tipSince = 0;
      clearTimeout(this.tipTimer);
      this.tip.hidden = true;
      return;
    }
    if (!this.tipSince) {
      this.tipSince = now;
      this.tipTimer = window.setTimeout(this.wake, TOOLTIP_DELAY_MS + 5);
    }
    if (this.tip.hidden && !immediate && now - this.tipSince < TOOLTIP_DELAY_MS) return;
    if (this.tip.hidden || this.tipName.textContent !== info.name || this.tipValue.textContent !== info.value) {
      this.tip.hidden = false;
      this.tipName.textContent = info.name;
      this.tipValue.textContent = info.value;
      this.tipSize = { w: this.tip.offsetWidth, h: this.tip.offsetHeight };
    }
    const { w, h } = this.tipSize;
    const x = Math.min(innerWidth - w - 8, Math.max(8, (at?.x ?? innerWidth / 2) - w / 2));
    const y = at ? Math.max(8, at.y - GAP - h) : GAP;
    this.tip.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
  }
}
