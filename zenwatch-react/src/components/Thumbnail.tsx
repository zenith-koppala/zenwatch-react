import { useState } from 'react';
import { posterGradient } from '../lib/palette';

// YouTube auto-generates several thumbnail sizes for every video. We try the
// highest quality first and fall back down the list if a given size doesn't
// exist for that particular video, finally falling back to our generated
// gradient if none of them load at all.
const QUALITIES = ['maxresdefault', 'hqdefault', 'mqdefault', 'default'] as const;

export default function Thumbnail({
  youtubeId,
  paletteSeed,
  alt = '',
  className = '',
}: {
  youtubeId: string;
  paletteSeed: number;
  alt?: string;
  className?: string;
}) {
  const [qualityIndex, setQualityIndex] = useState(0);
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <div className={className} style={{ background: posterGradient(paletteSeed) }} role="img" aria-label={alt} />;
  }

  return (
    <img
      src={`https://img.youtube.com/vi/${youtubeId}/${QUALITIES[qualityIndex]}.jpg`}
      alt={alt}
      loading="lazy"
      className={className}
      onError={() => {
        if (qualityIndex < QUALITIES.length - 1) setQualityIndex((i) => i + 1);
        else setFailed(true);
      }}
    />
  );
}
