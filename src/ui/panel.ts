import type { SynthEngine } from '../audio/engine';
import { NUMERIC_META, type BoolKey, type NumericKey, type ParamKey, type PatchParams } from '../audio/params';
import type { Control } from './control';
import type { DisplayHandle } from './display';
import { createKnob } from './knob';
import { createLedButton } from './led-button';
import { createLedSelect } from './led-select';

/** `id` defaults to the param key; give one to show the same param in a second place. */
export type ControlSpec =
  | { kind: 'knob'; key: NumericKey; id?: string; label: string; aria?: string; bipolar?: boolean; size?: 'sm' | 'md' | 'lg' }
  | { kind: 'btn'; key: BoolKey; label: string; color?: 'blue' | 'red' | 'amber' }
  | {
      kind: 'sel';
      key: ParamKey;
      id?: string;
      label?: string;
      options: readonly (readonly [string | number, string])[];
      columns?: number;
    }
  | { kind: 'custom'; control: Control }
  | { kind: 'group'; label: string; items: ControlSpec[] };

export interface SectionSpec {
  title: string;
  rows: ControlSpec[][];
  /** Extra CSS class for layout tweaks. */
  className?: string;
}

/** Builds panel sections from declarative specs and keeps controls in sync with engine params. */
export class Panel {
  readonly el: HTMLElement;
  /** Every control on the panel by id, in layout order. */
  readonly controls = new Map<string, Control>();
  private readonly setters: { key: ParamKey; set: (v: PatchParams[ParamKey]) => void }[] = [];

  constructor(
    private readonly engine: SynthEngine,
    private readonly display: DisplayHandle,
  ) {
    this.el = document.createElement('div');
    this.el.className = 'panel';
    engine.onChange((key, value) => {
      for (const s of this.setters) if (s.key === key) s.set(value);
    });
  }

  addSection(spec: SectionSpec): HTMLElement {
    const sec = document.createElement('section');
    sec.className = `sec ${spec.className ?? ''}`;
    const h = document.createElement('h2');
    h.textContent = spec.title;
    sec.appendChild(h);
    const rows = document.createElement('div');
    rows.className = 'sec-rows';
    for (const row of spec.rows) {
      const r = document.createElement('div');
      r.className = 'sec-row';
      for (const c of row) r.appendChild(this.build(c, spec.title));
      rows.appendChild(r);
    }
    sec.appendChild(rows);
    this.el.appendChild(sec);
    return sec;
  }

  private build(c: ControlSpec, section: string): HTMLElement {
    const p = this.engine.params;
    switch (c.kind) {
      case 'knob': {
        const meta = NUMERIC_META[c.key];
        const id = c.id ?? c.key;
        const k = createKnob(
          { id, section, label: c.label, aria: c.aria ?? `${section} ${c.label}`, ...meta, bipolar: c.bipolar ?? meta.min < 0, size: c.size },
          p[c.key],
          (v) => this.engine.setParam(c.key, v),
          (n, v) => this.display.show(n, v),
        );
        this.setters.push({ key: c.key, set: (v) => k.set(v as number) });
        this.controls.set(id, k);
        return k.el;
      }
      case 'btn': {
        const b = createLedButton({ id: c.key, section, label: c.label, aria: `${section} ${c.label}`, color: c.color }, p[c.key], (on) => {
          this.engine.setParam(c.key, on);
          this.display.show(c.label, on ? 'ON' : 'OFF');
        });
        this.setters.push({ key: c.key, set: (v) => b.set(v as boolean) });
        this.controls.set(c.key, b);
        return b.el;
      }
      case 'sel': {
        const id = c.id ?? c.key;
        const s = createLedSelect<string | number>(
          { id, section, label: c.label, aria: `${section} ${c.label ?? ''}`.trim(), options: c.options, columns: c.columns },
          p[c.key] as string | number,
          (v) => {
            this.engine.setParam(c.key, v as PatchParams[typeof c.key]);
            const name = c.options.find(([val]) => val === v)?.[1] ?? String(v);
            this.display.show(c.label ?? '', name);
          },
        );
        this.setters.push({ key: c.key, set: (v) => s.set(v as string | number) });
        this.controls.set(id, s);
        return s.el;
      }
      case 'group': {
        const g = document.createElement('div');
        g.className = 'ctl-group';
        const l = document.createElement('span');
        l.className = 'ctl-group-label';
        l.textContent = c.label;
        const items = document.createElement('div');
        items.className = 'ctl-group-items';
        for (const item of c.items) items.appendChild(this.build(item, section));
        g.append(l, items);
        return g;
      }
      case 'custom':
        this.controls.set(c.control.id, c.control);
        return c.control.el;
    }
  }
}
