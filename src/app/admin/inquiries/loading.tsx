import { Skeleton } from "@/ui/primitives/skeleton";
import { AdminHeaderSkeleton, AdminLoading, PillRowSkeleton, skeletonRange } from "@/ui/skeletons";

/** Mirrors inquiries/page.tsx. */
export default function InquiriesLoading() {
  return (
    <AdminLoading className="space-y-6" label="Loading inquiries">
      <AdminHeaderSkeleton
        title="Inquiries"
        description="Gifting, stockist and general enquiries from the website."
      />
      <PillRowSkeleton count={4} itemClassName="h-8 rounded-full" />
      <PillRowSkeleton count={7} itemClassName="h-8 rounded-full" />
      <ul className="space-y-4">
        {skeletonRange(4).map((i) => (
          <li key={i} className="space-y-3 rounded-lg border bg-card p-4">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <Skeleton className="h-5 w-16 rounded" />
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-5 w-14 rounded" />
              <Skeleton className="h-4 w-24" />
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-4 w-40" />
            </div>
            <div className="space-y-1.5">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Skeleton className="h-9 w-36" />
              <Skeleton className="h-9 w-48" />
              <Skeleton className="h-9 w-20" />
            </div>
          </li>
        ))}
      </ul>
    </AdminLoading>
  );
}
