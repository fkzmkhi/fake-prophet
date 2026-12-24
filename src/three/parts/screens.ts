import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type { SeqCell } from '../../ui/seq-grid';
import { ACTIVE, DIRTY, canvasTexture, createCanvas, shadowed, type Part, type PartContext } from './common';
import { MONO } from './textures';
import { WINDOWS } from './units';

/** px per cm. The step display is large and repainted with every step. */
const RESOLUTION = { display: 128, steps: 64 };
const BACKDROP = '#0d0a07';
const BRIGHTNESS = 1.35;
const FRAME_H = 0.12;

/** Power-on: dark until `start`, then up within `ramp`. Switching off takes `ramp`. */
const POWER = { start: 0.25, ramp: 0.15 };

const windowOf = (id: 'display' | 'steps') => WINDOWS.find((w) => w.id === id)!;

interface Screen {
  redraw(): void;
  setBrightness(v: number): void;
}

function createScreen(group: THREE.Group, id: 'display' | 'steps', maxAnisotropy: number, draw: (ctx: CanvasRenderingContext2D) => void): Screen {
  const { x, y, w, h, unit } = windowOf(id);
  const S = RESOLUTION[id];
  const { canvas, ctx } = createCanvas(w * S, h * S);
  const texture = canvasTexture(canvas, maxAnisotropy);
  const frame = shadowed(
    new THREE.Mesh(
      new RoundedBoxGeometry(w + 0.3, h + 0.3, FRAME_H + 0.1, 3, 0.07),
      new THREE.MeshPhysicalMaterial({ color: '#0c0c0c', roughness: 0.35 }),
    ),
  );
  frame.position.set(x, y, (FRAME_H - 0.1) / 2);
  const material = new THREE.MeshPhysicalMaterial({
    color: '#000000',
    emissive: '#ffffff',
    emissiveMap: texture,
    emissiveIntensity: BRIGHTNESS,
    roughness: 0.12,
    clearcoat: 1,
    clearcoatRoughness: 0.06,
    envMapIntensity: 0.6, // readable at low angles
  });
  const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), material);
  face.position.set(x, y, FRAME_H + 0.006);
  face.receiveShadow = true;
  const holder = new THREE.Group();
  holder.matrixAutoUpdate = false;
  holder.matrix.copy(unit.matrix);
  holder.add(frame, face);
  group.add(holder);
  return {
    redraw() {
      ctx.fillStyle = BACKDROP;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.scale(S, S); // draw in cm
      draw(ctx);
      ctx.restore();
      texture.needsUpdate = true;
    },
    setBrightness: (v) => (material.emissiveIntensity = BRIGHTNESS * v),
  };
}

const PAD = 0.8;

function drawDisplay(c: CanvasRenderingContext2D, name: string, value: string) {
  const { w, h } = windowOf('display');
  c.textBaseline = 'alphabetic';
  c.textAlign = 'left';
  c.fillStyle = '#b9782c';
  c.font = `500 0.62px ${MONO}`;
  const label = name.toUpperCase();
  c.fillText(label, PAD, h / 2 + 0.22);
  const left = label ? PAD + c.measureText(label).width + 0.6 : PAD;
  const room = w - PAD - left;

  // Long texts shrink down to 0.8 cm, then get cut
  const setSize = (size: number) => (c.font = `600 ${size}px ${MONO}`);
  setSize(1.35);
  const size = Math.max(0.8, Math.min(1.35, (1.35 * room) / Math.max(c.measureText(value).width, 0.01)));
  setSize(size);
  let text = value;
  while (text.length > 1 && c.measureText(text).width > room) text = `${text.slice(0, -2).trimEnd()}…`;
  c.textAlign = 'right';
  c.fillStyle = '#ffb347';
  c.fillText(text, w - PAD, h / 2 + size * 0.35);
}

