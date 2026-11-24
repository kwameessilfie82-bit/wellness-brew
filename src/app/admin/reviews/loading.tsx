import { Skeleton } from "@/ui/primitives/skeleton";
import { AdminHeaderSkeleton, AdminLoading, PillRowSkeleton, skeletonRange } from "@/ui/skeletons";

/** Mirrors reviews/page.tsx. */
export default function ReviewsLoading() {
  return (
    <AdminLoading className="space-y-6" label="Loading reviews">
      <AdminHeaderSkeleton
        title="Reviews"
        description="Approve reviews before they appear on product pages and the homepage."
      />
      <PillRowSkeleton count={3} itemClassName="h-8 rounded-full" />
      <ul className="space-y-4">
        {skeletonRange(4).map((i) => (
          <li key={i} className="space-y-3 rounded-lg border bg-card p-4">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-4 w-24" />
            </div>
            <div className="space-y-1.5">
              <Skeleton className="h-5 w-48" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
            <Skeleton className="h-3.5 w-56" />
            <div className="flex flex-wrap gap-2">
              <Skeleton className="h-8 w-20" />
              <Skeleton className="h-8 w-20" />
              <Skeleton className="h-8 w-24" />
            </div>
          </li>
        ))}
      </ul>
    </AdminLoading>
  );
}
