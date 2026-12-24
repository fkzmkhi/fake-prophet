import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { noteName } from '../../audio/note';
import type { KeyState } from '../../ui/note-monitor';
import { KEYBED as K, KEY_LAMP, KEY_NAME, SCALE_DOT } from '../layout';
import { ACTIVE, DIRTY, SHADOW, follow, instanced, rad, shadowed, type Part, type PartContext } from './common';
import { BLACK_KEYS, KEYS, WHITE_KEYS, keyTopY } from './key-layout';
import { LED, LED_OFF, createLedMaterial, type LedColor, type Leds } from './leds';
import { LABEL, createKeyNames } from './textures';

const colors = (white: string, black: string) => ({ white: new THREE.Color(white), black: new THREE.Color(black) });
const KEY_COLOR: Record<KeyState, ReturnType<typeof colors>> = {
  off: colors('#f0ece3', '#171615'),
  human: colors('#a9c6ff', '#2450a8'),
  auto: colors('#ffc98a', '#a85410'),
  held: colors('#dce6fb', '#1c2b49'),
};
const LAMP: Record<KeyState, LedColor> = { off: LED_OFF.lamp, human: LED.blue, auto: LED.auto, held: LED.held };
const DOT = { note: colors('#a39b8b', '#8d8778'), root: colors('#c9781a', '#d98a2b') };

/** Black keys reach this far below the white tops. */
const BLACK_SUNK = 0.8;

function createBlackGeometry() {
  const h = K.blackH + BLACK_SUNK;
  const g = new RoundedBoxGeometry(K.blackW, h, K.blackLen, 3, 0.12);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const t = (p.getY(i) + h / 2) / h; // 0 bottom .. 1 top
    p.setX(i, p.getX(i) * (1 - t * (1 - K.blackTopW / K.blackW)));
    if (p.getZ(i) > 0) p.setZ(i, p.getZ(i) - t * 0.9);
  }
  g.computeVertexNormals();
  return g;
}

