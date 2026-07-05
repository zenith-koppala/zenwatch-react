export default function RowSkeleton({ title }: { title: string }) {
  return (
    <div className="mb-11" aria-busy="true" aria-label={`Loading ${title}`}>
      <div className="mb-3.5 px-6 md:px-10">
        <div className="h-6 w-40 animate-pulse rounded bg-ink3" />
      </div>
      <div className="flex gap-3.5 overflow-hidden px-6 pb-5 pt-1.5 md:px-10">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="w-[210px] shrink-0 md:w-[230px]">
            <div className="h-[118px] animate-pulse rounded-lg bg-ink3 md:h-[130px]" />
            <div className="mt-2 h-4 w-3/4 animate-pulse rounded bg-ink3" />
            <div className="mt-2 h-3 w-1/2 animate-pulse rounded bg-ink3" />
          </div>
        ))}
      </div>
    </div>
  );
}
