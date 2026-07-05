import { posterGradient } from '../lib/palette';

export default function Avatar({
  seed,
  label,
  size = 32,
}: {
  seed: number;
  label: string;
  size?: number;
}) {
  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-lg font-bold text-ink"
      style={{
        width: size,
        height: size,
        background: posterGradient(seed),
        fontSize: size * 0.4,
      }}
    >
      {label.slice(0, 1).toUpperCase()}
    </div>
  );
}