function drawSteps(c: CanvasRenderingContext2D, cells: readonly SeqCell[]) {
  const { w, h, cols = 16, rows = 4, padX = 0, padY = 0 } = windowOf('steps');
  const cw = (w - 2 * padX) / cols;
  const ch = (h - 2 * padY) / rows;
  c.textBaseline = 'alphabetic';
  cells.slice(0, cols * rows).forEach((cell, i) => {
    const x = padX + (i % cols) * cw;
    const y = padY + Math.floor(i / cols) * ch;
    c.fillStyle = cell.play ? '#1d3f86' : cell.kind === 'empty' ? '#150f09' : '#2a1c0c';
    c.beginPath();
    c.roundRect(x + 0.06, y + 0.06, cw - 0.12, ch - 0.12, 0.1);
    c.fill();
    if (i % 4 === 0) {
      c.fillStyle = '#5a4526';
      c.fillRect(x + 0.06, y + 0.16, 0.06, ch - 0.32);
    }
    c.textAlign = 'left';
    c.fillStyle = cell.play ? '#9dbfff' : '#8a6a3a';
    c.font = `500 0.48px ${MONO}`;
    c.fillText(String(i + 1), x + 0.22, y + 0.5);
    if (cell.text) {
      c.textAlign = 'center';
      c.fillStyle = cell.play ? '#e4eeff' : cell.kind === 'rest' ? '#b9782c' : cell.kind === 'tie' ? '#6fa2ff' : '#ffb347';
      c.font = `600 0.72px ${MONO}`;
      c.fillText(cell.text, x + cw / 2, y + ch - 0.24, cw - 0.2);
    }
    if (cell.next) {
      c.strokeStyle = '#ff5a4a';
      c.lineWidth = 0.06;
      c.beginPath();
      c.roundRect(x + 0.09, y + 0.09, cw - 0.18, ch - 0.18, 0.08);
      c.stroke();
    }
  });
}

export interface Screens extends Part {
  setPowered(on: boolean, animate: boolean): void;
}

/** Parameter display of the synth and step grid of the sequencer (synth space). Textures are redrawn only when their content changed. */
export function createScreens(ctx: PartContext): Screens {
  const { display, seqView } = ctx.ui;
  const group = new THREE.Group();
  const main = createScreen(group, 'display', ctx.maxAnisotropy, (c) => {
    const { name, value } = display.get();
    drawDisplay(c, name, value);
  });
  const steps = createScreen(group, 'steps', ctx.maxAnisotropy, (c) => drawSteps(c, seqView.cells()));

  let mainStale = true;
  let stepsStale = true;
  let shownCells = '';
  /** Seconds since switching on / off, -1 at rest. */
  let power = Infinity;
  let powered = false;
  ctx.onDispose(display.subscribe(() => (mainStale = true)));
  ctx.onDispose(seqView.subscribe(() => (stepsStale = true)));

  return {
    object: group,
    setPowered(on, animate) {
      if (on === powered) return;
      powered = on;
      power = animate ? 0 : Infinity;
    },
    update(dt) {
      let flags = 0;
      if (mainStale) {
        mainStale = false;
        main.redraw();
        flags |= DIRTY;
      }
      if (stepsStale) {
        stepsStale = false;
        // The sequencer also reports changes that do not alter the grid
        const key = seqView.cells().map((c) => `${c.text}${c.play ? '>' : ''}${c.next ? '<' : ''}`).join('|');
        if (key !== shownCells) {
          shownCells = key;
          steps.redraw();
          flags |= DIRTY;
        }
      }
      if (power >= 0) {
        power += dt;
        const t = ctx.motion.reduced ? 1 : Math.min(1, Math.max(0, (power - (powered ? POWER.start : 0)) / POWER.ramp));
        const done = t === 1;
        const v = powered ? t : 1 - t;
        main.setBrightness(v);
        steps.setBrightness(v);
        power = done ? -1 : power;
        flags |= done ? DIRTY : DIRTY | ACTIVE;
      }
      return flags;
    },
  };
}
