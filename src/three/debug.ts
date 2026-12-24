import * as THREE from 'three';
import type { SynthUi } from '../ui/synth-ui';
import type { Hardware, HitTarget } from './hardware';
import type { Opening } from './opening';
import type { ViewRig } from './rig';

interface DebugDeps {
  ui: SynthUi;
  hw: Hardware;
  rig: ViewRig;
  renderer: THREE.WebGLRenderer;
  renders(): number;
  pixelRatio(): number;
  opening: Opening;
  hold: { at: number };
}

/** Development only: window.__fk6 tells tests where the parts are on screen and what was drawn. */
export function attachDebug({ ui, hw, rig, renderer, renders, pixelRatio, opening, hold }: DebugDeps) {
  const v = new THREE.Vector3();
  const raycaster = new THREE.Raycaster();
  const at = (t: HitTarget) => rig.toScreen(hw.anchorOf(t, v));
  Object.assign(window, {
    __fk6: {
      ...(window as { __fk6?: object }).__fk6,
      ui,
      /** Client position of a control; `index` picks a select option. */
      part(id: string, index = 0) {
        const c = ui.controls.get(id);
        if (!c) return null;
        return at(c.kind === 'select' ? { kind: 'option', id, index } : { kind: c.kind, id });
      },
      key: (midi: number, depth = 0.8) => at({ kind: 'key', midi, depth }),
      hit: (x: number, y: number) => hw.hitTest(rig.rayAt(x, y, raycaster)),
      renders,
      opening,
      /** Set `at` to freeze the opening at that second. */
      hold,
      info: () => ({ ...renderer.info.render, ...renderer.info.memory, programs: renderer.info.programs?.length, pixelRatio: pixelRatio() }),
      view: () => ({
        az: rig.current.az,
        el: rig.current.el,
        dist: rig.current.dist,
        target: rig.current.target.toArray(),
        position: rig.camera.position.toArray(),
        preset: rig.currentPreset,
        step: rig.presetStep,
      }),
    },
  });
}
