import { Skeleton } from "@/ui/primitives/skeleton";
import { PageShellSkeleton, skeletonRange } from "@/ui/skeletons";

export default function TeaFinderLoading() {
  return (
    <PageShellSkeleton label="Loading" subtitleLines={1}>
      <div className="space-y-6">
        <Skeleton className="h-2 w-full rounded-full" />
        <Skeleton className="h-8 w-3/4" />
        <div className="grid gap-3 sm:grid-cols-2">
          {skeletonRange(4).map((i) => (
            <Skeleton key={i} className="h-16 rounded-xl" />
          ))}
        </div>
      </div>
    </PageShellSkeleton>
  );
}
