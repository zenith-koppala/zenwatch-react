import { Flame, Leaf, Ghost, Bot, Swords, Heart, Compass, Moon, Zap, type LucideProps } from 'lucide-react';
import type { Glyph as GlyphKey } from '../types';

const MAP: Record<GlyphKey, React.ComponentType<LucideProps>> = {
  flame: Flame,
  leaf: Leaf,
  ghost: Ghost,
  bot: Bot,
  sword: Swords,
  heart: Heart,
  compass: Compass,
  moon: Moon,
  zap: Zap,
};

export default function Glyph({ name, ...props }: { name: GlyphKey } & LucideProps) {
  const Icon = MAP[name];
  return <Icon {...props} />;
}
