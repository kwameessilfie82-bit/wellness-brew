import { Skeleton } from "@/ui/primitives/skeleton";
import { FormCardSkeleton, PageShellSkeleton, skeletonRange } from "@/ui/skeletons";

export default function StockistsLoading() {
  return (
    <PageShellSkeleton label="Loading" subtitleLines={2}>
      <div className="mb-14 space-y-10">
        <section>
          <Skeleton className="mb-4 h-7 w-32" />
          <ul className="grid gap-4 sm:grid-cols-2">
            {skeletonRange(4).map((i) => (
              <li key={i} className="rounded-xl border bg-card p-4">
                <Skeleton className="h-5 w-2/3" />
                <Skeleton className="mt-2 h-4 w-full" />
                <div className="mt-3 flex gap-4">
                  <Skeleton className="h-4 w-14" />
                  <Skeleton className="h-4 w-24" />
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <FormCardSkeleton fields={4} />
    </PageShellSkeleton>
  );
}
