import * as THREE from 'three';
import { BRAND } from '../../brand';
import { POWER } from '../layout';
import { ACTIVE, DIRTY, SHADOW, approach, canvasTexture, createCanvas, glow, shadowed, type Part, type PartContext } from './common';
import { CAP_HALF, SANS } from './panel-print';
import { SYNTH_UNIT } from './units';

const { ringR, gapR, capR, ringH, capH } = POWER;
const TRAVEL = 0.2;
const DISH = 0.075;
const LENS_R = 0.125;
const CREAM = '#e8e2d0';

/** Seconds for the rim to light up / go out and for the cap to go down / come back. */
const RIM = { on: 0.15, off: 0.25 };
const PRESS = { down: 0.08, up: 0.14 };

const COLOR = {
  amber: new THREE.Color('#ff9620'),
  lampOff: new THREE.Color('#3a2412'),
  lampOn: glow('#ff9620', 1.15),
  lampHot: glow('#ffd9a0', 1.7),
  rimOff: new THREE.Color('#0a0705'),
  rimOn: glow('#ff9620', 1.4),
  rimHot: glow('#ffd9a0', 1.5),
};

/** How the button looks by itself; hovering and pressing add to it. All 0..1. */
export interface PowerLook {
  lamp: number;
  rim: number;
  press: number;
  /** Flash of the moment it is switched on. */
  white: number;
  /** Close-up plate around the button, see createPlate. */
  plate: number;
}

export interface PowerButton extends Part {
  set(look: PowerLook): void;
  setHover(on: boolean): void;
  setPressed(on: boolean): void;
}

/** Turned part: outline as [radius, height], standing on the panel. */
const lathe = (points: readonly (readonly [number, number])[], segments = 128) =>
  new THREE.LatheGeometry(points.map(([r, h]) => new THREE.Vector2(r, h)), segments).rotateX(Math.PI / 2);

function createEngraving(maxAnisotropy: number) {
  const size = 1024;
  const { canvas, ctx } = createCanvas(size, size);
  const s = size / (2 * ringR); // px per cm
  const em = 0.215;
  const spacing = 0.11 * em;
  const radius = (gapR + ringR) / 2 - em * CAP_HALF;
  ctx.translate(size / 2, size / 2);
  ctx.fillStyle = CREAM;
  ctx.font = `600 ${em * s}px ${SANS}`;
  ctx.textAlign = 'center';
  const letters = [...BRAND].map((text) => ({ text, w: ctx.measureText(text).width / s }));
  let at = -(letters.reduce((sum, l) => sum + l.w + spacing, 0) - spacing) / 2; // along the arc
  for (const { text, w } of letters) {
    ctx.save();
    ctx.rotate((at + w / 2) / radius);
    ctx.fillText(text, 0, -radius * s);
    ctx.restore();
    at += w + spacing;
  }
  return canvasTexture(canvas, maxAnisotropy);
}

/** Fine concentric lines of the lathe, as a height map. */
function createTurnedTexture(maxAnisotropy: number) {
  const size = 1024;
  const { canvas, ctx } = createCanvas(size, size);
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);
  ctx.lineWidth = 0.8;
  for (let r = 2; r < size / 2; r += 0.7) {
    ctx.strokeStyle = `rgba(${Math.random() < 0.5 ? '255,255,255' : '0,0,0'},${Math.random() * 0.22})`;
    ctx.beginPath();
    const from = Math.random() * Math.PI * 2;
    ctx.arc(size / 2, size / 2, r, from, from + 2 + Math.random() * 4.2);
    ctx.stroke();
  }
  const t = canvasTexture(canvas, maxAnisotropy);
  t.colorSpace = THREE.NoColorSpace;
  return t;
}

function createCapGeometry() {
  const outline: [number, number][] = [[capR, -0.4], [capR, capH - 0.1]];
  for (let i = 1; i <= 8; i++) {
    const a = ((i / 8) * Math.PI) / 2;
    outline.push([capR - 0.1 + 0.1 * Math.cos(a), capH - 0.1 + 0.1 * Math.sin(a)]);
  }
  for (let i = 1; i <= 20; i++) {
    const u = 1 - i / 20;
    outline.push([(capR - 0.1) * u, capH - DISH * (1 - u * u) ** 2]);
  }
  const g = lathe(outline);
  const { position, uv } = g.attributes;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, position.getX(i) / (2 * capR) + 0.5, position.getY(i) / (2 * capR) + 0.5);
  return g;
}

