import * as THREE from 'three';
import { direction, FOV, framesOf, isPortrait, LIMITS, solvePreset, type Pose, type Viewport } from './viewpoints';

/** Share of the remaining way covered per 1/60 s. */
const DAMPING = 0.08;
const MOVE_MS = 600;

const clonePose = (p: Pose): Pose => ({ ...p, target: p.target.clone() });
const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);

/** Viewer position: free orbit / zoom / pan with inertia, and animated presets. */
export class ViewRig {
  readonly camera = new THREE.PerspectiveCamera(FOV, 1, 5, 900);
  reducedMotion = false;
  /** Called with an index into PRESETS when the preset shown changes; null once the user moved away from it. */
  onPreset: (i: number | null) => void = () => {};

  private vp: Viewport = { width: 1, height: 1, bottom: 0 };
  private pose: Pose = { az: 0, el: 50, dist: 120, target: new THREE.Vector3() };
  private goal: Pose = clonePose(this.pose);
  private move: { from: Pose; to: Pose; t: number; ms: number } | null = null;
  private preset: number | null = null;
  private step = 0;
  private moved = true;

  private readonly dir = new THREE.Vector3();
  private readonly ray = new THREE.Ray();
  private readonly hit = new THREE.Vector3();
  private readonly raycaster = new THREE.Raycaster();
  private readonly ndc = new THREE.Vector2();

  constructor(private readonly wake: () => void) {}

  get currentPreset() {
    return this.preset;
  }
  get presetStep() {
    return this.step;
  }
  get current(): Readonly<Pose> {
    return this.pose;
  }
  /** Where the running move ends. */
  get destination(): Readonly<Pose> {
    return this.goal;
  }
  get viewport(): Readonly<Viewport> {
    return this.vp;
  }

  /** A preset stays framed when the window or the bar changes size. */
  resize(vp: Viewport) {
    this.vp = vp;
    this.camera.aspect = vp.width / vp.height;
    if (this.preset !== null) {
      const to = solvePreset(this.preset, this.step, vp);
      if (this.move) {
        // Keep moving, towards the new frame
        this.move.to = to;
        this.goal = clonePose(to);
      } else this.jump(to);
    }
    this.moved = true;
    this.wake();
  }

  /** Go to a preset. Asking again for the one on screen steps through its closer frames unless `step` names one. */
  goTo(i: number, { animate = true, step, ms = MOVE_MS }: { animate?: boolean; step?: number; ms?: number } = {}) {
    this.step = step ?? (i === this.preset ? (this.step + 1) % framesOf(i, this.vp).length : 0);
    this.preset = i;
    this.onPreset(i);
    const to = solvePreset(i, this.step, this.vp);
    if (animate && !this.reducedMotion) this.animate(this.pose, to, ms);
    else this.jump(to);
    this.wake();
  }

  /** Go to a view that is not a preset and may lie outside the limits. */
  moveTo(pose: Pose, ms: number) {
    this.leavePreset();
    if (ms > 0 && !this.reducedMotion) this.animate(this.pose, pose, ms);
    else this.jump(pose);
    this.wake();
  }

  /** Freeze where we are: drops inertia and any running move. */
  stop() {
    if (this.move) this.leavePreset();
    this.move = null;
    this.goal = clonePose(this.pose);
  }

  rotate(dx: number, dy: number) {
    this.free();
    const perPx = 220 / this.vp.height;
    this.goal.az -= dx * perPx;
    this.goal.el = THREE.MathUtils.clamp(this.goal.el + dy * perPx, ...LIMITS.elevation);
    this.wake();
  }

  /** Slide along the desk so that the point under the cursor follows it. */
  pan(dx: number, dy: number) {
    this.free();
    const g = this.goal;
    const perPx = (2 * g.dist * Math.tan(THREE.MathUtils.degToRad(FOV / 2))) / this.vp.height;
    const az = THREE.MathUtils.degToRad(g.az);
    const el = THREE.MathUtils.degToRad(g.el);
    const x = -dx * perPx;
    const z = (-dy * perPx) / Math.max(0.35, Math.sin(el));
    g.target.x += x * Math.cos(az) + z * Math.sin(az);
    g.target.z += -x * Math.sin(az) + z * Math.cos(az);
    LIMITS.target.clampPoint(g.target, g.target);
    this.wake();
  }

