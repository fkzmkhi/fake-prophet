import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { LINK, SEQ_BODY, SEQ_JACKS, SEQ_PANEL } from '../layout';
import { ACTIVE, mergeParts, rad, shadowed, type Part, type PartContext } from './common';
import { LED, LED_OFF, type Leds } from './leds';
import type { Lamp } from './caps';
import { createPanelTexture } from './panel-print';
import { createContactTexture } from './textures';
import { SEQ_UNIT } from './units';

const { legX, legT, depth, radius } = SEQ_BODY;

/** Outline of a leg seen from the side: x = -z (world), y = y. The front leans slightly, the back is upright. */
function createLegShape() {
  const t = rad(SEQ_PANEL.tiltDeg);
  /** Point on the underside of the case, `along` cm from its front edge. */
  const under = (along: number) => ({
    x: -(SEQ_PANEL.frontEdgeZ - along * Math.cos(t) - depth * Math.sin(t)),
    y: SEQ_PANEL.frontEdgeY + along * Math.sin(t) - depth * Math.cos(t),
  });
  const front = under(1.2);
  const back = under(11.2);
  const s = new THREE.Shape();
  s.moveTo(front.x + 0.2, 0);
  s.lineTo(back.x, 0);
  s.quadraticCurveTo(back.x + 0.5, 0, back.x + 0.45, 0.6);
  s.lineTo(back.x, back.y + 0.12);
  s.lineTo(front.x, front.y + 0.12);
  s.quadraticCurveTo(front.x - 0.5, front.y - 0.6, front.x - 0.3, 0.5);
  s.quadraticCurveTo(front.x - 0.2, 0, front.x + 0.2, 0);
  return s;
}

/** MIDI plug standing on the origin, pointing along +y. */
function createPlug() {
  const { r, len, collarR, collarLen, bootR, bootLen } = LINK.plug;
  let y = 0.1;
  const piece = (from: number, to: number, h: number) => {
    const g = new THREE.CylinderGeometry(to, from, h, 24).translate(0, y + h / 2, 0);
    y += h;
    return g;
  };
  const metal = [piece(0.7, 0.7, 0.3)];
  y -= 0.1;
  const black = [piece(collarR, collarR, collarLen), piece(r, r - 0.06, len), piece(bootR + 0.05, 0.36, bootLen)];
  return { metal, black };
}

/** Case with its print, legs, jack and the cable to the synth (synth space). Nothing here moves. */
export function createSeqBody(wood: THREE.Material, maxAnisotropy: number) {
  const group = new THREE.Group();
  const add = (g: THREE.BufferGeometry, m: THREE.Material, cast = true, receive = true) => {
    const mesh = shadowed(new THREE.Mesh(g, m), cast, receive);
    group.add(mesh);
    return mesh;
  };

  add(
    new RoundedBoxGeometry(SEQ_PANEL.w, SEQ_PANEL.h, depth, 4, radius).translate(0, 0, -depth / 2).applyMatrix4(SEQ_UNIT.matrix),
    new THREE.MeshPhysicalMaterial({ color: '#dcd5c7', roughness: 0.5, clearcoat: 0.12, clearcoatRoughness: 0.5 }),
  );

  const print = add(
    new THREE.PlaneGeometry(SEQ_PANEL.w, SEQ_PANEL.h).translate(0, 0, 0.004).applyMatrix4(SEQ_UNIT.matrix),
    new THREE.MeshPhysicalMaterial({ map: createPanelTexture(SEQ_UNIT, maxAnisotropy), transparent: true, depthWrite: false, roughness: 0.5 }),
    false,
  );
  print.renderOrder = 1; // below the hover marks

  const legs = [-1, 1].map((side) =>
    new THREE.ExtrudeGeometry(createLegShape(), { depth: legT - 0.3, bevelSize: 0.12, bevelThickness: 0.15, bevelSegments: 3 })
      .rotateY(Math.PI / 2)
      .translate(SEQ_PANEL.x + side * legX - (legT - 0.3) / 2, 0.12, 0),
  );
  const legGeometry = mergeParts(legs, true);
  // The wood material multiplies the vertex colour (darker plugs on the synth)
  legGeometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(legGeometry.attributes.position.count * 3).fill(1), 3));
  add(legGeometry, wood);

  // ---- jack, plugs, cable ----
  const up = new THREE.Vector3(0, 1, 0);
  const { out } = SEQ_JACKS;
  const { synthIn } = LINK;
  const outPlug = createPlug();
  const inPlug = createPlug();
  const toOut = new THREE.Matrix4().makeRotationX(Math.PI / 2).setPosition(out.x, out.y, 0).premultiply(SEQ_UNIT.matrix);
  const toIn = new THREE.Matrix4()
    .makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(up, new THREE.Vector3(...synthIn.dir)))
    .setPosition(synthIn.x, synthIn.y, synthIn.z);
  const socket = new THREE.CylinderGeometry(1.05, 1.05, 0.12, 32).translate(0, 0.06, 0);
  for (const g of [socket, ...outPlug.metal, ...outPlug.black]) g.applyMatrix4(toOut);
  for (const g of [...inPlug.metal, ...inPlug.black]) g.applyMatrix4(toIn);
  const path = new THREE.CatmullRomCurve3(LINK.path.map((p) => new THREE.Vector3(...p)), false, 'centripetal');
  add(mergeParts([socket, ...outPlug.metal, ...inPlug.metal]), new THREE.MeshStandardMaterial({ color: '#8d8880', metalness: 1, roughness: 0.35 }));
  add(
    mergeParts([...outPlug.black, ...inPlug.black, new THREE.TubeGeometry(path, 160, LINK.radius, 10)]),
    new THREE.MeshPhysicalMaterial({ color: '#1b1a19', roughness: 0.55 }),
  );

  // ---- soft contact shadows under the legs ----
  const contact = add(
    mergeParts([-1, 1].map((side) => new THREE.PlaneGeometry(5.5, 18).rotateX(-Math.PI / 2).translate(SEQ_PANEL.x + side * legX, 0.035, -32.3)), true),
    new THREE.MeshBasicMaterial({ map: createContactTexture(), transparent: true, depthWrite: false, toneMapped: false }),
    false,
    false,
  );
  contact.renderOrder = -1;
  return group;
}

/** The LED next to the OUT jack. */
export const OUT_LAMP: Lamp = { unit: SEQ_UNIT, ...SEQ_JACKS.outLed, scale: 1.28, color: 'amber', halo: 1.5 };

/** Blinks OUT_LAMP for every note the sequencer sends. */
export function createOutBlink(ctx: PartContext, leds: Leds, led: number): Part {
  const { seqView } = ctx.ui;
  const playhead = () => seqView.cells().findIndex((c) => c.play);
  let last = playhead();
  let stale = true;
  let lit = false;
  ctx.onDispose(seqView.subscribe(() => (stale = true)));
  const set = (on: boolean) => {
    lit = on;
    leds.set(led, on ? LED.amber : LED_OFF.amber, on);
  };
  return {
    object: new THREE.Group(),
    update() {
      // Lit in the frame the step starts, then fading: Leds takes care of the fade
      if (lit && !ctx.motion.reduced) set(false);
      if (stale) {
        stale = false;
        const at = playhead();
        if (ctx.motion.reduced) set(at >= 0);
        else if (at >= 0 && at !== last && seqView.cells()[at].kind === 'note') set(true);
        last = at;
      }
      return lit && !ctx.motion.reduced ? ACTIVE : 0;
    },
  };
}
