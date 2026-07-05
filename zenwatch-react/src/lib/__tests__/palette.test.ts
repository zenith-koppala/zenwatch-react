import { describe, it, expect } from 'vitest';
import { posterGradient } from '../palette';

describe('posterGradient', () => {
  it('returns a valid CSS linear-gradient string', () => {
    const result = posterGradient(0);
    expect(result).toMatch(/^linear-gradient\(\d+deg, #[0-9A-Fa-f]{6}, #121B2E 55%, #[0-9A-Fa-f]{6}\)$/);
  });

  it('is deterministic — same seed always produces the same gradient', () => {
    expect(posterGradient(5)).toBe(posterGradient(5));
  });

  it('produces different gradients for different seeds', () => {
    expect(posterGradient(1)).not.toBe(posterGradient(2));
  });

  it('wraps colors around the 8-color palette for larger seed values', () => {
    // seed 8 lands on the same two palette colors as seed 0 (8 % 8 === 0),
    // even though the gradient angle differs since it's derived from the
    // raw seed rather than the wrapped index.
    const extractColors = (css: string) => css.match(/#[0-9A-Fa-f]{6}/g);
    expect(extractColors(posterGradient(8))).toEqual(extractColors(posterGradient(0)));
  });
});
