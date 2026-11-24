import { Skeleton } from "@/ui/primitives/skeleton";
import { skeletonRange, StorefrontShell } from "@/ui/skeletons";

export default function OrderTrackingLoading() {
  return (
    <StorefrontShell label="Loading your order">
      <main className="section-container w-full max-w-2xl flex-1 py-8 md:py-12">
        <Skeleton className="h-4 w-64 max-w-full" />
        <Skeleton className="mt-3 h-9 w-3/4 md:h-10" />
        <Skeleton className="mt-3 h-5 w-full" />

        <div className="mt-6 grid grid-cols-5 gap-1">
          {skeletonRange(5).map((i) => (
            <div key={i} className="flex flex-col items-center gap-1">
              <Skeleton className="h-7 w-7 rounded-full" />
              <Skeleton className="h-3 w-12" />
            </div>
          ))}
        </div>

        <section className="mt-6 rounded-2xl border bg-card p-5">
          <Skeleton className="h-5 w-28" />
          <div className="mt-3 divide-y">
            {skeletonRange(3).map((i) => (
              <div key={i} className="flex justify-between gap-4 py-2">
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-4 w-16" />
              </div>
            ))}
          </div>
          <div className="mt-3 space-y-2 border-t pt-3">
            <div className="flex justify-between">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-4 w-16" />
            </div>
            <div className="flex justify-between">
              <Skeleton className="h-5 w-14" />
              <Skeleton className="h-5 w-20" />
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Skeleton className="h-9 w-44 rounded-full" />
            <Skeleton className="h-9 w-28 rounded-full" />
          </div>
        </section>

        <section className="mt-6 grid gap-4 rounded-2xl border bg-card p-5 sm:grid-cols-2">
          {skeletonRange(2).map((i) => (
            <div key={i} className="space-y-2">
              <Skeleton className="h-5 w-24" />
              <Skeleton className="h-4 w-4/5" />
            </div>
          ))}
        </section>

        <Skeleton className="mt-4 h-11 w-full rounded-full" />
      </main>
    </StorefrontShell>
  );
}
