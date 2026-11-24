import { Skeleton } from "@/ui/primitives/skeleton";
import { ProductGridSkeleton, SkeletonText, StorefrontShell } from "@/ui/skeletons";

export default function ProductLoading() {
  return (
    <StorefrontShell label="Loading product">
      <div className="section-container py-6">
        <div className="flex items-center gap-2">
          <Skeleton className="h-4 w-12" />
          <span className="text-muted-foreground" aria-hidden>
            /
          </span>
          <Skeleton className="h-4 w-10" />
          <span className="text-muted-foreground" aria-hidden>
            /
          </span>
          <Skeleton className="h-4 w-28" />
        </div>
      </div>

      <div className="section-container pb-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <Skeleton className="aspect-square rounded-2xl" />

          <div className="flex flex-col justify-center space-y-6">
            <Skeleton className="h-4 w-28" />
            <div className="space-y-3">
              <Skeleton className="h-10 w-4/5 md:h-12" />
              <Skeleton className="h-10 w-1/2 md:h-12" />
            </div>
            <Skeleton className="h-5 w-40" />
            <SkeletonText lines={4} lineClassName="h-5" />

            <div className="flex flex-wrap items-center gap-4 border-y border-border py-6">
              <Skeleton className="h-10 w-32" />
              <Skeleton className="h-6 w-20 rounded-full" />
              <Skeleton className="h-4 w-full max-w-sm" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Skeleton className="h-16 rounded-xl" />
              <Skeleton className="h-16 rounded-xl" />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Skeleton className="h-12 w-full rounded-full sm:w-56" />
              <Skeleton className="h-12 w-full rounded-full sm:w-44" />
            </div>
          </div>
        </div>

        <section className="mt-20 grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="mb-6 font-serif text-3xl font-bold text-heading">Reviews</h2>
            <div className="space-y-4">
              <Skeleton className="h-24 rounded-2xl" />
              <Skeleton className="h-24 rounded-2xl" />
            </div>
          </div>
          <Skeleton className="h-72 rounded-2xl" />
        </section>

        <section className="mt-20">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="font-serif text-3xl font-bold text-heading">You May Also Like</h2>
            <Skeleton className="h-10 w-40 rounded-full" />
          </div>
          <ProductGridSkeleton count={4} className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4" />
        </section>
      </div>
    </StorefrontShell>
  );
}