  /** Scale the distance, keeping the desk point under the given client position in place. */
  zoom(scale: number, clientX: number, clientY: number) {
    this.free();
    const g = this.goal;
    const [min, max] = LIMITS.distance;
    const dist = THREE.MathUtils.clamp(g.dist * scale, min, isPortrait(this.vp) ? LIMITS.distancePortrait : max);
    const applied = dist / g.dist;
    g.dist = dist;
    this.rayAt(clientX, clientY, this.raycaster);
    const { origin, direction: d } = this.raycaster.ray;
    const t = (g.target.y - origin.y) / d.y;
    if (t > 0 && t < 600) {
      LIMITS.target.clampPoint(this.hit.copy(d).multiplyScalar(t).add(origin), this.hit);
      g.target.x += (this.hit.x - g.target.x) * (1 - applied);
      g.target.z += (this.hit.z - g.target.z) * (1 - applied);
      LIMITS.target.clampPoint(g.target, g.target);
    }
    this.wake();
  }

  rayAt(clientX: number, clientY: number, out: THREE.Raycaster) {
    this.ndc.set((clientX / this.vp.width) * 2 - 1, 1 - (clientY / this.vp.height) * 2);
    out.setFromCamera(this.ndc, this.camera);
    return out;
  }

  /** World point to client px. Returns null behind the viewer. `settled`: as seen once the running move has ended. */
  toScreen(p: THREE.Vector3, settled = false): { x: number; y: number } | null {
    if (settled) this.apply(this.goal);
    this.hit.copy(p).project(this.camera);
    if (settled) this.apply(this.pose);
    if (this.hit.z > 1) return null;
    return { x: ((this.hit.x + 1) / 2) * this.vp.width, y: ((1 - this.hit.y) / 2) * this.vp.height };
  }

  /** px per world unit at the target. */
  get pixelsPerUnit() {
    return this.vp.height / (2 * this.pose.dist * Math.tan(THREE.MathUtils.degToRad(FOV / 2)));
  }

  update(dt: number): { changed: boolean; active: boolean } {
    let changed = this.moved;
    let settling = false;
    this.moved = false;
    if (this.move) {
      const m = this.move;
      m.t = Math.min(1, m.t + (dt * 1000) / m.ms);
      const k = easeInOut(m.t);
      const { from, to } = m;
      this.pose.az = from.az + (to.az - from.az) * k;
      this.pose.el = from.el + (to.el - from.el) * k;
      this.pose.dist = from.dist * (to.dist / from.dist) ** k;
      // In step with the distance: otherwise the start of a long pull back would race sideways
      const span = to.dist - from.dist;
      this.pose.target.lerpVectors(from.target, to.target, Math.abs(span) > 0.01 ? (this.pose.dist - from.dist) / span : k);
      if (m.t === 1) this.move = null;
      changed = true;
    } else {
      const { pose, goal } = this;
      const rest =
        Math.abs(goal.az - pose.az) + Math.abs(goal.el - pose.el) + Math.abs(goal.dist - pose.dist) + goal.target.distanceTo(pose.target);
      if (rest > 0) {
        // Below a hundredth of a unit the rest of the way is invisible
        if (rest < 0.01 || this.reducedMotion) this.pose = clonePose(goal);
        else {
          const k = 1 - (1 - DAMPING) ** (dt * 60);
          pose.az += (goal.az - pose.az) * k;
          pose.el += (goal.el - pose.el) * k;
          pose.dist += (goal.dist - pose.dist) * k;
          pose.target.lerp(goal.target, k);
          settling = true;
        }
        changed = true;
      }
    }
    if (changed) this.apply(this.pose);
    return { changed, active: this.move !== null || settling };
  }

  private free() {
    if (this.move) this.stop();
    this.leavePreset();
  }

  private leavePreset() {
    if (this.preset === null) return;
    this.preset = null;
    this.onPreset(null);
  }

  private animate(from: Pose, to: Pose, ms: number) {
    from = clonePose(from);
    // The short way round, ending on the preset's own angle
    from.az = to.az + THREE.MathUtils.euclideanModulo(from.az - to.az + 180, 360) - 180;
    this.goal = clonePose(to);
    this.move = { from, to: clonePose(to), t: 0, ms };
  }

  private jump(to: Pose) {
    this.move = null;
    this.pose = clonePose(to);
    this.goal = clonePose(to);
    this.moved = true;
  }

  private apply(pose: Pose) {
    const { camera, dir, ray } = this;
    direction(pose.az, pose.el, dir);
    camera.position.copy(pose.target).addScaledVector(dir, pose.dist);
    if (LIMITS.keepOut.containsPoint(camera.position)) {
      // Back out along the line of sight: enter the box from outside, towards the target
      ray.origin.copy(pose.target).addScaledVector(dir, 200);
      ray.direction.copy(dir).negate();
      ray.intersectBox(LIMITS.keepOut, camera.position);
    }
    camera.lookAt(pose.target);
    // Tight depth range keeps thin prints and lamps from flickering
    camera.near = Math.max(pose.dist < LIMITS.distance[0] ? 3 : 4, pose.dist - 95);
    camera.far = Math.max(420, pose.dist * 2.8);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
  }
}
