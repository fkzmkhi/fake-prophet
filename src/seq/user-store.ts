import { MAX_STEPS, type SeqStep } from './sequencer';

const STORAGE_KEY = 'hazien-sequence';

/** Returns the recorded steps, or null for anything that is not a playable sequence. */
export function readSteps(data: unknown): SeqStep[] | null {
  if (!Array.isArray(data) || data.length > MAX_STEPS) return null;
  const steps: SeqStep[] = [];
  for (const s of data as Partial<SeqStep>[]) {
    if (typeof s !== 'object' || s === null || typeof s.tie !== 'boolean' || !Array.isArray(s.notes)) return null;
    if (!s.notes.every((n) => Number.isInteger(n) && n >= 0 && n <= 127)) return null;
    // A tie always continues the notes before it
    const notes = s.tie ? (steps[steps.length - 1]?.notes ?? []) : [...new Set(s.notes)].sort((a, b) => a - b);
    if (s.tie && notes.length === 0) return null;
    steps.push({ notes, tie: s.tie });
  }
  return steps;
}

export function loadUserSteps(): SeqStep[] {
  try {
    return readSteps(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')) ?? [];
  } catch {
    return []; // storage blocked or not JSON
  }
}

export function saveUserSteps(steps: readonly SeqStep[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(steps));
  } catch {
    // storage blocked: the sequence lasts for this visit only
  }
}
