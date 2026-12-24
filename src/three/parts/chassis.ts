import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { BODY, CHEEK, KEY_LAMP, PANEL, WHEELS } from '../layout';
import { mergeParts, paint, shadowed } from './common';
import { createPanelTexture } from './panel-print';
import { PANEL_REAR, WHEEL_SLOTS } from './placement';
import { LABEL, createContactTexture, createRearTexture, createWheelLabels, createWoodTexture } from './textures';
import { SYNTH_UNIT } from './units';
import { createWoodShape } from './wood-profile';

const W = BODY.innerW;
const REAR_Z = PANEL_REAR.z - 0.7; // outer face of the back
const JACK_Y = 7;

const at = <T extends THREE.BufferGeometry>(g: T, x: number, y: number, z: number) => g.translate(x, y, z) as T;

export const createChassisMaterial = () => new THREE.MeshPhysicalMaterial({ color: '#2b2a28', roughness: 0.6 });

/** Walnut shared by both units; vertex colours darken single parts. */
export const createWoodMaterial = (maxAnisotropy: number) =>
  new THREE.MeshPhysicalMaterial({
    map: createWoodTexture(maxAnisotropy),
    vertexColors: true,
    roughness: 0.48,
    clearcoat: 0.35,
    clearcoatRoughness: 0.35,
  });

