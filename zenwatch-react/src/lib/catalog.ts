import type { Title, NavMode } from '../types';

export function poolForMode(titles: Title[], mode: NavMode): Title[] {
  if (mode === 'movies') return titles.filter((t) => t.type === 'movie');
  if (mode === 'anime') return titles.filter((t) => t.type === 'anime');
  return titles;
}

export function topTrending(titles: Title[], count = 8): Title[] {
  return [...titles].sort((a, b) => b.match - a.match).slice(0, count);
}

export function topGenres(titles: Title[], count = 3): string[] {
  return [...new Set(titles.flatMap((t) => t.genre))].slice(0, count);
}

export function filterTitles(titles: Title[], query: string): Title[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return titles.filter(
    (t) => t.name.toLowerCase().includes(q) || t.genre.some((g) => g.toLowerCase().includes(q)),
  );
}
