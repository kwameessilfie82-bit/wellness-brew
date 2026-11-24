import { Skeleton } from "@/ui/primitives/skeleton";
import {
  AdminHeaderSkeleton,
  AdminLoading,
  CardSkeleton,
  ChartSkeleton,
  skeletonRange,
  StatTilesSkeleton,
} from "@/ui/skeletons";

/** Mirrors kpis/page.tsx + KpisClient. */
export default function KpisLoading() {
  return (
    <AdminLoading className="space-y-8" label="Loading KPI tracker">
      <AdminHeaderSkeleton
        title="KPI tracker"
        description="Type in the weekly numbers from Instagram, Facebook, LinkedIn and WhatsApp. Website numbers fill in by themselves."
      />

      <div className="flex flex-wrap items-center gap-2">
        <Skeleton className="size-9" />
        <div className="flex min-w-44 flex-col items-center gap-1.5">
          <Skeleton className="h-4 w-36" />
          <Skeleton className="h-3 w-24" />
        </div>
        <Skeleton className="size-9" />
        <Skeleton className="h-9 w-40" />
      </div>

      <section className="space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold">Numbers you type in</h2>
            <p className="text-sm text-muted-foreground">
              Enter 0 only when the real result is 0. Leave unknown numbers blank.
            </p>
          </div>
          <Skeleton className="h-9 w-32" />
        </div>
        <div className="overflow-x-auto rounded-xl border bg-card">
          <div className="min-w-[1100px] text-sm">
            <div className="flex items-center gap-2 border-b p-2">
              <Skeleton className="h-3.5 w-16 shrink-0" />
              {skeletonRange(15).map((i) => (
                <Skeleton key={i} className="h-3.5 w-20 shrink-0" />
              ))}
            </div>
            {skeletonRange(5).map((r) => (
              <div key={r} className="flex items-center gap-2 border-b p-1 last:border-0">
                <Skeleton className="h-4 w-16 shrink-0" />
                {skeletonRange(11).map((c) => (
                  <Skeleton key={c} className="h-8 w-24 shrink-0" />
                ))}
                {skeletonRange(4).map((c) => (
                  <Skeleton key={c} className="h-4 w-12 shrink-0" />
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <div>
          <h2 className="text-lg font-semibold">From the website (automatic)</h2>
          <p className="text-sm text-muted-foreground">Changes are compared with the week before.</p>
        </div>
        <StatTilesSkeleton count={5} className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5" />
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Last 12 weeks</h2>
        <div className="grid gap-6 lg:grid-cols-2">
          <CardSkeleton title="Revenue" description="Confirmed website orders, GHS">
            <ChartSkeleton height={240} bars={12} />
          </CardSkeleton>
          <CardSkeleton title="Orders and WhatsApp clicks" description="Are clicks turning into orders?">
            <ChartSkeleton height={240} bars={12} />
          </CardSkeleton>
          <CardSkeleton title className="lg:col-span-2" description headerAction>
            <ChartSkeleton height={240} bars={12} />
          </CardSkeleton>
        </div>
      </section>

      <section className="space-y-3">
        <div>
          <h2 className="text-lg font-semibold">A/B test: homepage headline</h2>
          <p className="text-sm text-muted-foreground">
            Last 12 weeks. Click rate is how many visitors pressed the main button.
          </p>
        </div>
        <div className="overflow-x-auto rounded-xl border bg-card">
          <div className="flex items-center justify-between gap-4 border-b p-3">
            <Skeleton className="h-3.5 w-16" />
            <Skeleton className="h-3.5 w-12" />
            <Skeleton className="h-3.5 w-12" />
            <Skeleton className="h-3.5 w-16" />
          </div>
          {skeletonRange(2).map((r) => (
            <div key={r} className="flex items-center justify-between gap-4 border-b p-3 last:border-0">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-4 w-12" />
              <Skeleton className="h-4 w-12" />
              <Skeleton className="h-4 w-14" />
            </div>
          ))}
        </div>
      </section>
    </AdminLoading>
  );
}
