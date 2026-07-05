import { useEffect, lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Browse from './pages/Browse';
import { useAuth } from './hooks/useAuth';
import { useStore } from './store/useStore';
import { supabase, supabaseConfigured } from './lib/supabaseClient';

// Code-split anything that isn't needed for the very first paint. Home
// (Browse) stays eager since almost everyone lands there first; My List,
// Profile, the detail modal and the video player are all only needed after
// an interaction, so their JS loads on demand instead of blocking startup.
const MyList = lazy(() => import('./pages/MyList'));
const ProfilePage = lazy(() => import('./pages/Profile'));
const DetailModal = lazy(() => import('./components/DetailModal'));
const Player = lazy(() => import('./components/Player'));

function PageLoading() {
  return <div className="min-h-[60vh]" aria-busy="true" aria-label="Loading page" />;
}

export default function App() {
  const { session } = useAuth();
  const setUserId = useStore((s) => s.setUserId);
  const hydrateWatchlist = useStore((s) => s.hydrateWatchlist);

  // Whenever the session changes (sign in / sign out / page load with an
  // existing session), point the store at the current user and pull their
  // saved watchlist rows down from Supabase.
  useEffect(() => {
    const userId = session?.user.id ?? null;
    setUserId(userId);

    if (!supabaseConfigured || !userId) {
      if (!userId) hydrateWatchlist([]);
      return;
    }

    supabase
      .from('watchlist')
      .select('title_id')
      .eq('user_id', userId)
      .then(({ data }) => {
        hydrateWatchlist((data ?? []).map((row) => row.title_id as number));
      });
  }, [session, setUserId, hydrateWatchlist]);

  return (
    <div className="min-h-screen bg-ink text-paper">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[999] focus:rounded-lg focus:bg-paper focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <Navbar />
      <div id="main-content">
        <Suspense fallback={<PageLoading />}>
          <Routes>
            <Route path="/" element={<Browse mode="home" />} />
            <Route path="/movies" element={<Browse mode="movies" />} />
            <Route path="/anime" element={<Browse mode="anime" />} />
            <Route path="/my-list" element={<MyList />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Routes>
        </Suspense>
      </div>
      <Footer />
      <Suspense fallback={null}>
        <DetailModal />
      </Suspense>
      <Suspense fallback={null}>
        <Player />
      </Suspense>
    </div>
  );
}
