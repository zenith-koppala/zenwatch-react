import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useStore } from '../store/useStore';

export default function Player() {
  const title = useStore((s) => s.playing);
  const play = useStore((s) => s.play);

  return (
    <AnimatePresence>
      {title && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[300] flex items-center justify-center bg-black"
        >
          <div className="relative flex h-full w-full items-center justify-center">
            <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between bg-gradient-to-b from-black/70 to-transparent p-6">
              <div>
                <div className="font-display text-[1.1rem]">{title.name}</div>
                <div className="font-mono text-xs text-muted">Official trailer · {title.studio}</div>
              </div>
              <button
                onClick={() => play(null)}
                aria-label="Close player"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20"
              >
                <X className="h-[18px] w-[18px]" />
              </button>
            </div>
            <iframe
              key={title.id}
              className="aspect-video h-full max-h-full w-full max-w-full"
              src={`https://www.youtube.com/embed/${title.youtubeId}?autoplay=1&rel=0`}
              title={`${title.name} — official trailer`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
