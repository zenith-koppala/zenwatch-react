import type { Title } from '../types';
import Card from './Card';

export default function Row({ title, sub, items }: { title: string; sub: string; items: Title[] }) {
  if (!items.length) return null;
  return (
    <div className="mb-11">
      <div className="mb-3.5 flex items-baseline justify-between px-6 md:px-10">
        <h2 className="font-display text-[1.35rem] font-medium">{title}</h2>
        <span className="font-mono text-[0.78rem] text-muted">{sub}</span>
      </div>
      <div className="scrollbar-none flex gap-3.5 overflow-x-auto px-6 pb-5 pt-1.5 [scrollbar-width:none] md:px-10">
        {items.map((t) => (
          <Card key={t.id} title={t} />
        ))}
      </div>
    </div>
  );
}
