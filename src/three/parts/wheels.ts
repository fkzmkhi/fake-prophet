import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { WHEELS } from '../layout';
import { ACTIVE, DIRTY, approach, follow, paint, rad, shadowed, type Part, type PartContext } from './common';
import { WHEEL_SLOTS } from './placement';

const RIDGES = 30;

/** Ribbed rubber wheel turning about x, cream mark at the top. */
function createWheelGeometry() {
  const { radius, width } = WHEELS;
  const outline = Array.from({ length: RIDGES * 4 }, (_, i) => {
    const a = (i / (RIDGES * 4)) * Math.PI * 2;
    const r = radius - (i % 4 < 2 ? 0 : 0.07);
    return new THREE.Vector2(Math.cos(a) * r, Math.sin(a) * r);
  });
  const body = new THREE.ExtrudeGeometry(new THREE.Shape(outline), {
    depth: width - 0.2,
    bevelSize: 0.1,
    bevelOffset: -0.1,
    bevelThickness: 0.1,
    bevelSegments: 2,
  });
  body.translate(0, 0, -(width - 0.2) / 2).rotateY(Math.PI / 2);
  const mark = new THREE.BoxGeometry(width - 0.16, 0.06, 0.22).translate(0, radius, 0);
  const parts = [paint(body, '#1f1e1d'), paint(mark, '#efe8d6')];
  const merged = mergeGeometries(parts);
  for (const g of parts) g.dispose();
  return merged;
}

export interface Wheels extends Part {
  setHover(id: string | null): void;
  setPressed(id: string, on: boolean): void;
}

export function createWheels(ctx: PartContext): Wheels {
  const group = new THREE.Group();
  const geometry = createWheelGeometry();
  let stale = true;
  const items = WHEEL_SLOTS.map((w) => {
    const material = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.6 });
    const mesh = shadowed(new THREE.Mesh(geometry, material));
    mesh.position.set(w.x, WHEELS.axisY, w.z);
    group.add(mesh);
    const c = ctx.ui.controls.get(w.id);
    const control = c?.kind === 'wheel' ? c : undefined;
    const item = { id: w.id as string, mesh, control, position: NaN, moving: true, hover: 0, hovered: false, pressed: false };
    if (control) {
      ctx.onDispose(
        control.subscribe(() => {
          item.moving = stale = true;
        }),
      );
    }
    return item;
  });

  return {
    object: group,
    setHover(id) {
      for (const w of items) w.hovered = w.id === id;
      stale = true;
    },
    setPressed(id, on) {
      for (const w of items) if (w.id === id) w.pressed = on;
    },
    update(dt) {
      if (!stale) return 0;
      stale = false;
      let flags = 0;
      for (const w of items) {
        if (w.moving) {
          const v = w.control?.value() ?? 0;
          const target = w.control && !w.control.bipolar ? v * 2 - 1 : v; // -1..1 = whole throw
          const snap = w.pressed || ctx.motion.reduced || Number.isNaN(w.position);
          w.position = snap ? target : follow(w.position, target, dt, 0.045);
          w.moving = w.position !== target;
          w.mesh.rotation.x = -rad(WHEELS.throwDeg) * w.position; // up = away from the player
          flags |= DIRTY;
        }
        const goal = w.hovered ? 1 : 0;
        if (w.hover !== goal) {
          w.hover = approach(w.hover, goal, dt, 0.12);
          w.mesh.material.color.setScalar(1 + 0.25 * w.hover);
          flags |= DIRTY;
        }
        if (w.moving || w.hover !== goal) stale = true;
      }
      return stale ? flags | ACTIVE : flags;
    },
  };
}
