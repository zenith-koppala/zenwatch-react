import { useEffect, useState } from 'react';
import type { Title } from '../types';
import { TITLES as FALLBACK_TITLES } from '../data/titles';
import { supabase, supabaseConfigured } from '../lib/supabaseClient';

interface TitleRow {
  id: number;
  type: 'movie' | 'anime';
  name: string;
  genre: string[];
  year: number;
  match: number;
  duration: string | null;
  episodes: string | null;
  glyph: Title['glyph'];
  tags: string[];
  syn: string;
  youtube_id: string;
  studio: string;
  palette_seed: number;
}

function rowToTitle(row: TitleRow): Title {
  return {
    id: row.id,
    type: row.type,
    name: row.name,
    genre: row.genre,
    year: row.year,
    match: row.match,
    duration: row.duration ?? undefined,
    episodes: row.episodes ?? undefined,
    glyph: row.glyph,
    tags: row.tags,
    syn: row.syn,
    youtubeId: row.youtube_id,
    studio: row.studio,
    paletteSeed: row.palette_seed,
  };
}

export function useTitles() {
  const [titles, setTitles] = useState<Title[]>(FALLBACK_TITLES);
  const [loading, setLoading] = useState(supabaseConfigured);
  const [source, setSource] = useState<'database' | 'fallback'>('fallback');

  useEffect(() => {
    if (!supabaseConfigured) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    supabase
      .from('titles')
      .select('*')
      .order('id')
      .then(({ data, error }) => {
        if (cancelled) return;
        if (!error && data && data.length > 0) {
          setTitles((data as TitleRow[]).map(rowToTitle));
          setSource('database');
        }
        // On error or an empty table, we just keep showing the bundled
        // fallback catalogue — the app still works, it just isn't reading
        // from the database yet (e.g. schema.sql hasn't been run).
        setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return { titles, loading, source };
}
