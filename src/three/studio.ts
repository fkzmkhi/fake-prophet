import * as THREE from 'three';
import { POWER } from './layout';
import { canvasTexture, createCanvas } from './parts/common';
import { SYNTH_UNIT } from './parts/units';

/** Desk, daylight and background the synth stands in. */
export interface Studio {
  background: THREE.Color;
  /** PMREM texture; use together with environmentIntensity. */
  environment: THREE.Texture;
  environmentIntensity: number;
  fog: THREE.Fog;
  /** Desk and lights. */
  root: THREE.Group;
  /** Put all of the above into a scene. */
  attach(scene: THREE.Scene): void;
  /** Call when the camera distance changes: pushes the fog back for far (portrait) views. */
  setViewDistance(distance: number): void;
  /** 1 = the normal room, 0 = dim, with one light grazing the power button (start screen). */
  setDaylight(amount: number): void;
  /** Something that casts a shadow has moved. */
  refreshShadows(): void;
  /** Shadow map size, 2048 by default. Lower it when rendering is slow. */
  setShadowSize(px: number): void;
  dispose(): void;
}

const BACKGROUND = '#b9b4ab';
/** Share of the normal light left on the start screen. */
const DIM = { lights: 0.3, environment: 0.55 / 0.85, background: 0.5 };
const DESK_RADIUS = 1400;
const DESK_TILE = 89; // cm covered by one texture repeat

function createEnvironment(renderer: THREE.WebGLRenderer) {
  const room = new THREE.Scene();
  const add = (geometry: THREE.BufferGeometry, color: string, intensity: number, side: THREE.Side) => {
    const mesh = new THREE.Mesh(
      geometry,
      new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity), side }),
    );
    room.add(mesh);
    return mesh;
  };
  const panel = (w: number, h: number, color: string, intensity: number, x: number, y: number, z: number) => {
    const m = add(new THREE.PlaneGeometry(w, h), color, intensity, THREE.DoubleSide);
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
  };
  add(new THREE.BoxGeometry(20, 12, 20), '#a09c96', 0.9, THREE.BackSide);
  panel(7, 3, '#fff6ea', 9, -5, 5.5, -4); // window
  panel(3, 5, '#dfe9ff', 4, 8, 3, 2);
  panel(8, 1.2, '#ffffff', 3, 0, 5.8, 5);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = pmrem.fromScene(room, 0.03);
  pmrem.dispose();
  for (const o of room.children as THREE.Mesh<THREE.BufferGeometry, THREE.Material>[]) {
    o.geometry.dispose();
    o.material.dispose();
  }
  return target;
}

function createDesk(maxAnisotropy: number) {
  const { canvas, ctx } = createCanvas(1024, 1024);
  ctx.fillStyle = '#a8a198';
  ctx.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 26000; i++) {
    ctx.fillStyle = Math.random() < 0.5 ? 'rgba(255,248,235,.05)' : 'rgba(60,45,30,.05)';
    const x = Math.random() * 1024;
    const w = 1 + Math.random() * 26;
    const y = Math.random() * 1024;
    ctx.fillRect(x, y, w, 1);
    if (x + w > 1024) ctx.fillRect(x - 1024, y, w, 1); // tiles without a seam
  }
  const map = canvasTexture(canvas, maxAnisotropy);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.setScalar((2 * DESK_RADIUS) / DESK_TILE);
  const desk = new THREE.Mesh(
    new THREE.CircleGeometry(DESK_RADIUS, 64),
    new THREE.MeshStandardMaterial({ map, roughness: 0.82 }),
  );
  desk.rotation.x = -Math.PI / 2;
  desk.receiveShadow = true;
  desk.name = 'desk';
  return desk;
}

