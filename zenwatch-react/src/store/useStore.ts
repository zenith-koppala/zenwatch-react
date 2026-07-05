import { create } from 'zustand';
import type { NavMode, Title } from '../types';
import { supabase, supabaseConfigured } from '../lib/supabaseClient';

interface AppState {
  mode: NavMode;
  searchQuery: string;
  watchlist: Set<number>;
  playing: Title | null;
  viewing: Title | null;
  userId: string | null;
  setMode: (m: NavMode) => void;
  setSearch: (q: string) => void;
  setUserId: (id: string | null) => void;
  hydrateWatchlist: (ids: number[]) => void;
  toggleWatchlist: (id: number) => void;
  isSaved: (id: number) => boolean;
  play: (t: Title | null) => void;
  view: (t: Title | null) => void;
}

export const useStore = create<AppState>((set, get) => ({
  mode: 'home',
  searchQuery: '',
  watchlist: new Set<number>(),
  playing: null,
  viewing: null,
  userId: null,
  setMode: (m) => set({ mode: m, searchQuery: '' }),
  setSearch: (q) => set({ searchQuery: q }),
  setUserId: (id) => set({ userId: id }),
  hydrateWatchlist: (ids) => set({ watchlist: new Set(ids) }),
  isSaved: (id) => get().watchlist.has(id),
  toggleWatchlist: (id) => {
    const { watchlist, userId } = get();
    const wasSaved = watchlist.has(id);
    const next = new Set(watchlist);
    wasSaved ? next.delete(id) : next.add(id);
    set({ watchlist: next }); // optimistic local update

    // Persist to Supabase in the background when signed in. If this isn't
    // configured or the user isn't logged in, the change just stays local
    // for this session (same behavior as the earlier in-memory-only demo).
    if (supabaseConfigured && userId) {
      if (wasSaved) {
        supabase.from('watchlist').delete().eq('user_id', userId).eq('title_id', id).then();
      } else {
        supabase.from('watchlist').insert({ user_id: userId, title_id: id }).then();
      }
    }
  },
  play: (t) => set({ playing: t }),
  view: (t) => set({ viewing: t }),
}));
