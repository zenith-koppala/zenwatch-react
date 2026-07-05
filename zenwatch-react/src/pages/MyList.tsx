import { useEffect } from 'react';
import Row from '../components/Row';
import RowSkeleton from '../components/RowSkeleton';
import { useStore } from '../store/useStore';
import { useTitles } from '../hooks/useTitles';

export default function MyList() {
  const setMode = useStore((s) => s.setMode);
  const watchlist = useStore((s) => s.watchlist);
  const { titles, loading } = useTitles();

  useEffect(() => {
    setMode('mylist');
    document.documentElement.style.setProperty('--accent', '#E8A33D');
  }, [setMode]);

  if (loading) {
    return (
      <main className="pt-28">
        <RowSkeleton title="My List" />
      </main>
    );
  }

  const items = titles.filter((t) => watchlist.has(t.id));

  return (
    <main className="pt-28">
      {items.length ? (
        <Row title="My List" sub={`${items.length} saved`} items={items} />
      ) : (
        <div className="px-10 py-32 text-center text-muted">
          <div className="mb-2 font-display text-[1.6rem] text-paper">Nothing saved yet</div>
          <p>Tap the + on any title to keep it here.</p>
        </div>
      )}
    </main>
  );
}
