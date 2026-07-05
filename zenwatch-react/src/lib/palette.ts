import { PALETTE_KEYS } from '../data/titles';

const HEX: Record<string, string> = {
  ember: '#E8A33D',
  moss: '#4C8C74',
  plum: '#6B4C7A',
  rust: '#B5502A',
  teal: '#2E6E73',
  gold: '#C9A34E',
  slate2: '#4A5568',
  wine: '#7A3B4E',
};

export function posterGradient(seed: number): string {
  const c1 = HEX[PALETTE_KEYS[seed % PALETTE_KEYS.length]];
  const c2 = HEX[PALETTE_KEYS[(seed + 3) % PALETTE_KEYS.length]];
  const angle = 40 + (seed * 37) % 140;
  return `linear-gradient(${angle}deg, ${c1}, #121B2E 55%, ${c2})`;
}
