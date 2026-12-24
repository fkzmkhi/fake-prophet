// 3D レイアウト(本体 + シーケンサー機)。design-work/gen2.mjs で生成・検証済み(手で直したら検証をやり直すこと)。
// 単位 cm。パネルローカル: 原点=パネル表面の中央, +x=右, +y=奥(画面上), +z=表面の外向き法線。
// パネル Group: position=(0, PANEL.originY, PANEL.originZ), rotation.x = -(90 - tiltDeg) 度。
// ワールド: 原点=机の上, +y=上, +z=手前。

import { BRAND } from '../brand';

export type KnobSize = 'sm' | 'md' | 'lg';
export type LedColor = 'blue' | 'red' | 'amber';
export interface SectionRect { id: string; title: string; x: number; y: number; w: number; h: number }
export interface Rect { x: number; y: number; w: number; h: number }
export interface KnobPlacement { section: string; kind: 'knob'; x: number; y: number; size: KnobSize; ticks: number; label: string }
export interface ButtonPlacement { section: string; kind: 'button'; x: number; y: number; color: LedColor; momentary: boolean; label: string; /** 大型キャップ(PART.buttonLg) */ cap?: 'lg' }
/** x,y は見出し文字の左端。options の x,y は LED 中心、hit は項目の当たり判定(中心基準の矩形) */
export interface SelectPlacement {
  section: string; kind: 'select'; x: number; y: number; label: string;
  options: readonly { value: string | number; text: string; x: number; y: number; hit: Rect }[];
  /** ある場合は小さな LED ではなく、この大きさのパッドを options の x,y を中心に置く(PART.pad) */
  pad?: { w: number; h: number };
}
export interface WindowPlacement {
  section: string; kind: 'window'; x: number; y: number; w: number; h: number;
  cols?: number; rows?: number; padX?: number; padY?: number;
}
export type Placement = KnobPlacement | ButtonPlacement | SelectPlacement | WindowPlacement;
export interface PrintText {
  text: string; x: number; y: number; size: number; weight: number; track: number;
  align: 'left' | 'center'; color: 'cream' | 'creamDim' | 'ink' | 'inkDim';
  /** seqSlot の何番目のパッド名か。実際のデモ名で text を差し替え、幅 PART.pad.nameW を超えたら縮める */
  slot?: number;
}
export type PrintLine = readonly [number, number, number, number];

/** 傾いた操作面。Group: position=(x, originY, originZ), rotation.x = -(90 - tiltDeg) 度 */
export interface PanelPlane {
  x: number; w: number; h: number; tiltDeg: number; thickness: number;
  frontEdgeY: number; frontEdgeZ: number; originY: number; originZ: number;
}
/** 機材1台ぶんの操作面 */
export interface Device {
  id: 'synth' | 'seq'; panel: PanelPlane;
  sections: readonly SectionRect[]; controls: Record<string, Placement>;
  prints: readonly PrintText[]; printLines: readonly PrintLine[];
}

/** 筐体(ワールド) */
export const BODY = { innerW: 62, woodT: 2.2, totalW: 66.4, footH: 0.8, frontZ: 20.6, backZ: -18.6 } as const;

/** 操作パネル。手前の縁が低く奥が高い */
export const PANEL = {
  x: 0, w: 62, h: 24.2, tiltDeg: 14, thickness: 0.3, frontEdgeY: 7.2, frontEdgeZ: 5.2,
  originY: 7.2 + (24.2 / 2) * Math.sin((14 * Math.PI) / 180),
  originZ: 5.2 - (24.2 / 2) * Math.cos((14 * Math.PI) / 180),
} as const;

/** 鍵盤(ワールド)。C3(48)〜C6(84) 37鍵、白鍵22。x0=最初の白鍵の左端 */
export const KEYBED = {
  low: 48, count: 37, whiteCount: 22, x0: -21.7, pitch: 2.35,
  whiteW: 2.25, whiteTopY: 5.8, whiteH: 2, backZ: 6.2, frontZ: 19.6,
  blackW: 1.3, blackTopW: 1.0, blackLen: 8.6, blackH: 1.1,
  /** 鍵の回転軸。鍵盤下に隠れた奥側 */
  pivotY: 4.8, pivotZ: 0, whitePressDeg: 2.4, blackPressDeg: 2.8,
} as const;
/** 黒鍵中心 x のずれ(音名 pc → 直前の白鍵との境界からの cm) */
export const BLACK_OFFSET: Readonly<Record<number, number>> = { 1: -0.18, 3: 0.18, 6: -0.24, 8: 0, 10: 0.24 };

/** 鍵盤灯。パネル手前の水平な帯(y=7.2, z=5.2〜6.2)に鍵ごと1個。x は各鍵の中心(白黒とも同寸) */
export const KEY_LAMP = { y: 7.22, z: 5.72, w: 0.8, d: 0.24, h: 0.06, whiteXShift: 0 } as const;
/** 鍵盤上の音階ドット(直径)。z は白鍵/黒鍵の上面での位置 */
export const SCALE_DOT = { r: 0.16, whiteZ: 17.4, blackZ: 13.6 } as const;
/** C の音名印字 */
export const KEY_NAME = { size: 0.62, z: 18.5, color: '#6f6a60' } as const;

/** 左の頬(上面 y の水平板) */
export const CHEEK = { x: -26.4, y: 6, z: 13.4, w: 9.2, d: 14.4 } as const;
export const WHEELS = {
  wheelPitch: { x: -28.4, z: 12.6, label: 'PITCH', labelZ: 17.4 },
  wheelMod: { x: -24.6, z: 12.6, label: 'MOD', labelZ: 17.4 },
  /** axisY=回転軸の高さ。頂点は上面から 1.2 出る。throwDeg=中央から片側の回転量(Mod は -throw..+throw) */
  radius: 3.4, width: 1.5, axisY: 3.8, slotW: 1.9, slotLen: 6.4, throwDeg: 45, labelSize: 0.55,
} as const;

