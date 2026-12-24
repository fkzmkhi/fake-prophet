import type { Stage } from './three';
import type { SynthUi } from './ui/synth-ui';

type Mode = '2d' | '3d';
const STORAGE_KEY = 'fk6-view';

const load3d = () => import('./three');

function initialMode(): Mode {
  const asked = new URLSearchParams(location.search).get('view');
  if (asked === '2d' || asked === '3d') return asked;
  try {
    return localStorage.getItem(STORAGE_KEY) === '2d' ? '2d' : '3d';
  } catch {
    return '3d'; // storage blocked
  }
}

function remember(mode: Mode) {
  try {
    localStorage.setItem(STORAGE_KEY, mode);
  } catch {
    // storage blocked: the choice lasts for this visit only
  }
}

export interface ViewDom {
  toolbar: HTMLElement;
  help: HTMLElement;
}

/**
 * Switches between the 2D panel and the 3D view. The 2D panel always exists and works; in 3D it stays
 * in the page unseen so that keyboard and screen reader users keep the same controls.
 */
export class ViewSwitch {
  readonly startsIn3d = initialMode() === '3d';
  private stage: Stage | null = null;
  private powered = false;
  private ui!: SynthUi;
  private toolbar!: HTMLElement;
  /** Marks the toolbar's place in the 2D panel while the 3D view borrows it. */
  private readonly toolbarHome = document.createComment('toolbar');
  private readonly note = document.createElement('span');
  private readonly button = document.createElement('button');

  constructor() {
    document.body.classList.toggle('starts-3d', this.startsIn3d);
    // Fetched while the start screen is up; a failure is reported when the view is needed
    if (this.startsIn3d) load3d().catch(() => {});
  }

  /** Resolves once the chosen view is on screen, showing the synth switched off. */
  async mount(ui: SynthUi, { toolbar, help }: ViewDom) {
    this.ui = ui;
    this.toolbar = toolbar;
    toolbar.before(this.toolbarHome);
    const foot = document.createElement('div');
    foot.className = 'foot';
    this.note.className = 'view-note';
    this.note.setAttribute('role', 'status');
    this.button.type = 'button';
    this.button.className = 'led-btn';
    this.button.textContent = '3D';
    this.button.setAttribute('aria-label', '3D表示に切り替え');
    this.button.addEventListener('click', async () => {
      if (!(await this.enter3d())) return;
      remember('3d');
      this.stage?.el.querySelector<HTMLElement>('[data-to-2d]')?.focus();
    });
    help.replaceWith(foot);
    foot.append(help, this.note, this.button);
    if (this.startsIn3d) await this.enter3d();
    document.body.classList.remove('starts-3d');
  }

  setPowered(on: boolean) {
    this.powered = on;
    this.stage?.setPowered(on, this.is3d);
  }

  get is3d() {
    return document.body.classList.contains('in-3d');
  }

  /** Mouse and keyboard focus on the start screen. */
  get standby() {
    return this.stage?.standby;
  }

  private async enter3d(): Promise<boolean> {
    this.note.textContent = '';
    const fresh = !this.stage;
    this.button.disabled = true;
    try {
      this.stage ??= await this.create();
    } catch (err) {
      console.warn('3D view unavailable:', err);
      this.note.textContent =
        (err as Error).name === 'NoWebGL'
          ? 'このブラウザではWebGLが使えないため、2Dで表示しています。'
          : '3D表示を読み込めなかったため、2Dで表示しています。';
      return false;
    } finally {
      this.button.disabled = false;
    }
    this.ui.keyboard.releaseAll();
    document.body.classList.add('in-3d');
    document.body.append(this.stage.el);
    this.stage.show(this.toolbar);
    if (fresh && this.powered) this.stage.setPowered(true, false);
    return true;
  }

  private async create() {
    const { createStage } = await load3d();
    return createStage(this.ui, {
      on2d: () => {
        this.enter2d();
        remember('2d');
      },
      onLost: () => {
        const lost = this.stage;
        if (!lost) return;
        this.stage = null;
        if (lost.el.isConnected) {
          this.enter2d();
          this.note.textContent = '3Dの描画が停止したため、2Dに切り替えました。';
        }
        lost.dispose();
      },
    });
  }

  private enter2d() {
    this.stage?.hide();
    this.toolbarHome.after(this.toolbar);
    document.querySelector('.stage')?.remove();
    document.body.classList.remove('in-3d');
    this.button.focus({ preventScroll: true });
  }
}
