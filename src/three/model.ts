import * as THREE from 'three';
import type { SynthUi } from '../ui/synth-ui';
import type { Hardware } from './hardware';
import { POWER } from './layout';
import { createCaps, createLamps } from './parts/caps';
import { createChassis, createChassisMaterial, createPanelSurface, createWoodMaterial } from './parts/chassis';
import { ACTIVE, DIRTY, SHADOW, type PartContext } from './parts/common';
import { anchorInSynth, createHitTest } from './parts/hit';
import { createKeybed } from './parts/keybed';
import { createKnobs } from './parts/knobs';
import { Leds } from './parts/leds';
import { createMarkers } from './parts/markers';
import { createPowerButton } from './parts/power';
import { createScreens } from './parts/screens';
import { OUT_LAMP, createOutBlink, createSeqBody } from './parts/seq-body';
import { createWheels } from './parts/wheels';

/** Longest step the animations take at once (first frame after a pause). */
const MAX_DT = 0.05;

/** Builds the synth and the sequencer connected to it. Call after the web fonts are loaded (labels are drawn into textures). */
export function createHardware(ui: SynthUi, opts: { maxAnisotropy: number }): Hardware {
  const cleanup: (() => void)[] = [];
  const ctx: PartContext = {
    ui,
    maxAnisotropy: opts.maxAnisotropy,
    motion: { reduced: false },
    onDispose: (fn) => cleanup.push(fn),
  };

  const root = new THREE.Group();
  root.name = 'synth';

  const leds = new Leds(ctx);
  const knobs = createKnobs(ctx);
  const caps = createCaps(ctx, leds);
  const lamps = createLamps(ctx, leds, [OUT_LAMP]);
  const outBlink = createOutBlink(ctx, leds, lamps.extra[0]);
  const keybed = createKeybed(ctx, leds);
  const wheels = createWheels(ctx);
  const screens = createScreens(ctx);
  const power = createPowerButton(ctx);
  const markers = createMarkers(ctx);
  leds.build();
  knobs.onChange(markers.knobChanged);

  const { maxAnisotropy } = ctx;
  const wood = createWoodMaterial(maxAnisotropy);
  root.add(
    createChassis(maxAnisotropy, wood),
    createPanelSurface(maxAnisotropy, createChassisMaterial()),
    createSeqBody(wood, maxAnisotropy),
    screens.object, lamps.object, caps.object, knobs.object, keybed.object, wheels.object, power.object, markers.object, leds.object,
  );
  root.updateMatrixWorld(true);

  // Leds last: the others hand their state changes on to it
  const parts = [knobs, caps, keybed, wheels, screens, power, markers, outBlink, leds];

  return {
    root,
    hitTest: createHitTest(root),
    anchorOf: (target, out) => anchorInSynth(target, out).applyMatrix4(root.matrixWorld),
    setHover(t) {
      knobs.setHover(t?.kind === 'knob' ? t.id : null);
      caps.setHover(t);
      wheels.setHover(t?.kind === 'wheel' ? t.id : null);
      power.setHover(t?.kind === 'button' && t.id === POWER.id);
      markers.setHover(t);
    },
    setFocus: markers.setFocus,
    setPressed(t, on) {
      if (t.kind === 'knob') {
        knobs.setPressed(t.id, on);
        markers.setPressed(t.id, on);
      } else if (t.kind === 'wheel') wheels.setPressed(t.id, on);
      else if (t.kind === 'button' && t.id === POWER.id) power.setPressed(on);
      else caps.setPressed(t, on);
    },
    setReducedMotion(on) {
      ctx.motion.reduced = on;
    },
    setPowered(on, sweep = true) {
      leds.setPowered(on, sweep && !ctx.motion.reduced);
      screens.setPowered(on, sweep && !ctx.motion.reduced);
    },
    setPower: power.set,
    update(dt) {
      const step = Math.min(dt, MAX_DT);
      let flags = 0;
      for (const p of parts) flags |= p.update(step);
      return { dirty: (flags & DIRTY) !== 0, shadow: (flags & SHADOW) !== 0, active: (flags & ACTIVE) !== 0 };
    },
    dispose() {
      for (const fn of cleanup) fn();
      root.removeFromParent();
      markers.dispose();
      root.traverse((o) => {
        if (!(o instanceof THREE.Mesh)) return;
        if (o instanceof THREE.InstancedMesh) o.dispose();
        o.geometry.dispose();
        for (const m of [o.material].flat() as THREE.Material[]) {
          for (const v of Object.values(m)) if (v instanceof THREE.Texture) v.dispose();
          m.dispose();
        }
      });
    },
  };
}