export const PART = {
  knob: {
    sm: { r: 0.78, h: 1.1 }, md: { r: 0.95, h: 1.25 }, lg: { r: 1.3, h: 1.25 },
    /** 目盛はノブ半径からの内側/外側 */
    tickIn: 0.14, tickOut: 0.32, tickW: 0.05, sweepDeg: 270, hitScale: 1.3,
  },
  /** hit は中心基準。hitDy は手前方向へのずれ(ラベルも押せる) */
  button: { w: 1.1, d: 0.6, h: 0.38, press: 0.16, ledW: 0.5, ledD: 0.13, ledDy: 0.13, hitW: 1.5, hitD: 1.35, hitDy: -0.225 },
  buttonLg: { w: 2.6, d: 0.95, h: 0.42, press: 0.16, ledW: 1.2, ledD: 0.14, ledDy: 0.22, hitW: 3.6, hitD: 1.9, hitDy: -0.35 },
  /** 明るい筐体で LED の下に敷く黒い座(シーケンサー機のみ) */
  bezel: { r: 0.24, h: 0.03 },
  /** スロット選択パッド。ledDy は奥方向へのずれ */
  pad: { h: 0.45, press: 0.14, radius: 0.16, ledW: 2.2, ledD: 0.16, ledDy: 0.45, nameW: 4.1 },
  selectLed: { r: 0.14, h: 0.08 },
} as const;

// ================================================================ 本体
export const SECTIONS: readonly SectionRect[] = [
  {"id":"header","title":"","x":0,"y":9.95,"w":61,"h":3.5},
  {"id":"voice","title":"VOICE","x":-23.613,"y":5.775,"w":13.775,"h":4.45},
  {"id":"osc1","title":"OSCILLATOR 1","x":-9.438,"y":5.775,"w":14.175,"h":4.45},
  {"id":"osc2","title":"OSCILLATOR 2","x":7.038,"y":5.775,"w":18.375,"h":4.45},
  {"id":"mixer","title":"MIXER","x":23.462,"y":5.775,"w":14.075,"h":4.45},
  {"id":"lpf","title":"LOW-PASS FILTER","x":-20.988,"y":1.125,"w":19.025,"h":4.45},
  {"id":"hpf","title":"HIGH-PASS FILTER","x":-5.563,"y":1.125,"w":11.425,"h":4.45},
  {"id":"filterEnv","title":"FILTER ENVELOPE","x":7.063,"y":1.125,"w":13.425,"h":4.45},
  {"id":"ampEnv","title":"AMPLIFIER ENVELOPE","x":22.237,"y":1.125,"w":16.525,"h":4.45},
  {"id":"lfo","title":"LFO","x":-19.833,"y":-3.85,"w":21.333,"h":5.1},
  {"id":"polyMod","title":"POLY MOD","x":-2.1,"y":-3.85,"w":13.733,"h":5.1},
  {"id":"chord","title":"CHORD","x":17.733,"y":-3.85,"w":25.533,"h":5.1},
  {"id":"effects","title":"EFFECTS","x":-13.25,"y":-9.15,"w":34.5,"h":5.1},
  {"id":"arp","title":"ARPEGGIATOR","x":17.35,"y":-9.15,"w":26.3,"h":5.1},
];

