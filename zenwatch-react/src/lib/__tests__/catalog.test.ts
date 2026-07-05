import { describe, it, expect } from 'vitest';
import { poolForMode, topTrending, topGenres, filterTitles } from '../catalog';
import type { Title } from '../../types';

function makeTitle(overrides: Partial<Title>): Title {
  return {
    id: 1,
    type: 'movie',
    name: 'Test Title',
    genre: ['Drama'],
    year: 2020,
    match: 80,
    duration: '2h 0m',
    glyph: 'moon',
    tags: [],
    syn: 'A test synopsis.',
    youtubeId: 'abc123',
    studio: 'Test Studio',
    paletteSeed: 0,
    ...overrides,
  };
}

const sample: Title[] = [
  makeTitle({ id: 1, type: 'movie', name: 'Movie A', genre: ['Action'], match: 90 }),
  makeTitle({ id: 2, type: 'anime', name: 'Anime B', genre: ['Fantasy'], match: 70 }),
  makeTitle({ id: 3, type: 'movie', name: 'Movie C', genre: ['Drama', 'Action'], match: 95 }),
  makeTitle({ id: 4, type: 'anime', name: 'Anime D', genre: ['Fantasy', 'Drama'], match: 60 }),
];

describe('poolForMode', () => {
  it('returns only movies for "movies" mode', () => {
    const result = poolForMode(sample, 'movies');
    expect(result).toHaveLength(2);
    expect(result.every((t) => t.type === 'movie')).toBe(true);
  });

  it('returns only anime for "anime" mode', () => {
    const result = poolForMode(sample, 'anime');
    expect(result).toHaveLength(2);
    expect(result.every((t) => t.type === 'anime')).toBe(true);
  });

  it('returns everything for "home" mode', () => {
    expect(poolForMode(sample, 'home')).toHaveLength(4);
  });
});

describe('topTrending', () => {
  it('sorts by match score descending', () => {
    const result = topTrending(sample, 2);
    expect(result.map((t) => t.id)).toEqual([3, 1]);
  });

  it('does not mutate the original array', () => {
    const copy = [...sample];
    topTrending(sample);
    expect(sample).toEqual(copy);
  });
});

describe('topGenres', () => {
  it('returns unique genres up to the requested count', () => {
    const genres = topGenres(sample, 3);
    expect(genres.length).toBeLessThanOrEqual(3);
    expect(new Set(genres).size).toBe(genres.length);
  });
});

describe('filterTitles', () => {
  it('returns an empty array for a blank query', () => {
    expect(filterTitles(sample, '')).toEqual([]);
    expect(filterTitles(sample, '   ')).toEqual([]);
  });

  it('matches by title name, case-insensitively', () => {
    const result = filterTitles(sample, 'movie a');
    expect(result.map((t) => t.id)).toEqual([1]);
  });

  it('matches by genre', () => {
    const result = filterTitles(sample, 'fantasy');
    expect(result.map((t) => t.id).sort()).toEqual([2, 4]);
  });

  it('returns no results for a query that matches nothing', () => {
    expect(filterTitles(sample, 'nonexistent genre or title')).toEqual([]);
  });
});