/** `width` cm of light added on top of whatever is below; the stops give its strength from the centre outwards. */
function createLight(width: number, from: number, to: number, stops: readonly (readonly [number, number])[]) {
  const size = 256;
  const s = size / width;
  const { canvas, ctx } = createCanvas(size, size);
  const g = ctx.createRadialGradient(size / 2, size / 2, from * s, size / 2, size / 2, to * s);
  for (const [at, a] of stops) g.addColorStop(at, `rgba(255,255,255,${a})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  if (from > 0) {
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, from * s, 0, Math.PI * 2);
    ctx.fill();
  }
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(width, width),
    new THREE.MeshBasicMaterial({
      map: canvasTexture(canvas, 1),
      color: 0,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      fog: false,
    }),
  );
  mesh.renderOrder = 5;
  return mesh;
}

/**
 * Sharp copy of the panel around the button for the close-up, where the ordinary print would be blurred.
 * Also covers the neighbouring titles. Fades out while the view pulls back.
 */
function createPlate(maxAnisotropy: number) {
  const { x, y, w, h } = POWER.plate;
  const s = 280; // px per cm
  const { canvas, ctx } = createCanvas(w * s, h * s);
  ctx.fillStyle = '#302f2d';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  // Soft edges
  ctx.globalCompositeOperation = 'destination-in';
  for (const [x1, y1, length] of [[canvas.width, 0, w], [0, canvas.height, h]]) {
    const g = ctx.createLinearGradient(0, 0, x1, y1);
    const soft = 0.3 / length;
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(soft, '#000');
    g.addColorStop(1 - soft, '#000');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  ctx.globalCompositeOperation = 'source-over';
  const { text, size } = POWER.label;
  const em = size * s;
  ctx.fillStyle = CREAM;
  ctx.font = `600 ${em}px ${SANS}`;
  ctx.letterSpacing = `${0.02 * em}px`;
  ctx.textAlign = 'center';
  ctx.fillText(text, (POWER.x - x + w / 2) * s, (h / 2 - (POWER.label.y - y)) * s + CAP_HALF * em);

  // Powder coat
  const grain = createCanvas(512, 512);
  const noise = grain.ctx.createImageData(512, 512);
  for (let i = 0; i < noise.data.length; i += 4) {
    noise.data.fill(90 + Math.random() * 90, i, i + 3);
    noise.data[i + 3] = 255;
  }
  grain.ctx.putImageData(noise, 0, 0);
  grain.ctx.filter = 'blur(1px)';
  grain.ctx.drawImage(grain.canvas, 0, 0);
  const bumpMap = canvasTexture(grain.canvas, maxAnisotropy);
  bumpMap.colorSpace = THREE.NoColorSpace;
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(w / 1.3, h / 1.3);

  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshStandardMaterial({ map: canvasTexture(canvas, maxAnisotropy), transparent: true, roughness: 0.62, bumpMap, bumpScale: 1.4 }),
  );
  mesh.position.set(x, y, 0.004);
  mesh.receiveShadow = true;
  mesh.renderOrder = 1;
  return mesh;
}

/** Round power button on the synth (synth space): turned metal cap with a lamp, in a ring engraved with the name. */
export function createPowerButton({ maxAnisotropy, motion }: PartContext): PowerButton {
  const group = new THREE.Group();
  group.matrixAutoUpdate = false;
  group.matrix.copy(SYNTH_UNIT.matrix);
  const button = new THREE.Group();
  button.position.set(POWER.x, POWER.y, 0);
  const cap = new THREE.Group();
  const plate = createPlate(maxAnisotropy);
  group.add(button, plate);

  const ring = shadowed(
    new THREE.Mesh(
      lathe([
        [ringR, -0.05], [ringR, ringH - 0.05], [ringR - 0.015, ringH - 0.018], [ringR - 0.05, ringH],
        [gapR + 0.05, ringH], [gapR + 0.012, ringH - 0.012], [gapR, ringH - 0.05], [gapR, -0.4],
      ]),
      new THREE.MeshPhysicalMaterial({ color: '#1d1c1b', roughness: 0.42, clearcoat: 0.25, clearcoatRoughness: 0.4 }),
    ),
  );
  const engraving = shadowed(
    new THREE.Mesh(
      new THREE.CircleGeometry(ringR, 96).translate(0, 0, ringH + 0.002),
      new THREE.MeshStandardMaterial({ map: createEngraving(maxAnisotropy), transparent: true, roughness: 0.55 }),
    ),
    false,
  );
  const floor = new THREE.Mesh(
    new THREE.RingGeometry(capR - 0.1, gapR, 96).translate(0, 0, 0.02),
    new THREE.MeshBasicMaterial({ color: '#060505' }),
  );
  const rim = new THREE.Mesh(
    new THREE.RingGeometry(capR + 0.012, gapR - 0.004, 96).translate(0, 0, 0.03),
    new THREE.MeshBasicMaterial({ fog: false }),
  );
  const spill = createLight(5, capR, 2.4, [[0, 0.55], [0.18, 0.22], [0.5, 0.06], [1, 0]]);
  spill.position.z = ringH + 0.012;
  button.add(ring, engraving, floor, rim, spill, cap);

  const body = shadowed(
    new THREE.Mesh(
      createCapGeometry(),
      new THREE.MeshPhysicalMaterial({
        color: '#c9c1b3', metalness: 1, roughness: 0.36, bumpMap: createTurnedTexture(maxAnisotropy), bumpScale: 0.35,
      }),
    ),
  );
  const top = capH - DISH;
  const bezel = shadowed(
    new THREE.Mesh(
      lathe([[LENS_R + 0.045, top - 0.02], [LENS_R + 0.045, top + 0.012], [LENS_R + 0.03, top + 0.022], [LENS_R, top + 0.012]], 48),
      new THREE.MeshPhysicalMaterial({ color: '#17120d', roughness: 0.4 }),
    ),
    false,
  );
  const lens = new THREE.Mesh(
    lathe([[LENS_R, top], [LENS_R * 0.92, top + 0.022], [LENS_R * 0.6, top + 0.042], [0, top + 0.05]], 48),
    new THREE.MeshBasicMaterial({ fog: false }),
  );
  const halo = createLight(1.25, 0, 0.625, Array.from({ length: 11 }, (_, i) => [i / 10, 0.75 * (1 - i / 10) ** 2.6] as const));
  halo.position.z = capH + 0.012; // any lower and the dish would cut into it
  cap.add(body, bezel, lens, halo);

  let look: PowerLook = { lamp: 0, rim: 0, press: 0, white: 0, plate: 0 };
  let hovered = false;
  let held = false;
  let lit = 0;
  let down = 0;
  let depth = -1;
  let stale = true;

  return {
    object: group,
    set(next) {
      if ((Object.keys(next) as (keyof PowerLook)[]).every((k) => next[k] === look[k])) return;
      look = next;
      stale = true;
    },
    setHover(on) {
      if (on === hovered) return;
      hovered = on;
      stale = true;
    },
    setPressed(on) {
      if (on === held) return;
      held = on;
      stale = true;
    },
    update(dt) {
      if (!stale) return 0;
      const light = hovered || held ? 1 : 0;
      const push = held ? 1 : 0;
      lit = motion.reduced ? light : approach(lit, light, dt, light ? RIM.on : RIM.off);
      down = motion.reduced ? push : approach(down, push, dt, push ? PRESS.down : PRESS.up);
      stale = lit !== light || down !== push;

      const { white } = look;
      const lamp = Math.max(look.lamp, lit);
      const glowing = Math.max(look.rim, lit);
      lens.material.color.copy(COLOR.lampOff).lerp(COLOR.lampOn, lamp).lerp(COLOR.lampHot, white);
      halo.material.color.copy(COLOR.amber).multiplyScalar(lamp * 0.6 + white * 0.7);
      rim.material.color.copy(COLOR.rimOff).lerp(COLOR.rimOn, glowing).lerp(COLOR.rimHot, white * 0.6);
      spill.material.color.copy(COLOR.amber).multiplyScalar(glowing * 0.36 + white * 0.25);
      plate.visible = look.plate > 0;
      plate.material.opacity = look.plate;

      let flags = DIRTY;
      const z = -TRAVEL * Math.max(look.press, down);
      if (z !== depth) {
        depth = cap.position.z = z;
        flags |= SHADOW;
      }
      return stale ? flags | ACTIVE : flags;
    },
  };
}
