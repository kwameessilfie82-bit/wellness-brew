import { Skeleton } from "@/ui/primitives/skeleton";
import { AdminLoading, skeletonRange } from "@/ui/skeletons";

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3 rounded-xl border bg-card p-4 shadow-xs">
      <h2 className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">{title}</h2>
      {children}
    </section>
  );
}

/** Mirrors orders/[id]/order-detail.tsx. */
export default function OrderDetailLoading() {
  return (
    <AdminLoading className="space-y-4 pb-24" label="Loading order">
      <div className="space-y-2">
        <span className="inline-flex h-10 items-center text-sm text-muted-foreground">← Orders</span>
        <div className="flex flex-wrap items-center gap-2">
          <Skeleton className="h-8 w-40" />
          <Skeleton className="h-6 w-20 rounded-md" />
          <Skeleton className="h-6 w-16 rounded-md" />
        </div>
        <Skeleton className="h-4 w-48" />
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="space-y-4">
          <Card title="Next step">
            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              <Skeleton className="h-12 w-full sm:w-44" />
              <Skeleton className="h-12 w-full sm:w-28" />
            </div>
          </Card>
          <Card title="Message on WhatsApp">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {skeletonRange(4).map((i) => (
                <div key={i} className="flex gap-1">
                  <Skeleton className="h-12 flex-1" />
                  <Skeleton className="size-12" />
                </div>
              ))}
            </div>
          </Card>
          <Card title="Items">
            <ul className="divide-y">
              {skeletonRange(3).map((i) => (
                <li key={i} className="flex items-start justify-between gap-3 py-2">
                  <div className="space-y-1.5">
                    <Skeleton className="h-4 w-44" />
                    <Skeleton className="h-3 w-20" />
                  </div>
                  <Skeleton className="h-4 w-16" />
                </li>
              ))}
            </ul>
            <div className="space-y-2 border-t pt-3">
              {skeletonRange(4).map((i) => (
                <div key={i} className="flex justify-between">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-4 w-16" />
                </div>
              ))}
            </div>
            <Skeleton className="h-12 w-full" />
          </Card>
          <Card title="Timeline">
            <Skeleton className="h-11 w-full" />
            <ul className="space-y-3">
              {skeletonRange(4).map((i) => (
                <li key={i} className="space-y-1.5">
                  <Skeleton className="h-4 w-3/5" />
                  <Skeleton className="h-3 w-32" />
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <div className="space-y-4">
          <Card title="Customer">
            <div className="space-y-2">
              {skeletonRange(5).map((i) => (
                <div key={i} className="grid grid-cols-[6.5rem_1fr] gap-2">
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
              ))}
            </div>
          </Card>
          <Card title="Payment">
            <div className="space-y-2">
              {skeletonRange(3).map((i) => (
                <div key={i} className="grid grid-cols-[6.5rem_1fr] gap-2">
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))}
            </div>
          </Card>
          <Card title="Handled by">
            <Skeleton className="h-11 w-full" />
          </Card>
          <Card title="Customer link">
            <Skeleton className="h-11 w-full" />
            <div className="flex gap-2">
              <Skeleton className="h-11 flex-1" />
              <Skeleton className="h-11 flex-1" />
            </div>
          </Card>
        </div>
      </div>
    </AdminLoading>
  );
}
