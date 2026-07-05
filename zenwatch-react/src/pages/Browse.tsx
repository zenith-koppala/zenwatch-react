import { useEffect, useMemo } from 'react';
import { CONTINUE_PROGRESS } from '../data/titles';
import type { NavMode } from '../types';
import Hero from '../components/Hero';
import Row from '../components/Row';
import RowSkeleton from '../components/RowSkeleton';
import { useStore } from '../store/useStore';
import { useTitles } from '../hooks/useTitles';
import { poolForMode, topTrending, topGenres, filterTitles } from '../lib/catalog';

export default function Browse({ mode }: { mode: NavMode }) {
  const setMode = useStore((s) => s.setMode);
  const searchQuery = useStore((s) => s.searchQuery);
  const { titles, loading } = useTitles();

  useEffect(() => {
    setMode(mode);
    document.documentElement.style.setProperty('--accent', mode === 'anime' ? '#4C8C74' : '#E8A33D');
  }, [mode, setMode]);

  const pool = useMemo(() => poolForMode(titles, mode), [titles, mode]);
  const searchResults = useMemo(() => filterTitles(titles, searchQuery), [titles, searchQuery]);
  const isSearching = searchQuery.trim().length > 0;

  if (isSearching) {
    return (
      <main className="pt-28">
        {searchResults.length ? (
          <Row title={`Results for "${searchQuery}"`} sub={`${searchResults.length} found`} items={searchResults} />
        ) : (
          <div className="px-10 py-32 text-center text-muted">
            <div className="mb-2 font-display text-[1.6rem] text-paper">No matches for "{searchQuery}"</div>
            <p>Try a genre like "fantasy" or "thriller".</p>
          </div>
        )}
      </main>
    );
  }

  if (loading) {
    return (
      <main>
        <div className="flex min-h-[60vh] items-end px-6 pb-16 md:px-10">
          <div className="w-full max-w-[640px]">
            <div className="mb-4 h-4 w-32 animate-pulse rounded bg-ink3" />
            <div className="mb-4 h-12 w-full animate-pulse rounded bg-ink3" />
            <div className="h-20 w-full animate-pulse rounded bg-ink3" />
          </div>
        </div>
        <div className="pb-20">
          <RowSkeleton title="Trending Now" />
          <RowSkeleton title="More" />
        </div>
      </main>
    );
  }

  const continuing = pool.filter((t) => CONTINUE_PROGRESS[t.id] !== undefined);
  const trending = topTrending(pool);
  const genres = topGenres(pool);

  return (
    <main>
      <Hero pool={pool} />
      <div className="-mt-16 pb-20">
        {continuing.length > 0 && <Row title="Continue Watching" sub="pick up where you left off" items={continuing} />}
        <Row title="Trending Now" sub="sorted by match" items={trending} />
        {mode === 'home' && (
          <>
            <Row title="Anime Originals" sub="series" items={titles.filter((t) => t.type === 'anime')} />
            <Row title="Feature Films" sub="movies" items={titles.filter((t) => t.type === 'movie')} />
          </>
        )}
        {genres.map((g) => {
          const items = pool.filter((t) => t.genre.includes(g));
          return items.length > 1 ? <Row key={g} title={g} sub={`${items.length} titles`} items={items} /> : null;
        })}
      </div>
    </main>
  );
}
