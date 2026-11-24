import { Skeleton } from "@/ui/primitives/skeleton";
import {
  AdminLoading,
  CardSkeleton,
  ChartSkeleton,
  skeletonRange,
  StatTilesSkeleton,
} from "@/ui/skeletons";

function RankedSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <ul className="space-y-3">
      {skeletonRange(rows).map((i) => (
        <li key={i} className="space-y-1.5">
          <div className="flex items-center justify-between gap-3">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-4 w-16" />
          </div>
          <Skeleton className="h-2 w-full rounded-full" />
        </li>
      ))}
    </ul>
  );
}

/** Mirrors analytics/page.tsx (also used for /admin/stats, which redirects there). */
export default function AnalyticsLoading() {
  return (
    <AdminLoading className="space-y-8" label="Loading analytics">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">Analytics</h1>
          <Skeleton className="mt-2 h-5 w-96 max-w-full" />
        </div>
        <div className="inline-flex gap-1 rounded-lg border bg-card p-1">
          {skeletonRange(4).map((i) => (
            <Skeleton key={i} className="h-8 w-16 rounded-md" />
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <Skeleton className="h-9 w-32" />
          <Skeleton className="h-9 w-44" />
        </div>
      </div>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Sales</h2>
        <StatTilesSkeleton count={4} />
        <CardSkeleton title="Revenue by day" description="Invoices created by hand plus WhatsApp orders once confirmed">
          <ChartSkeleton height={240} />
        </CardSkeleton>
        <div className="grid gap-6 lg:grid-cols-2">
          <CardSkeleton title="Best sellers" description="Top products by revenue">
            <RankedSkeleton />
          </CardSkeleton>
          <CardSkeleton title="By category" description="Where the revenue comes from">
            <RankedSkeleton />
          </CardSkeleton>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">WhatsApp orders</h2>
        <StatTilesSkeleton count={4} />
        <div className="grid gap-6 lg:grid-cols-2">
          <CardSkeleton title="Order journey" description="How many orders reach each step">
            <RankedSkeleton rows={6} />
          </CardSkeleton>
          <CardSkeleton title="Orders by day" description="Orders placed on the website">
            <ChartSkeleton height={240} />
          </CardSkeleton>
          <CardSkeleton
            title="Busiest days"
            description="Orders by day of the week — plan stock and riders around these"
          >
            <ChartSkeleton height={200} bars={7} />
          </CardSkeleton>
          <CardSkeleton title="Where orders go" description="Top delivery areas">
            <RankedSkeleton />
          </CardSkeleton>
          <CardSkeleton title="How customers want to pay" description="Choice made when ordering">
            <RankedSkeleton rows={3} />
          </CardSkeleton>
          <CardSkeleton title="Why orders were cancelled" description="Fix the top reason first">
            <RankedSkeleton rows={3} />
          </CardSkeleton>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Customers &amp; stock</h2>
        <StatTilesSkeleton count={4} />
        <div className="grid gap-6 lg:grid-cols-2">
          <CardSkeleton title="Top customers" description="By confirmed order value this period">
            <RankedSkeleton />
          </CardSkeleton>
          <CardSkeleton title="Restock soon" description="At or below each product's low-stock level">
            <RankedSkeleton />
          </CardSkeleton>
        </div>
      </section>
    </AdminLoading>
  );
}