/** Keys, scale dots, C names and the lamps behind the keys (world space). */
export function createKeybed(ctx: PartContext, leds: Leds): Part {
  const { notes, scale } = ctx.ui;
  const whites = shadowed(
    instanced(
      new RoundedBoxGeometry(K.whiteW, K.whiteH, K.frontZ - K.backZ, 3, 0.12),
      new THREE.MeshPhysicalMaterial({ roughness: 0.28, clearcoat: 0.5, clearcoatRoughness: 0.2 }),
      WHITE_KEYS.length,
    ),
  );
  const blacks = shadowed(
    instanced(createBlackGeometry(), new THREE.MeshPhysicalMaterial({ roughness: 0.45, clearcoat: 0.25, clearcoatRoughness: 0.4 }), BLACK_KEYS.length),
  );
  const lamps = instanced(new THREE.BoxGeometry(KEY_LAMP.w, KEY_LAMP.h, KEY_LAMP.d), createLedMaterial(), KEYS.length);
  const dots = shadowed(
    instanced(new THREE.CircleGeometry(SCALE_DOT.r, 20).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ roughness: 0.8 }), KEYS.length),
    false,
  );

  const named = KEYS.filter((k) => k.midi % 12 === 0);
  const nameGeometry = new THREE.BufferGeometry();
  nameGeometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(named.length * 12), 3).setUsage(THREE.DynamicDrawUsage));
  nameGeometry.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(named.length * 12).map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
  nameGeometry.setAttribute(
    'uv',
    new THREE.BufferAttribute(new Float32Array(named.flatMap((_, i) => [i, 1, i + 1, 1, i, 0, i + 1, 0].map((v, j) => (j % 2 ? v : v / named.length)))), 2),
  );
  nameGeometry.setIndex(named.flatMap((_, i) => [0, 2, 1, 2, 3, 1].map((v) => v + i * 4)));
  const names = shadowed(
    new THREE.Mesh(
      nameGeometry,
      new THREE.MeshStandardMaterial({
        map: createKeyNames(named.map((k) => noteName(k.midi)), ctx.maxAnisotropy),
        transparent: true,
        depthWrite: false,
        roughness: 0.5,
      }),
    ),
    false,
  );
  names.frustumCulled = false;

  const group = new THREE.Group();
  group.add(whites, blacks, lamps, dots, names);

  const matrix = new THREE.Matrix4();
  const up = new THREE.Matrix4().makeRotationX(-Math.PI / 2);
  const next = { white: 0, black: 0 };
  const items = KEYS.map((k, i) => {
    lamps.setMatrixAt(i, matrix.makeTranslation(k.x, KEY_LAMP.y, KEY_LAMP.z));
    const led = leds.add({
      mesh: lamps,
      index: i,
      off: LED_OFF.lamp,
      flash: LED.blue,
      halo: new THREE.Matrix4().makeTranslation(k.x, KEY_LAMP.y + 0.06, KEY_LAMP.z).multiply(up).scale(new THREE.Vector3(2.2, 1.5, 1)),
      fade: 0.09,
      live: true,
    });
    return {
      ...k,
      led,
      index: k.black ? next.black++ : next.white++,
      name: named.indexOf(k),
      state: undefined as KeyState | undefined,
      angle: NaN,
      moving: true,
      inScale: false,
    };
  });

  let statesStale = true;
  let scaleStale = true;
  let moving = true;
  ctx.onDispose(notes.subscribe(() => (statesStale = true)));
  ctx.onDispose(scale.onChange(() => (scaleStale = true)));

  const hinge = new THREE.Matrix4();
  const local = new THREE.Matrix4();
  const point = new THREE.Vector3();
  const place = (k: (typeof items)[number], i: number) => {
    hinge
      .makeTranslation(0, K.pivotY, K.pivotZ)
      .multiply(local.makeRotationX(k.angle))
      .multiply(local.makeTranslation(0, -K.pivotY, -K.pivotZ));
    const mesh = k.black ? blacks : whites;
    if (k.black) local.makeTranslation(k.x, K.whiteTopY + (K.blackH - BLACK_SUNK) / 2, K.backZ + K.blackLen / 2);
    else local.makeTranslation(k.x, K.whiteTopY - K.whiteH / 2, (K.frontZ + K.backZ) / 2);
    mesh.setMatrixAt(k.index, matrix.multiplyMatrices(hinge, local));
    mesh.instanceMatrix.needsUpdate = true;

    local.makeTranslation(k.x, keyTopY(k.black) + 0.012, k.black ? SCALE_DOT.blackZ : SCALE_DOT.whiteZ);
    if (!k.inScale) local.scale(point.setScalar(0));
    dots.setMatrixAt(i, matrix.multiplyMatrices(hinge, local));
    dots.instanceMatrix.needsUpdate = true;

    if (k.name >= 0) {
      const position = nameGeometry.attributes.position;
      for (let v = 0; v < 4; v++) {
        point.set(k.x + (v % 2 ? 0.5 : -0.5) * LABEL.w, K.whiteTopY + 0.014, KEY_NAME.z + (v < 2 ? -0.5 : 0.5) * LABEL.h);
        position.setXYZ(k.name * 4 + v, ...point.applyMatrix4(hinge).toArray());
      }
      position.needsUpdate = true;
    }
  };

  return {
    object: group,
    update(dt) {
      if (!statesStale && !scaleStale && !moving) return 0;
      let flags = 0;
      if (statesStale) {
        statesStale = false;
        for (const k of items) {
          const s = notes.stateOf(k.midi);
          if (s === k.state) continue;
          k.state = s;
          k.moving = moving = true;
          const mesh = k.black ? blacks : whites;
          mesh.setColorAt(k.index, KEY_COLOR[s][k.black ? 'black' : 'white']);
          mesh.instanceColor!.needsUpdate = true;
          leds.set(k.led, LAMP[s], s === 'human' || s === 'auto');
          flags |= DIRTY;
        }
      }
      if (scaleStale) {
        scaleStale = false;
        items.forEach((k, i) => {
          k.inScale = scale.inScale(k.midi);
          dots.setColorAt(i, DOT[scale.isRoot(k.midi) ? 'root' : 'note'][k.black ? 'black' : 'white']);
          if (!Number.isNaN(k.angle)) place(k, i);
        });
        dots.instanceColor!.needsUpdate = true;
        flags |= DIRTY;
      }
      if (moving) {
        moving = false;
        items.forEach((k, i) => {
          if (!k.moving) return;
          const down = k.state === 'human' || k.state === 'auto';
          const target = down ? rad(k.black ? K.blackPressDeg : K.whitePressDeg) : 0;
          k.angle = ctx.motion.reduced || Number.isNaN(k.angle) ? target : follow(k.angle, target, dt, down ? 0.012 : 0.035, 2e-4);
          k.moving = k.angle !== target;
          place(k, i);
          flags |= DIRTY | SHADOW;
          if (k.moving) moving = true;
        });
      }
      return moving ? flags | ACTIVE : flags;
    },
  };
}
