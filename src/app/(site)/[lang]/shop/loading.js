import ProductGridSkeleton from "@/_components/products/ProductGridSkeleton";

export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto px-5 py-10">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="h-9 w-28 bg-neutral-200 rounded animate-pulse" />
          <div className="h-4 w-40 bg-neutral-200 rounded mt-2 animate-pulse" />
        </div>

        <div className="flex items-center gap-3">
          <div className="h-11 w-32 bg-neutral-200 rounded-xl animate-pulse" />
          <div className="h-11 w-40 bg-neutral-200 rounded-xl animate-pulse" />
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-[260px_1fr] gap-8">
        <div className="hidden md:block">
          <div className="h-130 bg-neutral-200 rounded-2xl animate-pulse" />
        </div>

        <div>
          <div className="h-10 bg-neutral-200 rounded-xl animate-pulse" />
          <div className="h-10 bg-neutral-200 rounded-xl mt-3 animate-pulse" />

          <ProductGridSkeleton count={12} />
        </div>
      </div>
    </div>
  );
}
