import { PANEL, WHEELS } from '../layout';

/** Keyed by control id. */
export const WHEEL_SLOTS = [
  { id: 'pitch', ...WHEELS.wheelPitch },
  { id: 'mod', ...WHEELS.wheelMod },
] as const;

const tilt = (PANEL.tiltDeg * Math.PI) / 180;
/** Rear edge of the panel surface (world). */
export const PANEL_REAR = {
  y: PANEL.frontEdgeY + PANEL.h * Math.sin(tilt),
  z: PANEL.frontEdgeZ - PANEL.h * Math.cos(tilt),
};
