import { Skeleton } from "@/ui/primitives/skeleton";
import { SkeletonText, skeletonRange, StorefrontShell } from "@/ui/skeletons";

export default function AboutLoading() {
  return (
    <StorefrontShell label="Loading">
      <section className="py-20 md:py-32">
        <div className="section-container">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <Skeleton className="mx-auto mb-6 h-12 w-3/4 md:h-14" />
            <SkeletonText lines={3} lineClassName="h-6" />
          </div>

          <div className="mb-16 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            {skeletonRange(3).map((i) => (
              <Skeleton key={i} className="h-64 rounded-lg" />
            ))}
          </div>

          <div className="grid gap-12 md:grid-cols-2">
            {skeletonRange(2).map((i) => (
              <div key={i}>
                <Skeleton className="mb-4 h-9 w-2/3" />
                <SkeletonText lines={6} lineClassName="h-5" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </StorefrontShell>
  );
}
