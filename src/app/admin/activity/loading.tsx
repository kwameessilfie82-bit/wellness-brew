import { Skeleton } from "@/ui/primitives/skeleton";
import { AdminHeaderSkeleton, AdminLoading, PillRowSkeleton, skeletonRange } from "@/ui/skeletons";

/** Mirrors activity/page.tsx. */
export default function ActivityLoading() {
  return (
    <AdminLoading className="space-y-6" label="Loading activity">
      <AdminHeaderSkeleton title="Activity" description="Who changed what, newest first." actions={1} />
      <PillRowSkeleton count={9} itemClassName="h-8 rounded-full" />
      <div className="overflow-x-auto rounded-lg border">
        <div className="min-w-[640px] text-sm">
          <div className="flex gap-4 bg-muted/50 px-3 py-2.5">
            <Skeleton className="h-3.5 w-28" />
            <Skeleton className="h-3.5 w-24" />
            <Skeleton className="h-3.5 w-20" />
            <Skeleton className="h-3.5 w-16" />
          </div>
          <div className="divide-y">
            {skeletonRange(10).map((i) => (
              <div key={i} className="flex items-center gap-4 px-3 py-2">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-4 w-2/5" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminLoading>
  );
}
