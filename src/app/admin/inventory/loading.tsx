import { Skeleton } from "@/ui/primitives/skeleton";
import { AdminHeaderSkeleton, AdminLoading, CardSkeleton, skeletonRange } from "@/ui/skeletons";

/** Mirrors inventory/page.tsx: InventoryStatsBar + EnhancedInventoryManagement. */
export default function InventoryLoading() {
  return (
    <AdminLoading className="space-y-6" label="Loading inventory">
      <AdminHeaderSkeleton
        title="Product catalog & inventory"
        description="Full control over what customers see — products, stock, pricing, and availability."
        actions={1}
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {skeletonRange(4).map((i) => (
          <div key={i} className="admin-stat-card">
            <Skeleton className="h-5 w-5 shrink-0" />
            <div className="space-y-1.5">
              <Skeleton className="h-7 w-10" />
              <Skeleton className="h-3.5 w-24" />
            </div>
          </div>
        ))}
      </div>

      <div className="admin-panel">
        <div className="space-y-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:justify-end">
              <Skeleton className="h-9 w-full sm:w-36" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
            {skeletonRange(4).map((i) => (
              <div key={i} className="rounded-xl border border-border/50 bg-card py-6 shadow-sm">
                <div className="flex flex-col items-center space-y-3 px-4">
                  <Skeleton className="h-8 w-12" />
                  <Skeleton className="h-4 w-28" />
                </div>
              </div>
            ))}
          </div>

          <CardSkeleton title="Filters">
            <div className="flex flex-col gap-4 sm:flex-row">
              {skeletonRange(3).map((i) => (
                <div key={i} className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-9 w-full" />
                </div>
              ))}
            </div>
          </CardSkeleton>

          <CardSkeleton title="Product Inventory" description="Manage your product inventory and stock levels">
            <div className="overflow-hidden rounded-md border">
              <div className="min-w-[960px]">
                <div className="flex items-center gap-4 border-b px-3 py-3">
                  {skeletonRange(11).map((c) => (
                    <Skeleton key={c} className="h-4 flex-1" />
                  ))}
                </div>
                {skeletonRange(7).map((r) => (
                  <div key={r} className="flex items-center gap-4 border-b px-3 py-3 last:border-b-0">
                    <div className="flex flex-[2] items-center gap-3">
                      <Skeleton className="h-10 w-10 shrink-0 rounded-md" />
                      <div className="flex-1 space-y-1.5">
                        <Skeleton className="h-4 w-32" />
                        <Skeleton className="h-3.5 w-20" />
                      </div>
                    </div>
                    {skeletonRange(9).map((c) => (
                      <Skeleton key={c} className="h-4 flex-1" />
                    ))}
                    <Skeleton className="h-8 flex-1" />
                  </div>
                ))}
              </div>
            </div>
          </CardSkeleton>
        </div>
      </div>
    </AdminLoading>
  );
}
