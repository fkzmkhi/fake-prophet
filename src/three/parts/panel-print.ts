import type * as THREE from 'three';
import { BRAND } from '../../brand';
import { DEMOS } from '../../seq/demos';
import { PART, type PrintText } from '../layout';
import { canvasTexture, createCanvas, rad } from './common';
import type { Unit } from './units';

export const SANS = 'Inter, "Helvetica Neue", Arial, sans-serif';

const INK: Record<PrintText['color'], string> = { cream: '#e8e2d0', creamDim: '#b3ac9c', ink: '#2a2826', inkDim: '#5f594f' };
/** `logoW`: the product name shrinks to this width (cm), which keeps it clear of the display / the text to its right. */
const STYLE = {
  synth: { ground: '#302f2d', marks: INK.cream, rule: '#77726a', knobShade: 0.5, logoW: 14.7 },
  /** Printed straight onto the light case: the texture stays transparent. */
  seq: { ground: null, marks: INK.ink, rule: '#8f8779', knobShade: 0.35, logoW: 30 },
} as const;
/** Knobs with their zero in the middle get a dot above the centre tick. */
const BIPOLAR = new Set(['pmFEnvAmt', 'osc2Fine', 'lpfEnvAmt', 'hpfEnvAmt']);
/** Offset from the vertical centre of capitals to the baseline, in em. */
export const CAP_HALF = 0.3635;

/** Pads carry the names of the patterns they hold. */
const textOf = (t: PrintText) => (t.slot === undefined || t.slot === 0 ? t.text : (DEMOS[t.slot - 1]?.name ?? ''));

/** Printed width of a label in cm. */
export function labelWidth({ device }: Unit, text: string) {
  const p = device.prints.find((t) => t.text === text && t.weight === 600);
  if (!p) return 0;
  const { ctx } = createCanvas(1, 1);
  ctx.font = `${p.weight} 100px ${SANS}`;
  return (ctx.measureText(text).width / 100 + p.track * (text.length - 1)) * p.size;
}

/** Everything printed on the control panel of a unit, one texture for the whole surface. */
export function createPanelTexture({ device }: Unit, maxAnisotropy: number): THREE.CanvasTexture {
  const { panel, controls, sections, prints, printLines } = device;
  const style = STYLE[device.id];
  // Close-ups on a phone need this much. Not more: older iPhones refuse a canvas above 16.7 million pixels.
  const width = 6144;
  const s = width / panel.w; // px per cm
  const { canvas, ctx } = createCanvas(width, panel.h * s);
  const { height } = canvas;
  const px = (x: number) => (x + panel.w / 2) * s;
  const py = (y: number) => (panel.h / 2 - y) * s;
  const line = (x1: number, y1: number, x2: number, y2: number, w: number, color: string) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = w * s;
    ctx.beginPath();
    ctx.moveTo(px(x1), py(y1));
    ctx.lineTo(px(x2), py(y2));
    ctx.stroke();
  };
  const setFont = (t: PrintText, size = t.size) => {
    ctx.font = `${t.weight} ${size * s}px ${SANS}`;
    ctx.letterSpacing = `${t.track * size * s}px`;
  };

  if (style.ground) {
    ctx.fillStyle = style.ground;
    ctx.fillRect(0, 0, width, height);
    const speck = width / 2048;
    for (let i = 0; i < 60000; i++) {
      ctx.fillStyle = Math.random() < 0.5 ? 'rgba(255,255,255,.018)' : 'rgba(0,0,0,.05)';
      ctx.fillRect(Math.random() * width, Math.random() * height, speck, speck);
    }
  }

  // Section rules run from the end of the title to the section's right edge
  for (const sec of sections) {
    const title = sec.title && prints.find((p) => p.weight === 700 && p.text === sec.title);
    if (!title) continue;
    setFont(title);
    const end = title.x + ctx.measureText(title.text).width / s;
    line(end + 0.25, title.y, sec.x + sec.w / 2 - 0.25, title.y, 0.045, style.rule);
  }
  for (const [x1, y1, x2, y2] of printLines) line(x1, y1, x2, y2, 0.04, style.rule);

  for (const [id, k] of Object.entries(controls)) {
    if (k.kind !== 'knob') continue;
    const { r } = PART.knob[k.size];
    const { tickIn, tickOut } = PART.knob;
    for (let i = 0; i < k.ticks; i++) {
      const a = rad(-135 + (270 * i) / (k.ticks - 1));
      const major = i === 0 || i === k.ticks - 1 || i * 2 === k.ticks - 1;
      const sin = Math.sin(a);
      const cos = Math.cos(a);
      line(
        k.x + sin * (r + tickIn), k.y + cos * (r + tickIn),
        k.x + sin * (r + tickOut), k.y + cos * (r + tickOut),
        major ? 0.07 : 0.045, style.marks,
      );
    }
    if (BIPOLAR.has(id)) {
      ctx.fillStyle = style.marks;
      ctx.beginPath();
      ctx.arc(px(k.x), py(k.y + r + 0.42), 0.05 * s, 0, Math.PI * 2);
      ctx.fill();
    }
    // Contact shadow around the foot
    const shade = ctx.createRadialGradient(px(k.x), py(k.y), r * 0.9 * s, px(k.x), py(k.y), (r + 0.13) * s);
    shade.addColorStop(0, `rgba(0,0,0,${style.knobShade})`);
    shade.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = shade;
    ctx.beginPath();
    ctx.arc(px(k.x), py(k.y), (r + 0.13) * s, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.textBaseline = 'alphabetic';
  for (const t of prints) {
    const text = textOf(t);
    let { size } = t;
    const measure = () => {
      setFont(t, size);
      return ctx.measureText(text).width / s - t.track * size;
    };
    let w = measure();
    const room = t.slot !== undefined ? PART.pad.nameW : t.text.startsWith(BRAND) ? style.logoW : Infinity;
    if (w > room) {
      size *= room / w;
      w = measure();
    }
    ctx.fillStyle = INK[t.color];
    ctx.fillText(text, px(t.x - (t.align === 'center' ? w / 2 : 0)), py(t.y) + CAP_HALF * size * s);
  }
  const texture = canvasTexture(canvas, maxAnisotropy);
  // Painted once: give the memory back as soon as the GPU has its copy
  texture.onUpdate = () => {
    canvas.width = canvas.height = 0;
  };
  return texture;
}
