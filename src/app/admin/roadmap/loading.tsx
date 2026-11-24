import { Skeleton } from "@/ui/primitives/skeleton";
import { AdminHeaderSkeleton, AdminLoading, skeletonRange } from "@/ui/skeletons";

/** Mirrors roadmap/page.tsx + RoadmapClient. */
export default function RoadmapLoading() {
  return (
    <AdminLoading className="space-y-6" label="Loading roadmap">
      <AdminHeaderSkeleton
        title="90-day roadmap"
        description="Every action, who owns it and when it is due. Change a status and it saves straight away."
      />

      <div className="space-y-3 rounded-xl border bg-card p-4">
        <div className="flex items-baseline justify-between gap-2">
          <Skeleton className="h-5 w-28" />
          <Skeleton className="h-8 w-14" />
        </div>
        <div className="grid grid-cols-2 gap-3 pt-1 sm:grid-cols-4">
          {skeletonRange(4).map((i) => (
            <div key={i} className="flex items-center justify-between">
              <Skeleton className="h-5 w-8 rounded-md" />
              <Skeleton className="h-3.5 w-8" />
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Skeleton className="h-9 w-36" />
        <Skeleton className="h-9 w-36" />
        <Skeleton className="h-9 w-32" />
        <Skeleton className="ml-auto h-9 w-32" />
      </div>

      {skeletonRange(2).map((s) => (
        <section key={s} className="space-y-2">
          <Skeleton className="h-4 w-56" />
          <ul className="divide-y rounded-xl border bg-card">
            {skeletonRange(s === 0 ? 5 : 4).map((i) => (
              <li key={i} className="p-3">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <Skeleton className="h-4 w-4" />
                  <Skeleton className="h-5 w-8 rounded-md" />
                  <div className="min-w-0 flex-1 basis-64 space-y-1.5">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3.5 w-1/3" />
                  </div>
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-8 w-28" />
                  <div className="flex items-center gap-1">
                    <Skeleton className="size-9" />
                    <Skeleton className="size-9" />
                    <Skeleton className="size-9" />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </AdminLoading>
  );
}
