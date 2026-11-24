import { Skeleton } from "@/ui/primitives/skeleton";
import { AdminHeaderSkeleton, AdminLoading, skeletonRange } from "@/ui/skeletons";

/** Mirrors journal/page.tsx. */
export default function JournalLoading() {
  return (
    <AdminLoading className="space-y-6" label="Loading journal">
      <AdminHeaderSkeleton
        title="Brew Journal"
        description="Articles that bring tea lovers (and Google) to the shop."
        actions={1}
      />
      <div className="rounded-xl border bg-card">
        <div className="flex items-center gap-4 border-b px-4 py-3">
          <div className="flex-[3]">
            <Skeleton className="h-4 w-12" />
          </div>
          <div className="flex-1">
            <Skeleton className="h-4 w-14" />
          </div>
          <div className="flex-1">
            <Skeleton className="h-4 w-20" />
          </div>
          <div className="flex-1">
            <Skeleton className="h-4 w-16" />
          </div>
        </div>
        {skeletonRange(8).map((i) => (
          <div key={i} className="flex items-center gap-4 border-b px-4 py-3 last:border-b-0">
            <div className="flex-[3] space-y-1.5">
              <Skeleton className="h-4 w-3/5" />
              <Skeleton className="h-3 w-2/5" />
            </div>
            <div className="flex-1">
              <Skeleton className="h-5 w-16 rounded-md" />
            </div>
            <div className="flex-1">
              <Skeleton className="h-4 w-24" />
            </div>
            <div className="flex-1">
              <Skeleton className="h-4 w-24" />
            </div>
          </div>
        ))}
      </div>
    </AdminLoading>
  );
}