/** Grazes the power button in the close-up. Stays in the scene at intensity 0: changing the number of lights recompiles every material. */
function createButtonLight() {
  const at = (dx: number, dy: number, z: number) => new THREE.Vector3(POWER.x + dx, POWER.y + dy, z).applyMatrix4(SYNTH_UNIT.matrix);
  const spot = new THREE.SpotLight('#fff3e4', 0, 0, THREE.MathUtils.degToRad(24), 1, 2);
  spot.position.copy(at(-11, 9, 9));
  spot.target.position.copy(at(0.2, -0.3, 0));
  spot.castShadow = true;
  spot.shadow.mapSize.set(1024, 1024);
  Object.assign(spot.shadow.camera, { near: 4, far: 40 });
  spot.shadow.radius = 6;
  spot.shadow.bias = -0.0006;
  spot.shadow.normalBias = 0.01;
  spot.shadow.autoUpdate = false;
  spot.shadow.needsUpdate = true;
  return spot;
}
const BUTTON_LIGHT = 1500;

/**
 * Also sets the renderer's tone mapping and shadow mode. Shadows are static:
 * call `refreshShadows()` whenever Hardware.update() reports `shadow`.
 */
export function createStudio(renderer: THREE.WebGLRenderer): Studio {
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;

  const background = new THREE.Color(BACKGROUND);
  const fog = new THREE.Fog(background.clone(), 170, 330);
  const env = createEnvironment(renderer);
  const environmentIntensity = 0.85;

  const key = new THREE.DirectionalLight('#fff4e6', 2.1);
  key.position.set(-55, 90, -33);
  key.target.position.set(0, 4, -8);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -52, right: 52, top: 50, bottom: -50, near: 20, far: 220 });
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.06;
  key.shadow.radius = 5;
  const fill = new THREE.DirectionalLight('#eaf0ff', 1.3); // keeps the front rail from going black
  fill.position.set(40, 18, 90);
  // Low from behind: lights the connectors without touching the panel or the keys
  const rear = new THREE.DirectionalLight('#eaf0ff', 1.2);
  rear.position.set(-30, 14, -90);

  const desk = createDesk(renderer.capabilities.getMaxAnisotropy());
  const root = new THREE.Group();
  root.name = 'studio';
  root.add(desk, key, key.target, fill, fill.target, rear, rear.target);
  const spot = createButtonLight();
  root.add(spot, spot.target);
  const lights = [key, fill, rear].map((light) => ({ light, full: light.intensity }));
  const daylight = new THREE.Color(BACKGROUND);
  let scene: THREE.Scene | null = null;

  return {
    background,
    environment: env.texture,
    environmentIntensity,
    fog,
    root,
    attach(to) {
      scene = to;
      scene.background = background;
      scene.environment = env.texture;
      scene.environmentIntensity = environmentIntensity;
      scene.fog = fog;
      scene.add(root);
    },
    setViewDistance(distance) {
      fog.near = Math.max(170, distance * 1.3);
      fog.far = Math.max(330, distance * 2.6);
    },
    setDaylight(amount) {
      const share = (dim: number) => dim + (1 - dim) * amount;
      for (const { light, full } of lights) light.intensity = full * share(DIM.lights);
      spot.intensity = BUTTON_LIGHT * (1 - amount);
      if (scene) scene.environmentIntensity = environmentIntensity * share(DIM.environment);
      background.copy(daylight).multiplyScalar(share(DIM.background));
      fog.color.copy(background);
    },
    refreshShadows() {
      renderer.shadowMap.needsUpdate = true;
      if (spot.intensity > 0) spot.shadow.needsUpdate = true;
    },
    setShadowSize(px) {
      if (key.shadow.mapSize.x === px) return;
      key.shadow.mapSize.set(px, px);
      key.shadow.map?.dispose();
      key.shadow.map = null;
      renderer.shadowMap.needsUpdate = true;
    },
    dispose() {
      root.removeFromParent();
      env.dispose();
      desk.geometry.dispose();
      desk.material.map?.dispose();
      desk.material.dispose();
      key.dispose();
      fill.dispose();
      rear.dispose();
      spot.dispose();
    },
  };
}
