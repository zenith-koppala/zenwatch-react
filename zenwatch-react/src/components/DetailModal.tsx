import { AnimatePresence, motion } from 'framer-motion';
import { Play, Plus, Check, X } from 'lucide-react';
import { useStore } from '../store/useStore';
import ZenRing from './ZenRing';
import Thumbnail from './Thumbnail';

export default function DetailModal() {
  const title = useStore((s) => s.viewing);
  const view = useStore((s) => s.view);
  const play = useStore((s) => s.play);
  const isSaved = useStore((s) => s.isSaved);
  const toggleWatchlist = useStore((s) => s.toggleWatchlist);

  return (
    <AnimatePresence>
      {title && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-[rgba(5,8,15,0.75)] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => view(null)}
        >
          <motion.div
            initial={{ y: 30, scale: 0.97, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 20, scale: 0.97, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 0.61, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] w-[min(760px,92vw)] overflow-y-auto rounded-2xl bg-ink2 shadow-2xl"
          >
            <div className="relative flex h-[260px] items-end overflow-hidden p-6 md:h-[280px]">
              <Thumbnail
                youtubeId={title.youtubeId}
                paletteSeed={title.paletteSeed}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-ink2" />
              <button
                onClick={() => view(null)}
                aria-label="Close"
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/40"
              >
                <X className="h-4 w-4" />
              </button>
              <h2 className="relative z-10 font-display text-[2rem] font-semibold">{title.name}</h2>
            </div>

            <div className="p-6">
              <div className="mb-4.5 flex items-center gap-5">
                <ZenRing pct={title.match} size="lg" />
                <div>
                  <div className="font-mono text-[0.85rem] text-muted">
                    {title.year} · {title.type === 'anime' ? title.episodes : title.duration}
                  </div>
                  <div className="mt-0.5 text-[0.85rem] text-muted">{title.genre.join(' · ')}</div>
                  <div className="mt-0.5 text-[0.78rem] text-muted/70">{title.studio}</div>
                </div>
              </div>

              <div className="mb-5 flex items-center gap-3">
                <button
                  onClick={() => play(title)}
                  className="flex items-center gap-2 rounded-lg bg-paper px-6 py-3 font-bold text-ink transition hover:bg-white active:scale-95"
                >
                  <Play className="h-[18px] w-[18px] fill-ink" /> Play
                </button>
                <button
                  onClick={() => toggleWatchlist(title.id)}
                  aria-label="Add to My List"
                  className={`flex h-11 w-11 items-center justify-center rounded-full border border-paper/20 bg-paper/10 transition hover:bg-paper/20 active:scale-95 ${
                    isSaved(title.id) ? 'text-[var(--accent)]' : ''
                  }`}
                >
                  {isSaved(title.id) ? <Check className="h-[18px] w-[18px]" /> : <Plus className="h-[18px] w-[18px]" />}
                </button>
              </div>

              <p className="mb-5.5 leading-relaxed text-[#C9CAD4]">{title.syn}</p>

              <div className="mb-5.5 flex flex-wrap gap-2">
                {title.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-ink3 px-2.5 py-1 text-[0.75rem] text-muted">
                    {tag}
                  </span>
                ))}
              </div>

              <button
                onClick={() => play(title)}
                className="flex w-full items-center gap-3.5 rounded-lg bg-ink p-3 text-left transition hover:bg-ink3"
              >
                <div className="relative flex h-11 w-16 shrink-0 items-center justify-center overflow-hidden rounded">
                  <Thumbnail
                    youtubeId={title.youtubeId}
                    paletteSeed={title.paletteSeed}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <Play className="relative z-10 h-4 w-4 fill-paper drop-shadow" />
                </div>
                <span className="flex-1 text-[0.85rem]">Watch the official trailer</span>
                <span className="font-mono text-[0.72rem] text-muted">YouTube</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
