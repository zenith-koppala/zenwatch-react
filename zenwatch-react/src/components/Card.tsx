import { motion } from 'framer-motion';
import type { Title } from '../types';
import Glyph from './Glyph';
import ZenRing from './ZenRing';
import Thumbnail from './Thumbnail';
import { useStore } from '../store/useStore';
import { CONTINUE_PROGRESS } from '../data/titles';

export default function Card({ title }: { title: Title }) {
  const view = useStore((s) => s.view);
  const progress = CONTINUE_PROGRESS[title.id];
  const meta = title.type === 'anime' ? `${title.episodes} · ${title.year}` : `${title.duration} · ${title.year}`;

  return (
    <motion.div
      className="w-[210px] shrink-0 cursor-pointer snap-start md:w-[230px]"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25, ease: [0.22, 0.61, 0.36, 1] }}
      onClick={() => view(title)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && view(title)}
      aria-label={`View ${title.name}`}
    >
      <div className="relative h-[118px] overflow-hidden rounded-lg shadow-lg shadow-black/30 md:h-[130px]">
        <Thumbnail
          youtubeId={title.youtubeId}
          paletteSeed={title.paletteSeed}
          alt={`${title.name} trailer thumbnail`}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/70" />
        <Glyph name={title.glyph} className="absolute right-2.5 top-2.5 h-5 w-5 stroke-[1.6] text-paper/70 drop-shadow" />
        {progress && (
          <div
            className="absolute bottom-0 left-0 z-20 h-[3px] bg-[var(--accent)]"
            style={{ width: `${progress}%` }}
          />
        )}
      </div>
      <div className="mt-2 flex items-center justify-between">
        <span className="text-[0.86rem] font-semibold">{title.name}</span>
        <ZenRing pct={title.match} size="sm" />
      </div>
      <div className="font-mono text-[0.72rem] text-muted">{meta}</div>
    </motion.div>
  );
}
