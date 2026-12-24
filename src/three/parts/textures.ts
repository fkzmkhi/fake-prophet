import * as THREE from 'three';
import { KEY_NAME, WHEELS } from '../layout';
import { canvasTexture, createCanvas } from './common';
import { CAP_HALF, SANS } from './panel-print';

export const MONO = '"IBM Plex Mono", Menlo, monospace';

const CREAM = '#e8e2d0';

/** Walnut, 42 x 14 cm per repeat; uv is in cm. */
export function createWoodTexture(maxAnisotropy: number) {
  const { canvas, ctx } = createCanvas(2048, 512);
  ctx.fillStyle = '#5f3d29';
  ctx.fillRect(0, 0, 2048, 512);
  for (let i = 0; i < 240; i++) {
    const y = Math.random() * 512;
    const amp = 3 + Math.random() * 9;
    const freq = 1 + Math.random() * 1.4;
    const phase = Math.random() * 6;
    ctx.strokeStyle =
      Math.random() < 0.6 ? `rgba(38,20,10,${0.06 + Math.random() * 0.2})` : `rgba(178,120,78,${0.05 + Math.random() * 0.12})`;
    ctx.lineWidth = 0.6 + Math.random() * 3;
    ctx.beginPath();
    for (let x = 0; x <= 2048; x += 32) {
      ctx.lineTo(x, y + Math.sin((x / 2048) * Math.PI * freq + phase) * amp + Math.sin(x / 140 + phase) * 1.2);
    }
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(25,12,5,.28)';
  for (let i = 0; i < 5000; i++) ctx.fillRect(Math.random() * 2048, Math.random() * 512, 6 + Math.random() * 22, 1);
  const t = canvasTexture(canvas, maxAnisotropy);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(1 / 42, 1 / 14);
  return t;
}

/** Soft round spot for the light LEDs spill. */
export function createGlowTexture() {
  const { canvas, ctx } = createCanvas(128, 128);
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,.8)');
  g.addColorStop(0.3, 'rgba(255,255,255,.26)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return canvasTexture(canvas, 1);
}

/** Dark blurred rectangle that grounds the synth on the desk. */
export function createContactTexture() {
  const { canvas, ctx } = createCanvas(256, 256);
  ctx.filter = 'blur(12px)';
  ctx.fillStyle = 'rgba(20,14,8,.85)';
  ctx.fillRect(36, 36, 184, 184);
  return canvasTexture(canvas, 1);
}

/** Row of equally sized labels. */
function createLabelStrip(labels: readonly string[], cell: { w: number; h: number }, font: string, color: string, maxAnisotropy: number) {
  const { canvas, ctx } = createCanvas(cell.w * labels.length, cell.h);
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  labels.forEach((t, i) => {
    const m = ctx.measureText('H');
    ctx.fillText(t, (i + 0.5) * cell.w, cell.h / 2 + m.actualBoundingBoxAscent / 2);
  });
  return canvasTexture(canvas, maxAnisotropy);
}

/** cm size of one label cell and its texture resolution. */
export const LABEL = { w: 3.2, h: 1, px: 144 } as const;
const labelFont = (size: number) => `600 ${size * LABEL.px}px ${SANS}`;
const labelCell = { w: LABEL.w * LABEL.px, h: LABEL.h * LABEL.px };

export const createWheelLabels = (maxAnisotropy: number) =>
  createLabelStrip([WHEELS.wheelPitch.label, WHEELS.wheelMod.label], labelCell, labelFont(WHEELS.labelSize), CREAM, maxAnisotropy);

export const createKeyNames = (names: readonly string[], maxAnisotropy: number) =>
  createLabelStrip(names, labelCell, labelFont(KEY_NAME.size), KEY_NAME.color, maxAnisotropy);

/** Back panel lettering on one strip (cm); x grows to the left when seen from behind. */
export function createRearTexture(labels: readonly (readonly [string, number])[], strip: { x: number; w: number; h: number }, maxAnisotropy: number) {
  const s = 40;
  const { canvas, ctx } = createCanvas(strip.w * s, strip.h * s);
  ctx.font = `600 ${0.42 * s}px ${SANS}`;
  ctx.fillStyle = CREAM;
  ctx.textAlign = 'center';
  for (const [text, x] of labels) ctx.fillText(text, (strip.x + strip.w / 2 - x) * s, (strip.h / 2 + CAP_HALF * 0.42) * s);
  return canvasTexture(canvas, maxAnisotropy);
}