export const CONTROLS: Record<string, Placement> = {
  "display": {"section":"header","kind":"window","x":0,"y":10.02,"w":26,"h":2.5},
  "hold": {"section":"header","kind":"button","x":21.2,"y":10.2,"color":"blue","momentary":false,"label":"HOLD"},
  "master": {"section":"header","kind":"knob","x":26.6,"y":10.04,"size":"lg","ticks":11,"label":"MASTER"},
  "unison": {"section":"voice","kind":"button","x":-28.313,"y":6.55,"color":"blue","momentary":false,"label":"UNISON"},
  "glideOn": {"section":"voice","kind":"button","x":-28.313,"y":4.95,"color":"blue","momentary":false,"label":"GLIDE"},
  "unisonDetune": {"section":"voice","kind":"knob","x":-25.113,"y":5.45,"size":"sm","ticks":11,"label":"DETUNE"},
  "glideRate": {"section":"voice","kind":"knob","x":-22.212,"y":5.45,"size":"sm","ticks":11,"label":"GLIDE"},
  "slop": {"section":"voice","kind":"knob","x":-19.313,"y":5.45,"size":"sm","ticks":11,"label":"SLOP"},
  "osc1Freq": {"section":"osc1","kind":"knob","x":-14.238,"y":5.45,"size":"md","ticks":11,"label":"FREQ"},
  "osc1Shape": {"section":"osc1","kind":"knob","x":-11.038,"y":5.45,"size":"md","ticks":11,"label":"SHAPE"},
  "osc1Pw": {"section":"osc1","kind":"knob","x":-7.837,"y":5.45,"size":"md","ticks":11,"label":"PULSE W"},
  "osc1Sync": {"section":"osc1","kind":"button","x":-4.738,"y":5.75,"color":"blue","momentary":false,"label":"SYNC"},
  "osc2Freq": {"section":"osc2","kind":"knob","x":0.137,"y":5.45,"size":"md","ticks":11,"label":"FREQ"},
  "osc2Fine": {"section":"osc2","kind":"knob","x":3.337,"y":5.45,"size":"md","ticks":11,"label":"FINE"},
  "osc2Shape": {"section":"osc2","kind":"knob","x":6.538,"y":5.45,"size":"md","ticks":11,"label":"SHAPE"},
  "osc2Pw": {"section":"osc2","kind":"knob","x":9.737,"y":5.45,"size":"md","ticks":11,"label":"PULSE W"},
  "osc2LowFreq": {"section":"osc2","kind":"button","x":13.438,"y":6.55,"color":"blue","momentary":false,"label":"LOW FREQ"},
  "osc2KeyTrack": {"section":"osc2","kind":"button","x":13.438,"y":4.95,"color":"blue","momentary":false,"label":"KEY TRACK"},
  "mixOsc1": {"section":"mixer","kind":"knob","x":18.712,"y":5.45,"size":"md","ticks":11,"label":"OSC 1"},
  "mixOsc2": {"section":"mixer","kind":"knob","x":21.813,"y":5.45,"size":"md","ticks":11,"label":"OSC 2"},
  "mixSub": {"section":"mixer","kind":"knob","x":24.913,"y":5.45,"size":"md","ticks":11,"label":"SUB OSC"},
  "mixNoise": {"section":"mixer","kind":"knob","x":28.013,"y":5.45,"size":"md","ticks":11,"label":"NOISE"},
  "lpfCutoff": {"section":"lpf","kind":"knob","x":-27.988,"y":0.8,"size":"lg","ticks":11,"label":"CUTOFF"},
  "lpfRes": {"section":"lpf","kind":"knob","x":-24.288,"y":0.8,"size":"md","ticks":11,"label":"RESONANCE"},
  "lpfEnvAmt": {"section":"lpf","kind":"knob","x":-20.887,"y":0.8,"size":"md","ticks":11,"label":"ENV AMT"},
  "lpfVelocity": {"section":"lpf","kind":"button","x":-17.587,"y":1.1,"color":"blue","momentary":false,"label":"VELOCITY"},
  "lpfKeyTrack": {"section":"lpf","kind":"select","x":-15.387,"y":2.1,"label":"KEY AMT","options":[{"value":"off","text":"OFF","x":-15.227,"y":1.36,"hit":{"x":-13.988,"y":1.36,"w":2.8,"h":0.7}},{"value":"half","text":"HALF","x":-15.227,"y":0.66,"hit":{"x":-13.988,"y":0.66,"w":2.8,"h":0.7}},{"value":"full","text":"FULL","x":-15.227,"y":-0.04,"hit":{"x":-13.988,"y":-0.04,"w":2.8,"h":0.7}}]},
  "hpfCutoff": {"section":"hpf","kind":"knob","x":-8.963,"y":0.8,"size":"md","ticks":11,"label":"CUTOFF"},
  "hpfRes": {"section":"hpf","kind":"knob","x":-5.563,"y":0.8,"size":"md","ticks":11,"label":"RESONANCE"},
  "hpfEnvAmt": {"section":"hpf","kind":"knob","x":-2.163,"y":0.8,"size":"md","ticks":11,"label":"ENV AMT"},
  "fAttack": {"section":"filterEnv","kind":"knob","x":2.563,"y":0.8,"size":"md","ticks":11,"label":"ATTACK"},
  "fDecay": {"section":"filterEnv","kind":"knob","x":5.563,"y":0.8,"size":"md","ticks":11,"label":"DECAY"},
  "fSustain": {"section":"filterEnv","kind":"knob","x":8.563,"y":0.8,"size":"md","ticks":11,"label":"SUSTAIN"},
  "fRelease": {"section":"filterEnv","kind":"knob","x":11.563,"y":0.8,"size":"md","ticks":11,"label":"RELEASE"},
  "aAttack": {"section":"ampEnv","kind":"knob","x":16.188,"y":0.8,"size":"md","ticks":11,"label":"ATTACK"},
  "aDecay": {"section":"ampEnv","kind":"knob","x":19.188,"y":0.8,"size":"md","ticks":11,"label":"DECAY"},
  "aSustain": {"section":"ampEnv","kind":"knob","x":22.188,"y":0.8,"size":"md","ticks":11,"label":"SUSTAIN"},
  "aRelease": {"section":"ampEnv","kind":"knob","x":25.188,"y":0.8,"size":"md","ticks":11,"label":"RELEASE"},
  "aVelocity": {"section":"ampEnv","kind":"button","x":28.087,"y":1.1,"color":"blue","momentary":false,"label":"VELOCITY"},
  "lfoFreq": {"section":"lfo","kind":"knob","x":-28.433,"y":-4.05,"size":"md","ticks":11,"label":"FREQUENCY"},
  "lfoAmt": {"section":"lfo","kind":"knob","x":-25.133,"y":-4.05,"size":"md","ticks":11,"label":"INIT AMT"},
  "lfoShape": {"section":"lfo","kind":"select","x":-23.333,"y":-2.5,"label":"SHAPE","options":[{"value":"tri","text":"TRI","x":-23.173,"y":-3.24,"hit":{"x":-21.833,"y":-3.24,"w":3,"h":0.7}},{"value":"revsaw","text":"REV SAW","x":-23.173,"y":-3.94,"hit":{"x":-21.833,"y":-3.94,"w":3,"h":0.7}},{"value":"saw","text":"SAW","x":-23.173,"y":-4.64,"hit":{"x":-21.833,"y":-4.64,"w":3,"h":0.7}},{"value":"square","text":"SQUARE","x":-23.173,"y":-5.34,"hit":{"x":-21.833,"y":-5.34,"w":3,"h":0.7}},{"value":"random","text":"RANDOM","x":-23.173,"y":-6.04,"hit":{"x":-21.833,"y":-6.04,"w":3,"h":0.7}}]},
  "lfoOsc1": {"section":"lfo","kind":"button","x":-18.233,"y":-3.35,"color":"blue","momentary":false,"label":"OSC1 FREQ"},
  "lfoOsc2": {"section":"lfo","kind":"button","x":-14.833,"y":-3.35,"color":"blue","momentary":false,"label":"OSC2 FREQ"},
  "lfoPw": {"section":"lfo","kind":"button","x":-11.433,"y":-3.35,"color":"blue","momentary":false,"label":"PULSE W"},
  "lfoLpf": {"section":"lfo","kind":"button","x":-18.233,"y":-5.05,"color":"blue","momentary":false,"label":"LOW-PASS"},
  "lfoHpf": {"section":"lfo","kind":"button","x":-14.833,"y":-5.05,"color":"blue","momentary":false,"label":"HIGH-PASS"},
  "lfoAmp": {"section":"lfo","kind":"button","x":-11.433,"y":-5.05,"color":"blue","momentary":false,"label":"AMP"},
  "pmFEnvAmt": {"section":"polyMod","kind":"knob","x":-7.2,"y":-4.05,"size":"md","ticks":11,"label":"FILT ENV"},
  "pmOsc2Amt": {"section":"polyMod","kind":"knob","x":-4.4,"y":-4.05,"size":"md","ticks":11,"label":"OSC 2"},
  "pmOsc1Freq": {"section":"polyMod","kind":"button","x":-1.2,"y":-3.35,"color":"blue","momentary":false,"label":"OSC1 FREQ"},
  "pmOsc1Shape": {"section":"polyMod","kind":"button","x":2.5,"y":-3.35,"color":"blue","momentary":false,"label":"OSC1 SHAPE"},
  "pmLpf": {"section":"polyMod","kind":"button","x":-1.2,"y":-5.05,"color":"blue","momentary":false,"label":"LOW-PASS"},
  "pmHpf": {"section":"polyMod","kind":"button","x":2.5,"y":-5.05,"color":"blue","momentary":false,"label":"HIGH-PASS"},
  "chordOn": {"section":"chord","kind":"button","x":7.233,"y":-3.75,"color":"blue","momentary":false,"label":"CHORD ON"},
  "chordType": {"section":"chord","kind":"select","x":9.833,"y":-2.65,"label":"TYPE","options":[{"value":"scale","text":"SCALE","x":9.993,"y":-3.39,"hit":{"x":11.533,"y":-3.39,"w":3.4,"h":1.15}},{"value":"maj","text":"MAJ","x":13.493,"y":-3.39,"hit":{"x":15.033,"y":-3.39,"w":3.4,"h":1.15}},{"value":"min","text":"MIN","x":16.993,"y":-3.39,"hit":{"x":18.533,"y":-3.39,"w":3.4,"h":1.15}},{"value":"7th","text":"7TH","x":20.493,"y":-3.39,"hit":{"x":22.033,"y":-3.39,"w":3.4,"h":1.15}},{"value":"maj7","text":"MAJ7","x":9.993,"y":-4.54,"hit":{"x":11.533,"y":-4.54,"w":3.4,"h":1.15}},{"value":"min7","text":"MIN7","x":13.493,"y":-4.54,"hit":{"x":15.033,"y":-4.54,"w":3.4,"h":1.15}},{"value":"sus4","text":"SUS4","x":16.993,"y":-4.54,"hit":{"x":18.533,"y":-4.54,"w":3.4,"h":1.15}},{"value":"add9","text":"ADD9","x":20.493,"y":-4.54,"hit":{"x":22.033,"y":-4.54,"w":3.4,"h":1.15}}]},
  "chordInv": {"section":"chord","kind":"knob","x":27.033,"y":-4.05,"size":"md","ticks":4,"label":"INVERSION"},
  "fxOn": {"section":"effects","kind":"button","x":-29.4,"y":-9.05,"color":"blue","momentary":false,"label":"ON"},
  "distortion": {"section":"effects","kind":"knob","x":-27.1,"y":-9.35,"size":"md","ticks":11,"label":"DISTORTION"},
  "fx1Type": {"section":"effects","kind":"select","x":-25.15,"y":-7.8,"label":"FX 1","options":[{"value":"off","text":"OFF","x":-24.99,"y":-8.54,"hit":{"x":-23.625,"y":-8.54,"w":3.05,"h":0.7}},{"value":"bbd","text":"BBD DLY","x":-21.84,"y":-8.54,"hit":{"x":-20.475,"y":-8.54,"w":3.05,"h":0.7}},{"value":"ddl","text":"DIG DLY","x":-24.99,"y":-9.24,"hit":{"x":-23.625,"y":-9.24,"w":3.05,"h":0.7}},{"value":"chorus","text":"CHORUS","x":-21.84,"y":-9.24,"hit":{"x":-20.475,"y":-9.24,"w":3.05,"h":0.7}},{"value":"phaser","text":"PHASER","x":-24.99,"y":-9.94,"hit":{"x":-23.625,"y":-9.94,"w":3.05,"h":0.7}},{"value":"ringmod","text":"RING MOD","x":-21.84,"y":-9.94,"hit":{"x":-20.475,"y":-9.94,"w":3.05,"h":0.7}},{"value":"hall","text":"HALL","x":-24.99,"y":-10.64,"hit":{"x":-23.625,"y":-10.64,"w":3.05,"h":0.7}},{"value":"room","text":"ROOM","x":-21.84,"y":-10.64,"hit":{"x":-20.475,"y":-10.64,"w":3.05,"h":0.7}},{"value":"plate","text":"PLATE","x":-24.99,"y":-11.34,"hit":{"x":-23.625,"y":-11.34,"w":3.05,"h":0.7}},{"value":"spring","text":"SPRING","x":-21.84,"y":-11.34,"hit":{"x":-20.475,"y":-11.34,"w":3.05,"h":0.7}}]},
  "fx1Mix": {"section":"effects","kind":"knob","x":-17.55,"y":-9.35,"size":"sm","ticks":11,"label":"MIX"},
  "fx1P1": {"section":"effects","kind":"knob","x":-14.87,"y":-9.35,"size":"sm","ticks":11,"label":"PARAM 1"},
  "fx1P2": {"section":"effects","kind":"knob","x":-12.19,"y":-9.35,"size":"sm","ticks":11,"label":"PARAM 2"},
  "fx2Type": {"section":"effects","kind":"select","x":-10.45,"y":-7.8,"label":"FX 2","options":[{"value":"off","text":"OFF","x":-10.29,"y":-8.54,"hit":{"x":-8.925,"y":-8.54,"w":3.05,"h":0.7}},{"value":"bbd","text":"BBD DLY","x":-7.14,"y":-8.54,"hit":{"x":-5.775,"y":-8.54,"w":3.05,"h":0.7}},{"value":"ddl","text":"DIG DLY","x":-10.29,"y":-9.24,"hit":{"x":-8.925,"y":-9.24,"w":3.05,"h":0.7}},{"value":"chorus","text":"CHORUS","x":-7.14,"y":-9.24,"hit":{"x":-5.775,"y":-9.24,"w":3.05,"h":0.7}},{"value":"phaser","text":"PHASER","x":-10.29,"y":-9.94,"hit":{"x":-8.925,"y":-9.94,"w":3.05,"h":0.7}},{"value":"ringmod","text":"RING MOD","x":-7.14,"y":-9.94,"hit":{"x":-5.775,"y":-9.94,"w":3.05,"h":0.7}},{"value":"hall","text":"HALL","x":-10.29,"y":-10.64,"hit":{"x":-8.925,"y":-10.64,"w":3.05,"h":0.7}},{"value":"room","text":"ROOM","x":-7.14,"y":-10.64,"hit":{"x":-5.775,"y":-10.64,"w":3.05,"h":0.7}},{"value":"plate","text":"PLATE","x":-10.29,"y":-11.34,"hit":{"x":-8.925,"y":-11.34,"w":3.05,"h":0.7}},{"value":"spring","text":"SPRING","x":-7.14,"y":-11.34,"hit":{"x":-5.775,"y":-11.34,"w":3.05,"h":0.7}}]},
  "fx2Mix": {"section":"effects","kind":"knob","x":-2.85,"y":-9.35,"size":"sm","ticks":11,"label":"MIX"},
  "fx2P1": {"section":"effects","kind":"knob","x":-0.17,"y":-9.35,"size":"sm","ticks":11,"label":"PARAM 1"},
  "fx2P2": {"section":"effects","kind":"knob","x":2.51,"y":-9.35,"size":"sm","ticks":11,"label":"PARAM 2"},
  "arpOn": {"section":"arp","kind":"button","x":6.1,"y":-9.05,"color":"blue","momentary":false,"label":"ARP ON"},
  "arpMode": {"section":"arp","kind":"select","x":8.5,"y":-7.8,"label":"MODE","options":[{"value":"up","text":"UP","x":8.66,"y":-8.54,"hit":{"x":10.25,"y":-8.54,"w":3.5,"h":0.7}},{"value":"down","text":"DOWN","x":8.66,"y":-9.24,"hit":{"x":10.25,"y":-9.24,"w":3.5,"h":0.7}},{"value":"updown","text":"UP+DOWN","x":8.66,"y":-9.94,"hit":{"x":10.25,"y":-9.94,"w":3.5,"h":0.7}},{"value":"random","text":"RANDOM","x":8.66,"y":-10.64,"hit":{"x":10.25,"y":-10.64,"w":3.5,"h":0.7}},{"value":"assign","text":"ASSIGN","x":8.66,"y":-11.34,"hit":{"x":10.25,"y":-11.34,"w":3.5,"h":0.7}}]},
  "arpRange": {"section":"arp","kind":"select","x":13.2,"y":-7.8,"label":"RANGE","options":[{"value":1,"text":"1 OCT","x":13.36,"y":-8.54,"hit":{"x":14.6,"y":-8.54,"w":2.8,"h":0.7}},{"value":2,"text":"2 OCT","x":13.36,"y":-9.24,"hit":{"x":14.6,"y":-9.24,"w":2.8,"h":0.7}},{"value":3,"text":"3 OCT","x":13.36,"y":-9.94,"hit":{"x":14.6,"y":-9.94,"w":2.8,"h":0.7}}]},
  "bpm": {"section":"arp","kind":"knob","x":18.9,"y":-9.35,"size":"md","ticks":11,"label":"BPM"},
  "timeDiv": {"section":"arp","kind":"select","x":22.5,"y":-7.8,"label":"TIME","options":[{"value":"1/4","text":"1/4","x":22.66,"y":-8.54,"hit":{"x":23.95,"y":-8.54,"w":2.9,"h":0.7}},{"value":"1/8","text":"1/8","x":25.66,"y":-8.54,"hit":{"x":26.95,"y":-8.54,"w":2.9,"h":0.7}},{"value":"1/8T","text":"1/8T","x":22.66,"y":-9.24,"hit":{"x":23.95,"y":-9.24,"w":2.9,"h":0.7}},{"value":"1/16","text":"1/16","x":25.66,"y":-9.24,"hit":{"x":26.95,"y":-9.24,"w":2.9,"h":0.7}},{"value":"1/16T","text":"1/16T","x":22.66,"y":-9.94,"hit":{"x":23.95,"y":-9.94,"w":2.9,"h":0.7}},{"value":"1/32","text":"1/32","x":25.66,"y":-9.94,"hit":{"x":26.95,"y":-9.94,"w":2.9,"h":0.7}}]},
};

