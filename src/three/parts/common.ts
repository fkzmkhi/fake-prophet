import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { SynthUi } from '../../ui/synth-ui';

/** Bits a part's update() returns; combined into Hardware.update()'s result. */
export const DIRTY = 1;
export const SHADOW = 2;
export const ACTIVE = 4;

export interface PartContext {
  ui: SynthUi;
  maxAnisotropy: number;
  /** Mutable: prefers-reduced-motion. */
  motion: { reduced: boolean };
  /** Collects unsubscribe functions, run on dispose. */
  onDispose(fn: () => void): void;
}

/** One piece of the model with its own animation. */
export interface Part {
  object: THREE.Object3D;
  update(dt: number): number;
}

export const rad = THREE.MathUtils.degToRad;
export const { clamp } = THREE.MathUtils;

/** Knob pointer angle, clockwise from straight up. */
export const knobAngle = (norm: number) => rad(-135 + 270 * norm);

export const ACCENT = { blue: '#2f7bff', red: '#ff3a28', amber: '#ff9620' } as const;

/** Colour that may exceed 1 (LEDs). */
export const glow = (css: string, intensity: number) => new THREE.Color(css).multiplyScalar(intensity);

/** Exponential approach with time constant tau (seconds); snaps when close. */
export function follow(current: number, target: number, dt: number, tau: number, eps = 1e-3) {
  const next = target + (current - target) * Math.exp(-dt / tau);
  return Math.abs(next - target) < eps ? target : next;
}

/** Linear approach: `duration` seconds for a full 0..1 travel. */
export function approach(current: number, target: number, dt: number, duration: number) {
  const step = dt / duration;
  return current < target ? Math.min(target, current + step) : Math.max(target, current - step);
}

export function createCanvas(width: number, height: number) {
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(width);
  canvas.height = Math.round(height);
  const ctx = canvas.getContext('2d')!;
  return { canvas, ctx };
}

export function canvasTexture(canvas: HTMLCanvasElement, maxAnisotropy: number) {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = maxAnisotropy;
  return t;
}

/** Bakes a colour into the vertices and drops uv/index so differently built parts can be merged. */
export function paint(geometry: THREE.BufferGeometry, css: string) {
  const g = geometry.index ? geometry.toNonIndexed() : geometry;
  if (g !== geometry) geometry.dispose();
  const c = new THREE.Color(css);
  const n = g.attributes.position.count;
  const colors = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) c.toArray(colors, i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  g.deleteAttribute('uv');
  return g;
}

/** Merges the parts of one material into one mesh; uv is only kept when asked for, as not every part has it. */
export function mergeParts(parts: THREE.BufferGeometry[], keepUv = false) {
  const flat = parts.map((g) => {
    const out = g.index ? g.toNonIndexed() : g;
    if (out !== g) g.dispose();
    if (!keepUv) out.deleteAttribute('uv');
    return out;
  });
  const merged = mergeGeometries(flat);
  for (const g of flat) g.dispose();
  return merged;
}

export function shadowed<T extends THREE.Object3D>(o: T, cast = true, receive = true): T {
  o.castShadow = cast;
  o.receiveShadow = receive;
  return o;
}

/** Instances move inside fixed bounds, so culling per mesh is not worth recomputing spheres. */
export function instanced(geometry: THREE.BufferGeometry, material: THREE.Material, count: number) {
  const m = new THREE.InstancedMesh(geometry, material, count);
  m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  m.frustumCulled = false;
  return m;
}