/** Fixed parts of the synth's body (synth space). */
export function createChassis(maxAnisotropy: number, wood: THREE.Material) {
  const group = new THREE.Group();
  const add = (g: THREE.BufferGeometry, m: THREE.Material, cast = true, receive = true) => {
    const mesh = shadowed(new THREE.Mesh(g, m), cast, receive);
    group.add(mesh);
    return mesh;
  };

  // ---- powder-coated metal ----
  const cheekD = CHEEK.d - 1;
  const cheekZ = CHEEK.z - 0.5;
  const backH = PANEL_REAR.y - 0.8;
  add(
    mergeParts([
      at(new THREE.BoxGeometry(W, 3, 39), 0, 2.3, 1),
      at(new RoundedBoxGeometry(W, 5, 1, 3, 0.25), 0, 3.5, BODY.frontZ - 0.5),
      at(new RoundedBoxGeometry(W, backH, 0.6, 2, 0.08), 0, backH / 2 + 0.8, REAR_Z + 0.3),
      at(new THREE.BoxGeometry(W, 0.3, 1), 0, KEY_LAMP.y - 0.17, 5.7),
      at(new THREE.BoxGeometry(W, 0.9, 0.3), 0, 6.6, 6.05),
      // Cheeks end where the front rail begins
      at(new RoundedBoxGeometry(CHEEK.w, 0.6, cheekD, 2, 0.08), CHEEK.x, CHEEK.y - 0.3, cheekZ),
      at(new THREE.BoxGeometry(CHEEK.w, 3, 0.2), CHEEK.x, 4.4, 6.3),
      at(new RoundedBoxGeometry(1, 0.8, cheekD, 2, 0.08), 30.5, 5.7, cheekZ),
    ]),
    createChassisMaterial(),
  );

  // ---- wooden sides and their plugs ----
  const boards = [-1, 1].flatMap((side) => {
    const board = new THREE.ExtrudeGeometry(createWoodShape(), {
      depth: BODY.woodT - 0.3,
      bevelSize: 0.15,
      bevelThickness: 0.15,
      bevelSegments: 3,
      curveSegments: 10,
    });
    board.rotateY(Math.PI / 2);
    board.translate(side < 0 ? -W / 2 - BODY.woodT + 0.15 : W / 2 + 0.15, 0, 0);
    const plugs = [-10, 12].map((z) => {
      const plug = new THREE.CylinderGeometry(0.45, 0.45, 0.06, 24);
      plug.rotateZ(Math.PI / 2);
      return at(plug, side * (W / 2 + BODY.woodT + 0.02), 4.2, z);
    });
    return [tint(board, '#ffffff'), ...plugs.map((p) => tint(p, '#5a4a40'))];
  });
  add(
    mergeParts(boards, true),
    wood,
  );

  // ---- feet and back connectors ----
  const { metal, plastic } = createRear();
  for (const x of [-28, 28]) {
    for (const z of [-16, 16]) plastic.push(paint(at(new THREE.CylinderGeometry(1.1, 1.1, BODY.footH, 24), x, BODY.footH / 2, z), '#0c0c0c'));
  }
  add(mergeParts(metal), new THREE.MeshStandardMaterial({ color: '#6b6761', roughness: 0.35, metalness: 1 }), false);
  add(mergeParts(plastic), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5 }), false);

  const strip = { x: 3, w: 50, h: 1 };
  const print = new THREE.PlaneGeometry(strip.w, strip.h).rotateY(Math.PI);
  add(
    at(print, strip.x, 8.75, REAR_Z - 0.01),
    new THREE.MeshStandardMaterial({ map: createRearTexture(REAR_LABELS, strip, maxAnisotropy), transparent: true, roughness: 0.6 }),
    false,
  );

  // ---- wheel openings and labels ----
  add(
    mergeParts(WHEEL_SLOTS.map((w) => at(new THREE.PlaneGeometry(WHEELS.slotW, WHEELS.slotLen).rotateX(-Math.PI / 2), w.x, CHEEK.y + 0.01, w.z))),
    new THREE.MeshBasicMaterial({ color: '#050505' }),
    false,
    false,
  );
  add(
    mergeParts(
      WHEEL_SLOTS.map((w, i) => {
        const g = new THREE.PlaneGeometry(LABEL.w, LABEL.h).rotateX(-Math.PI / 2);
        const uv = g.attributes.uv;
        for (let v = 0; v < uv.count; v++) uv.setX(v, (uv.getX(v) + i) / WHEEL_SLOTS.length);
        return at(g, w.x, CHEEK.y + 0.02, w.labelZ);
      }),
      true,
    ),
    new THREE.MeshStandardMaterial({ map: createWheelLabels(maxAnisotropy), transparent: true, roughness: 0.6 }),
    false,
  );

  // ---- soft contact shadow on the desk ----
  const contact = add(
    at(new THREE.PlaneGeometry(BODY.totalW * 1.39, 41 * 1.39).rotateX(-Math.PI / 2), 0, 0.03, 1),
    new THREE.MeshBasicMaterial({ map: createContactTexture(), transparent: true, depthWrite: false, toneMapped: false }),
    false,
    false,
  );
  contact.renderOrder = -1;
  return group;
}

/** Vertex colour on top of a texture (keeps uv, unlike paint). */
function tint(g: THREE.BufferGeometry, css: string) {
  const c = new THREE.Color(css);
  const n = g.attributes.position.count;
  const a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) c.toArray(a, i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  return g;
}

/** Printed surface and screws. */
export function createPanelSurface(maxAnisotropy: number, chassis: THREE.Material) {
  const group = new THREE.Group();
  group.matrixAutoUpdate = false;
  group.matrix.copy(SYNTH_UNIT.matrix);
  const body = shadowed(new THREE.Mesh(new RoundedBoxGeometry(PANEL.w, PANEL.h, PANEL.thickness, 2, 0.06), chassis));
  body.position.z = -PANEL.thickness / 2 - 0.004;
  const face = shadowed(
    new THREE.Mesh(
      new THREE.PlaneGeometry(PANEL.w, PANEL.h),
      new THREE.MeshPhysicalMaterial({ map: createPanelTexture(SYNTH_UNIT, maxAnisotropy), roughness: 0.58 }),
    ),
    false,
  );
  const screws = mergeParts(
    [-30.55, 30.55].flatMap((x) =>
      [-11.6, 11.6].flatMap((y, i) => {
        const head = new THREE.CylinderGeometry(0.22, 0.25, 0.12, 24).rotateX(Math.PI / 2);
        const socket = new THREE.CircleGeometry(0.09, 6).rotateZ(x + i);
        return [paint(at(head, x, y, 0.06), '#6b6761'), paint(at(socket, x, y, 0.123), '#060606')];
      }),
    ),
  );
  group.add(body, face, shadowed(new THREE.Mesh(screws, new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 1, roughness: 0.35 })), false));
  return group;
}

