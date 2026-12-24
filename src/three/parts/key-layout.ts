import { isBlackKey } from '../../audio/note';
import { BLACK_OFFSET, KEYBED } from '../layout';

export interface KeySlot {
  midi: number;
  black: boolean;
  /** Centre of the key (world). */
  x: number;
}

export const KEYS: readonly KeySlot[] = (() => {
  const keys: KeySlot[] = [];
  let white = 0;
  for (let midi = KEYBED.low; midi < KEYBED.low + KEYBED.count; midi++) {
    if (isBlackKey(midi)) keys.push({ midi, black: true, x: KEYBED.x0 + white * KEYBED.pitch + BLACK_OFFSET[midi % 12] });
    else keys.push({ midi, black: false, x: KEYBED.x0 + (white++ + 0.5) * KEYBED.pitch });
  }
  return keys;
})();

export const WHITE_KEYS = KEYS.filter((k) => !k.black);
export const BLACK_KEYS = KEYS.filter((k) => k.black);

export const keyLength = (black: boolean) => (black ? KEYBED.blackLen : KEYBED.frontZ - KEYBED.backZ);
export const keyTopY = (black: boolean) => KEYBED.whiteTopY + (black ? KEYBED.blackH : 0);