/** パネル印刷の全文字。x は align 側の端(center は中心)、y は大文字高の中央。size は em(cm)、track は em 比 */
export const PRINTS: readonly PrintText[] = [
  {"text":BRAND,"x":-29.9,"y":10.5,"size":1.75,"weight":700,"track":0.06,"align":"left","color":"cream"},
  {"text":"SIX-VOICE POLYSYNTH","x":-29.85,"y":9.05,"size":0.545,"weight":600,"track":0.12,"align":"left","color":"creamDim"},
  {"text":"POWER","x":16.6,"y":8.44,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"HOLD","x":21.2,"y":9.56,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"MASTER","x":26.6,"y":8.44,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"VOICE","x":-30.15,"y":7.6,"size":0.545,"weight":700,"track":0.1,"align":"left","color":"creamDim"},
  {"text":"UNISON","x":-28.313,"y":5.91,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"GLIDE","x":-28.313,"y":4.31,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"DETUNE","x":-25.113,"y":4.02,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"GLIDE","x":-22.212,"y":4.02,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"SLOP","x":-19.313,"y":4.02,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"OSCILLATOR 1","x":-16.175,"y":7.6,"size":0.545,"weight":700,"track":0.1,"align":"left","color":"creamDim"},
  {"text":"FREQ","x":-14.238,"y":4.02,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"SHAPE","x":-11.038,"y":4.02,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"PULSE W","x":-7.837,"y":4.02,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"SYNC","x":-4.738,"y":5.11,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"OSCILLATOR 2","x":-1.8,"y":7.6,"size":0.545,"weight":700,"track":0.1,"align":"left","color":"creamDim"},
  {"text":"FREQ","x":0.137,"y":4.02,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"FINE","x":3.337,"y":4.02,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"SHAPE","x":6.538,"y":4.02,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"PULSE W","x":9.737,"y":4.02,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"LOW FREQ","x":13.438,"y":5.91,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"KEY TRACK","x":13.438,"y":4.31,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"MIXER","x":16.775,"y":7.6,"size":0.545,"weight":700,"track":0.1,"align":"left","color":"creamDim"},
  {"text":"OSC 1","x":18.712,"y":4.02,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"OSC 2","x":21.813,"y":4.02,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"SUB OSC","x":24.913,"y":4.02,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"NOISE","x":28.013,"y":4.02,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"LOW-PASS FILTER","x":-30.15,"y":2.95,"size":0.545,"weight":700,"track":0.1,"align":"left","color":"creamDim"},
  {"text":"CUTOFF","x":-27.988,"y":-0.8,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"RESONANCE","x":-24.288,"y":-0.63,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"ENV AMT","x":-20.887,"y":-0.63,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"VELOCITY","x":-17.587,"y":0.46,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"KEY AMT","x":-15.387,"y":2.1,"size":0.545,"weight":600,"track":0.08,"align":"left","color":"creamDim"},
  {"text":"OFF","x":-14.907,"y":1.36,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"HALF","x":-14.907,"y":0.66,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"FULL","x":-14.907,"y":-0.04,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"HIGH-PASS FILTER","x":-10.925,"y":2.95,"size":0.545,"weight":700,"track":0.1,"align":"left","color":"creamDim"},
  {"text":"CUTOFF","x":-8.963,"y":-0.63,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"RESONANCE","x":-5.563,"y":-0.63,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"ENV AMT","x":-2.163,"y":-0.63,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"FILTER ENVELOPE","x":0.7,"y":2.95,"size":0.545,"weight":700,"track":0.1,"align":"left","color":"creamDim"},
  {"text":"ATTACK","x":2.563,"y":-0.63,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"DECAY","x":5.563,"y":-0.63,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"SUSTAIN","x":8.563,"y":-0.63,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"RELEASE","x":11.563,"y":-0.63,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"AMPLIFIER ENVELOPE","x":14.325,"y":2.95,"size":0.545,"weight":700,"track":0.1,"align":"left","color":"creamDim"},
  {"text":"ATTACK","x":16.188,"y":-0.63,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"DECAY","x":19.188,"y":-0.63,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"SUSTAIN","x":22.188,"y":-0.63,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"RELEASE","x":25.188,"y":-0.63,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"VELOCITY","x":28.087,"y":0.46,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"LFO","x":-30.15,"y":-1.7,"size":0.545,"weight":700,"track":0.1,"align":"left","color":"creamDim"},
  {"text":"FREQUENCY","x":-28.433,"y":-5.55,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"INIT AMT","x":-25.133,"y":-5.55,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"SHAPE","x":-23.333,"y":-2.5,"size":0.545,"weight":600,"track":0.08,"align":"left","color":"creamDim"},
  {"text":"TRI","x":-22.853,"y":-3.24,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"REV SAW","x":-22.853,"y":-3.94,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"SAW","x":-22.853,"y":-4.64,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"SQUARE","x":-22.853,"y":-5.34,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"RANDOM","x":-22.853,"y":-6.04,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"DESTINATION","x":-14.783,"y":-2.5,"size":0.545,"weight":600,"track":0.08,"align":"center","color":"creamDim"},
  {"text":"OSC1 FREQ","x":-18.233,"y":-3.99,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"OSC2 FREQ","x":-14.833,"y":-3.99,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"PULSE W","x":-11.433,"y":-3.99,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"LOW-PASS","x":-18.233,"y":-5.69,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"HIGH-PASS","x":-14.833,"y":-5.69,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"AMP","x":-11.433,"y":-5.69,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"POLY MOD","x":-8.617,"y":-1.7,"size":0.545,"weight":700,"track":0.1,"align":"left","color":"creamDim"},
  {"text":"FILT ENV","x":-7.2,"y":-5.55,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"OSC 2","x":-4.4,"y":-5.55,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"DESTINATION","x":0.75,"y":-2.5,"size":0.545,"weight":600,"track":0.08,"align":"center","color":"creamDim"},
  {"text":"OSC1 FREQ","x":-1.2,"y":-3.99,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"OSC1 SHAPE","x":2.5,"y":-3.99,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"LOW-PASS","x":-1.2,"y":-5.69,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"HIGH-PASS","x":2.5,"y":-5.69,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"CHORD","x":5.317,"y":-1.7,"size":0.545,"weight":700,"track":0.1,"align":"left","color":"creamDim"},
  {"text":"CHORD ON","x":7.233,"y":-4.39,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"TYPE","x":9.833,"y":-2.65,"size":0.545,"weight":600,"track":0.08,"align":"left","color":"creamDim"},
  {"text":"SCALE","x":10.313,"y":-3.39,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"MAJ","x":13.813,"y":-3.39,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"MIN","x":17.313,"y":-3.39,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"7TH","x":20.813,"y":-3.39,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"MAJ7","x":10.313,"y":-4.54,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"MIN7","x":13.813,"y":-4.54,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"SUS4","x":17.313,"y":-4.54,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"ADD9","x":20.813,"y":-4.54,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"INVERSION","x":27.033,"y":-5.55,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"EFFECTS","x":-30.15,"y":-7,"size":0.545,"weight":700,"track":0.1,"align":"left","color":"creamDim"},
  {"text":"ON","x":-29.4,"y":-9.69,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"DISTORTION","x":-27.1,"y":-10.85,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"FX 1","x":-25.15,"y":-7.8,"size":0.545,"weight":600,"track":0.08,"align":"left","color":"creamDim"},
  {"text":"OFF","x":-24.67,"y":-8.54,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"BBD DLY","x":-21.52,"y":-8.54,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"DIG DLY","x":-24.67,"y":-9.24,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"CHORUS","x":-21.52,"y":-9.24,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"PHASER","x":-24.67,"y":-9.94,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"RING MOD","x":-21.52,"y":-9.94,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"HALL","x":-24.67,"y":-10.64,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"ROOM","x":-21.52,"y":-10.64,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"PLATE","x":-24.67,"y":-11.34,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"SPRING","x":-21.52,"y":-11.34,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"MIX","x":-17.55,"y":-10.85,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"PARAM 1","x":-14.87,"y":-10.85,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"PARAM 2","x":-12.19,"y":-10.85,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"FX 2","x":-10.45,"y":-7.8,"size":0.545,"weight":600,"track":0.08,"align":"left","color":"creamDim"},
  {"text":"OFF","x":-9.97,"y":-8.54,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"BBD DLY","x":-6.82,"y":-8.54,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"DIG DLY","x":-9.97,"y":-9.24,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"CHORUS","x":-6.82,"y":-9.24,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"PHASER","x":-9.97,"y":-9.94,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"RING MOD","x":-6.82,"y":-9.94,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"HALL","x":-9.97,"y":-10.64,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"ROOM","x":-6.82,"y":-10.64,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"PLATE","x":-9.97,"y":-11.34,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"SPRING","x":-6.82,"y":-11.34,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"MIX","x":-2.85,"y":-10.85,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"PARAM 1","x":-0.17,"y":-10.85,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"PARAM 2","x":2.51,"y":-10.85,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"ARPEGGIATOR","x":4.55,"y":-7,"size":0.545,"weight":700,"track":0.1,"align":"left","color":"creamDim"},
  {"text":"ARP ON","x":6.1,"y":-9.69,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"MODE","x":8.5,"y":-7.8,"size":0.545,"weight":600,"track":0.08,"align":"left","color":"creamDim"},
  {"text":"UP","x":8.98,"y":-8.54,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"DOWN","x":8.98,"y":-9.24,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"UP+DOWN","x":8.98,"y":-9.94,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"RANDOM","x":8.98,"y":-10.64,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"ASSIGN","x":8.98,"y":-11.34,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"RANGE","x":13.2,"y":-7.8,"size":0.545,"weight":600,"track":0.08,"align":"left","color":"creamDim"},
  {"text":"1 OCT","x":13.68,"y":-8.54,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"2 OCT","x":13.68,"y":-9.24,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"3 OCT","x":13.68,"y":-9.94,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"BPM","x":18.9,"y":-10.85,"size":0.545,"weight":600,"track":0.02,"align":"center","color":"cream"},
  {"text":"TIME","x":22.5,"y":-7.8,"size":0.545,"weight":600,"track":0.08,"align":"left","color":"creamDim"},
  {"text":"1/4","x":22.98,"y":-8.54,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"1/8","x":25.98,"y":-8.54,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"1/8T","x":22.98,"y":-9.24,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"1/16","x":25.98,"y":-9.24,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"1/16T","x":22.98,"y":-9.94,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
  {"text":"1/32","x":25.98,"y":-9.94,"size":0.545,"weight":600,"track":0,"align":"left","color":"cream"},
];

/** 見出しの左右の細線 [x1,y1,x2,y2]、線幅 0.04 */
export const PRINT_LINES: readonly PrintLine[] = [
  [-19.833,-2.5,-17.076,-2.5],
  [-12.491,-2.5,-9.733,-2.5],
  [-2.8,-2.5,-1.543,-2.5],
  [3.043,-2.5,4.3,-2.5],
];

/** 電源ボタン。音のパラメーターではないので CONTROLS には入れない。plate は開始画面の接写だけで使う化粧板 */
export const POWER = {
  id: 'power', x: 16.6, y: 10.42,
  ringR: 1.18, ringH: 0.14, gapR: 0.775, capR: 0.7, capH: 0.44,
  label: { text: 'POWER', y: 8.44, size: 0.545 },
  plate: { x: 16.6, y: 8.7, w: 7.2, h: 6.6 },
} as const;

export const SYNTH: Device = { id: 'synth', panel: PANEL, sections: SECTIONS, controls: CONTROLS, prints: PRINTS, printLines: PRINT_LINES };

// ================================================================ シーケンサー機(本体の奥)
export const SEQ_PANEL = {
  x: 4, w: 58, h: 12.4, tiltDeg: 34, thickness: 0.3, frontEdgeY: 7, frontEdgeZ: -25.5,
  originY: 7 + (12.4 / 2) * Math.sin((34 * Math.PI) / 180),
  originZ: -25.5 - (12.4 / 2) * Math.cos((34 * Math.PI) / 180),
} as const;

export const SEQ: Device = {
  id: 'seq',
  panel: SEQ_PANEL,
  sections: [
    {"id":"link","title":"","x":-26.75,"y":0,"w":3.5,"h":11.6},
    {"id":"steps","title":"","x":-5,"y":1.8,"w":39.6,"h":8},
    {"id":"slots","title":"","x":-5,"y":-4.05,"w":39.6,"h":3.5},
    {"id":"transport","title":"TRANSPORT","x":21.75,"y":3.25,"w":13.5,"h":5.1},
    {"id":"clock","title":"CLOCK","x":21.75,"y":-2.65,"w":13.5,"h":6.3},
  ],
  controls: {
    "steps": {"section":"steps","kind":"window","x":-5,"y":1.15,"w":39,"h":6.2,"cols":16,"rows":4,"padX":0.2,"padY":0.2},
    "seqSlot": {"section":"slots","kind":"select","x":-24.6,"y":-3.35,"label":"PATTERN","pad":{"w":3.85,"h":1.6},"options":[{"value":"user","text":"USER","x":-22.422,"y":-3.35,"hit":{"x":-22.422,"y":-3.725,"w":4.25,"h":2.55}},{"value":"bass","text":"RUBBER BASS","x":-18.067,"y":-3.35,"hit":{"x":-18.067,"y":-3.725,"w":4.25,"h":2.55}},{"value":"stairs","text":"GLASS STAIRS","x":-13.711,"y":-3.35,"hit":{"x":-13.711,"y":-3.725,"w":4.25,"h":2.55}},{"value":"pads","text":"SLOW TIDE","x":-9.356,"y":-3.35,"hit":{"x":-9.356,"y":-3.725,"w":4.25,"h":2.55}},{"value":"pulse","text":"CITY PULSE","x":-5,"y":-3.35,"hit":{"x":-5,"y":-3.725,"w":4.25,"h":2.55}},{"value":"lanes","text":"THREE LANES","x":-0.644,"y":-3.35,"hit":{"x":-0.644,"y":-3.725,"w":4.25,"h":2.55}},{"value":"breath","text":"HOLD BREATH","x":3.711,"y":-3.35,"hit":{"x":3.711,"y":-3.725,"w":4.25,"h":2.55}},{"value":"koto","text":"WINTER KOTO","x":8.067,"y":-3.35,"hit":{"x":8.067,"y":-3.725,"w":4.25,"h":2.55}},{"value":"spark","text":"SPARK RUN","x":12.422,"y":-3.35,"hit":{"x":12.422,"y":-3.725,"w":4.25,"h":2.55}}]},
    "seqPlay": {"section":"transport","kind":"button","x":17.35,"y":4.15,"color":"blue","momentary":false,"label":"PLAY","cap":"lg"},
    "seqRec": {"section":"transport","kind":"button","x":21.75,"y":4.15,"color":"red","momentary":false,"label":"RECORD","cap":"lg"},
    "seqClear": {"section":"transport","kind":"button","x":26.15,"y":4.15,"color":"amber","momentary":true,"label":"CLEAR","cap":"lg"},
    "seqRest": {"section":"transport","kind":"button","x":17.35,"y":2.15,"color":"blue","momentary":true,"label":"REST","cap":"lg"},
    "seqTie": {"section":"transport","kind":"button","x":21.75,"y":2.15,"color":"blue","momentary":true,"label":"TIE","cap":"lg"},
    "seqTempo": {"section":"clock","kind":"knob","x":18.1,"y":-2.6,"size":"lg","ticks":11,"label":"TEMPO"},
    "seqTime": {"section":"clock","kind":"select","x":21.7,"y":-1.05,"label":"TIME","options":[{"value":"1/4","text":"1/4","x":21.86,"y":-1.79,"hit":{"x":23.25,"y":-1.79,"w":3.1,"h":1.05}},{"value":"1/8","text":"1/8","x":25.06,"y":-1.79,"hit":{"x":26.45,"y":-1.79,"w":3.1,"h":1.05}},{"value":"1/8T","text":"1/8T","x":21.86,"y":-2.84,"hit":{"x":23.25,"y":-2.84,"w":3.1,"h":1.05}},{"value":"1/16","text":"1/16","x":25.06,"y":-2.84,"hit":{"x":26.45,"y":-2.84,"w":3.1,"h":1.05}},{"value":"1/16T","text":"1/16T","x":21.86,"y":-3.89,"hit":{"x":23.25,"y":-3.89,"w":3.1,"h":1.05}},{"value":"1/32","text":"1/32","x":25.06,"y":-3.89,"hit":{"x":26.45,"y":-3.89,"w":3.1,"h":1.05}}]},
  },
  prints: [
    {"text":`${BRAND} STEP`,"x":-24.5,"y":5.15,"size":0.95,"weight":700,"track":0.08,"align":"left","color":"ink"},
    {"text":"64-STEP SEQUENCER","x":8.175,"y":5.1,"size":0.5,"weight":600,"track":0.12,"align":"left","color":"inkDim"},
    {"text":"OUT","x":-26.75,"y":0.35,"size":0.56,"weight":600,"track":0.02,"align":"center","color":"ink"},
    {"text":"USER","x":-22.422,"y":-4.7,"size":0.47,"weight":600,"track":0,"align":"center","color":"ink","slot":0},
    {"text":"RUBBER BASS","x":-18.067,"y":-4.7,"size":0.47,"weight":600,"track":0,"align":"center","color":"ink","slot":1},
    {"text":"GLASS STAIRS","x":-13.711,"y":-4.7,"size":0.47,"weight":600,"track":0,"align":"center","color":"ink","slot":2},
    {"text":"SLOW TIDE","x":-9.356,"y":-4.7,"size":0.47,"weight":600,"track":0,"align":"center","color":"ink","slot":3},
    {"text":"CITY PULSE","x":-5,"y":-4.7,"size":0.47,"weight":600,"track":0,"align":"center","color":"ink","slot":4},
    {"text":"THREE LANES","x":-0.644,"y":-4.7,"size":0.47,"weight":600,"track":0,"align":"center","color":"ink","slot":5},
    {"text":"HOLD BREATH","x":3.711,"y":-4.7,"size":0.47,"weight":600,"track":0,"align":"center","color":"ink","slot":6},
    {"text":"WINTER KOTO","x":8.067,"y":-4.7,"size":0.47,"weight":600,"track":0,"align":"center","color":"ink","slot":7},
    {"text":"SPARK RUN","x":12.422,"y":-4.7,"size":0.47,"weight":600,"track":0,"align":"center","color":"ink","slot":8},
    {"text":"TRANSPORT","x":15.35,"y":5.4,"size":0.56,"weight":700,"track":0.1,"align":"left","color":"inkDim"},
    {"text":"PLAY","x":17.35,"y":3.27,"size":0.56,"weight":600,"track":0.02,"align":"center","color":"ink"},
    {"text":"RECORD","x":21.75,"y":3.27,"size":0.56,"weight":600,"track":0.02,"align":"center","color":"ink"},
    {"text":"CLEAR","x":26.15,"y":3.27,"size":0.56,"weight":600,"track":0.02,"align":"center","color":"ink"},
    {"text":"REST","x":17.35,"y":1.27,"size":0.56,"weight":600,"track":0.02,"align":"center","color":"ink"},
    {"text":"TIE","x":21.75,"y":1.27,"size":0.56,"weight":600,"track":0.02,"align":"center","color":"ink"},
    {"text":"CLOCK","x":15.35,"y":0.1,"size":0.56,"weight":700,"track":0.1,"align":"left","color":"inkDim"},
    {"text":"TEMPO","x":18.1,"y":-4.45,"size":0.56,"weight":600,"track":0.02,"align":"center","color":"ink"},
    {"text":"TIME","x":21.7,"y":-1.05,"size":0.56,"weight":600,"track":0.08,"align":"left","color":"inkDim"},
    {"text":"1/4","x":22.28,"y":-1.79,"size":0.56,"weight":600,"track":0,"align":"left","color":"ink"},
    {"text":"1/8","x":25.48,"y":-1.79,"size":0.56,"weight":600,"track":0,"align":"left","color":"ink"},
    {"text":"1/8T","x":22.28,"y":-2.84,"size":0.56,"weight":600,"track":0,"align":"left","color":"ink"},
    {"text":"1/16","x":25.48,"y":-2.84,"size":0.56,"weight":600,"track":0,"align":"left","color":"ink"},
    {"text":"1/16T","x":22.28,"y":-3.89,"size":0.56,"weight":600,"track":0,"align":"left","color":"ink"},
    {"text":"1/32","x":25.48,"y":-3.89,"size":0.56,"weight":600,"track":0,"align":"left","color":"ink"},
  ],
  printLines: [],
};

/** 端子と動作 LED(シーケンサー機のパネルローカル) */
export const SEQ_JACKS = {
  out: {"x":-26.75,"y":1.9},
  outLed: {"x":-26.75,"y":3.65},
} as const;

/** 本体の板(パネル裏側へ depth)、左右の木の脚。脚は x=SEQ_PANEL.x±legX、底は机 */
export const SEQ_BODY = { depth: 2.6, radius: 0.35, legX: 21, legT: 2.2 } as const;

/** MIDI ケーブル。両端の plug はワールド座標、dir は差し込み口から外へ向く単位ベクトル。path は plug の根元どうしを結ぶ制御点 */
export const LINK = {
  radius: 0.3,
  plug: { r: 0.8, len: 2.2, collarR: 0.95, collarLen: 0.5, bootR: 0.45, bootLen: 1.1 },
  /** 本体背面の MIDI IN(chassis.ts の x=10.5, y=7)。z は背板の外面 */
  synthIn: { x: 10.5, y: 7, z: -18.98, dir: [0, 0, -1] },
  path: [
    [-22.75, 15.1, -29.85], [-23.6, 16.4, -29.2], [-26, 15.9, -28.9], [-28.7, 11, -28.4], [-29.8, 4.6, -27.4], [-28.8, 0.6, -25.6], [-24, 0.3, -23.9],
    [-12, 0.3, -23.3], [-2, 0.3, -23.8], [4, 0.7, -24.4], [7.6, 2.8, -25.1], [9.7, 5.5, -25.3], [10.45, 6.9, -24.4], [10.5, 7, -22.9],
  ],
} as const;