// ---- back ----
const REAR_LABELS: readonly (readonly [string, number])[] = [
  ['AC IN', 24], ['POWER', 20], ['USB', 14.5], ['MIDI IN', 10.5], ['OUT', 7.5], ['THRU', 4.5],
  ['PEDAL', -3], ['SUSTAIN', -6], ['CV', -9], ['R', -14], ['L/MONO', -17], ['PHONES', -20],
];

/** Decorative connectors; nothing here is interactive. */
function createRear() {
  const metal: THREE.BufferGeometry[] = [];
  const plastic: THREE.BufferGeometry[] = [];
  const block = (w: number, h: number, d: number, x: number, y: number, css: string, out = 0) =>
    plastic.push(paint(at(new THREE.BoxGeometry(w, h, d), x, y, REAR_Z - d / 2 - out), css));
  const disc = (r: number, d: number, x: number, y: number, seg: number, out = 0) =>
    at(new THREE.CylinderGeometry(r, r, d, seg).rotateX(Math.PI / 2), x, y, REAR_Z - d / 2 - out);
  const plain = (g: THREE.BufferGeometry) => {
    g.deleteAttribute('uv');
    return g;
  };

  block(2.8, 2.2, 0.14, 24, JACK_Y, '#0c0c0c');
  block(2.1, 1.5, 0.02, 24, JACK_Y, '#020202', 0.14);
  for (const dx of [-0.55, 0, 0.55]) metal.push(plain(at(new THREE.BoxGeometry(0.16, 0.5, 0.12), 24 + dx, JACK_Y + (dx ? -0.1 : 0.15), REAR_Z - 0.2)));
  block(1.3, 2, 0.12, 20, JACK_Y, '#0c0c0c');
  plastic.push(paint(at(new THREE.BoxGeometry(0.95, 1.6, 0.16).rotateX(0.14), 20, JACK_Y, REAR_Z - 0.16), '#2a2927'));
  metal.push(plain(at(new THREE.BoxGeometry(1.2, 1.1, 0.1), 14.5, JACK_Y, REAR_Z - 0.05)));
  block(0.85, 0.75, 0.02, 14.5, JACK_Y, '#050505', 0.1);

  for (const x of [10.5, 7.5, 4.5]) {
    metal.push(plain(disc(0.85, 0.1, x, JACK_Y, 32)));
    plastic.push(paint(disc(0.7, 0.03, x, JACK_Y, 32, 0.1), '#0a0a0a'));
    for (let i = 0; i < 5; i++) {
      const a = Math.PI * (i / 4);
      metal.push(plain(disc(0.055, 0.04, x + Math.cos(a) * 0.42, JACK_Y - 0.1 + Math.sin(a) * 0.42, 8, 0.12)));
    }
  }
  for (const x of [-3, -6, -9, -14, -17, -20]) {
    metal.push(plain(disc(0.75, 0.22, x, JACK_Y, 6)));
    metal.push(plain(disc(0.5, 0.3, x, JACK_Y, 24)));
    plastic.push(paint(disc(0.32, 0.02, x, JACK_Y, 24, 0.3), '#030303'));
  }
  // Ventilation: 3 columns of 4 horizontal slits
  for (const x of [-4.8, 0, 4.8]) for (let i = 0; i < 4; i++) block(4, 0.25, 0.01, x, 9.95 + i * 0.7, '#040404');
  return { metal, plastic };
}

