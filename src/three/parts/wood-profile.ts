import * as THREE from 'three';
import { BODY, PANEL } from '../layout';
import { PANEL_REAR } from './placement';

/** Outline of the wooden side boards seen from the side: x = -z (world), y = y. */
export function createWoodShape() {
  const front = BODY.frontZ + 0.5;
  const back = -BODY.backZ + 0.4;
  const top = PANEL_REAR.y;
  const { frontEdgeY: ey, frontEdgeZ: ez } = PANEL;
  const s = new THREE.Shape();
  s.moveTo(-front + 1.2, 0.4);
  s.lineTo(back - 0.8, 0.4);
  s.quadraticCurveTo(back, 0.4, back, 1.2);
  s.lineTo(back, top - 0.2);
  s.quadraticCurveTo(back, top + 0.9, back - 1.1, top + 0.9);
  s.lineTo(-ez - 0.6, ey + 0.95);
  s.quadraticCurveTo(-ez - 2.2, ey + 0.6, -ez - 3.6, ey + 0.35);
  s.lineTo(-front + 1.6, 6.9);
  s.quadraticCurveTo(-front, 6.7, -front, 5.2);
  s.lineTo(-front, 1.6);
  s.quadraticCurveTo(-front, 0.4, -front + 1.2, 0.4);
  return s;
}
