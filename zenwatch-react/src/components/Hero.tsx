import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Play, Info, Plus, Check } from 'lucide-react';
import type { Title } from '../types';
import { posterGradient } from '../lib/palette';
import Glyph from './Glyph';
import ZenRing from './ZenRing';
import Thumbnail from './Thumbnail';
import { useStore } from '../store/useStore';

export default function Hero({ pool }: { pool: Title[] }) {
  const featured = useMemo(() => [...pool].sort((a, b) => b.match - a.match).slice(0, 5), [pool]);
  const [index, setIndex] = useState(0);
  const play = useStore((s) => s.play);
  const view = useStore((s) => s.view);
  const isSaved = useStore((s) => s.isSaved);
  const toggleWatchlist = useStore((s) => s.toggleWatchlist);

  useEffect(() => {
    setIndex(0);
  }, [pool]);

  useEffect(() => {
    if (!featured.length) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % featured.length), 7000);
    return () => clearInterval(id);
  }, [featured.length]);

  const t = featured[index];
  if (!t) return null;
  const meta = t.type === 'anime' ? t.episodes : t.duration;

  return (
    <section className="relative flex min-h-[88vh] items-end overflow-hidden px-6 pb-24 md:px-10">
      <Thumbnail
        key={t.id}
        youtubeId={t.youtubeId}
        paletteSeed={t.paletteSeed}
        alt={`${t.name} trailer thumbnail`}
        className="absolute inset-0 z-0 h-full w-full object-cover transition-opacity duration-700"
      />
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(11,18,32,.15) 0%, rgba(11,18,32,.55) 55%, #0B1220 96%), linear-gradient(90deg, rgba(11,18,32,.9) 0%, rgba(11,18,32,.25) 55%)',
        }}
      />
      <div
        key={`glow-${t.id}`}
        className="absolute -right-[10vw] -top-[10vw] z-[1] h-[60vw] w-[60vw] animate-breathe rounded-full opacity-40 mix-blend-overlay blur-[80px]"
        style={{ background: posterGradient(t.paletteSeed + 3) }}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={t.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.5, ease: [0.22, 0.61, 0.36, 1] }}
          className="relative z-10 max-w-[640px]"
        >
          <div className="mb-4 flex items-center gap-2 font-mono text-[0.78rem] uppercase tracking-[0.14em] text-[var(--accent)]">
            <Glyph name={t.type === 'anime' ? 'moon' : 'flame'} className="h-3.5 w-3.5" />
            {t.type === 'anime' ? 'Anime Original' : 'Featured Film'}
          </div>
          <h1 className="mb-4.5 font-display text-[clamp(2.4rem,5.5vw,4.4rem)] font-semibold leading-[1.02] tracking-tight">
            {t.name}
          </h1>
          <div className="mb-4.5 flex flex-wrap items-center gap-3.5">
            <ZenRing pct={t.match} size="sm" />
            <span className="font-mono text-sm text-muted">
              {t.year} · {meta}
            </span>
            {t.genre.map((g) => (
              <span key={g} className="rounded-full border border-paper/25 px-2.5 py-1 text-[0.78rem] text-muted">
                {g}
              </span>
            ))}
          </div>
          <p className="mb-6.5 max-w-[560px] text-[1.02rem] leading-relaxed text-[#C9CAD4]">{t.syn}</p>
          <div className="flex items-center gap-3.5">
            <button
              onClick={() => play(t)}
              className="flex items-center gap-2 rounded-lg bg-paper px-6 py-3 font-bold text-ink transition hover:bg-white active:scale-95"
            >
              <Play className="h-[18px] w-[18px] fill-ink" /> Play
            </button>
            <button
              onClick={() => view(t)}
              className="flex items-center gap-2 rounded-lg border border-paper/20 bg-paper/10 px-6 py-3 font-bold transition hover:bg-paper/20 active:scale-95"
            >
              <Info className="h-[18px] w-[18px]" /> More Info
            </button>
            <button
              onClick={() => toggleWatchlist(t.id)}
              aria-label="Add to My List"
              className={`flex h-11 w-11 items-center justify-center rounded-full border border-paper/20 bg-paper/10 transition hover:bg-paper/20 active:scale-95 ${
                isSaved(t.id) ? 'text-[var(--accent)]' : ''
              }`}
            >
              {isSaved(t.id) ? <Check className="h-[18px] w-[18px]" /> : <Plus className="h-[18px] w-[18px]" />}
            </button>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="absolute bottom-9 right-6 z-10 flex gap-2 md:right-10">
        {featured.map((f, i) => (
          <button
            key={f.id}
            onClick={() => setIndex(i)}
            aria-label={`Show ${f.name}`}
            className={`h-[3px] w-6 rounded-full transition-colors ${i === index ? 'bg-[var(--accent)]' : 'bg-paper/25'}`}
          />
        ))}
      </div>
    </section>
  );
}
