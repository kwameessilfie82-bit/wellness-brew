import { Skeleton } from "@/ui/primitives/skeleton";
import {
  AdminLoading,
  CardSkeleton,
  ChartSkeleton,
  ListRowsSkeleton,
  skeletonRange,
  StatTilesSkeleton,
} from "@/ui/skeletons";

/** Mirrors app/admin/page.tsx (dashboard). */
export default function AdminDashboardLoading() {
  return (
    <AdminLoading className="space-y-8" label="Loading dashboard">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-2">
          <Skeleton className="h-8 w-64 sm:h-9" />
          <Skeleton className="h-5 w-80 max-w-full" />
        </div>
        <div className="flex flex-wrap gap-2">
          <Skeleton className="h-9 w-36" />
          <Skeleton className="h-9 w-36" />
        </div>
      </div>

      <StatTilesSkeleton count={5} className="grid grid-cols-2 gap-3 lg:grid-cols-5" />

      <section className="space-y-3">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="text-lg font-semibold">Quick access</h2>
          <Skeleton className="h-3.5 w-40" />
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
          {skeletonRange(6).map((i) => (
            <div key={i} className="flex flex-col gap-2 rounded-xl border bg-card p-4">
              <Skeleton className="h-9 w-9 rounded-lg" />
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-3 w-14" />
            </div>
          ))}
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-5">
        <CardSkeleton
          className="xl:col-span-3"
          title="Recent orders"
          description="Newest WhatsApp orders"
          headerAction
        >
          <div className="-mx-6">
            <ListRowsSkeleton rows={6} />
          </div>
        </CardSkeleton>
        <div className="space-y-6 xl:col-span-2">
          <CardSkeleton title="Sales, last 14 days" description>
            <ChartSkeleton height={180} />
          </CardSkeleton>
          <CardSkeleton title="Running low" description="At or below the low-stock level" headerAction>
            <ul className="space-y-3">
              {skeletonRange(4).map((i) => (
                <li key={i} className="flex items-center justify-between gap-3">
                  <Skeleton className={i % 2 ? "h-4 w-32" : "h-4 w-44"} />
                  <Skeleton className="h-5 w-16 rounded-md" />
                </li>
              ))}
            </ul>
          </CardSkeleton>
        </div>
      </div>
    </AdminLoading>
  );
}
