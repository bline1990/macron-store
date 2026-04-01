export default function ProductCardSkeleton() {
  return (
    <div className="border border-neutral-200 rounded-lg overflow-hidden bg-white">
      {/* image */}
      <div className="relative aspect-4/5 bg-neutral-100 animate-pulse">
        <div className="absolute top-3 left-3 h-5 w-14 rounded bg-neutral-200" />
      </div>

      {/* text */}
      <div className="p-4">
        <div className="h-4 w-4/5 bg-neutral-200 rounded animate-pulse" />
        <div className="mt-2 h-4 w-2/3 bg-neutral-200 rounded animate-pulse" />

        <div className="mt-3 flex items-baseline gap-2">
          <div className="h-4 w-16 bg-neutral-200 rounded animate-pulse" />
          <div className="h-3 w-10 bg-neutral-200 rounded animate-pulse" />
        </div>
      </div>

      {/* button */}
      <div className="px-4 pb-4">
        <div className="h-11 w-full rounded-xl bg-neutral-200 animate-pulse" />
      </div>
    </div>
  );
}
