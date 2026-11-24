import { Skeleton } from "@/ui/primitives/skeleton";
import { AdminHeaderSkeleton, AdminLoading, skeletonRange } from "@/ui/skeletons";

/** Mirrors orders/page.tsx + OrdersInbox. */
export default function OrdersLoading() {
  return (
    <AdminLoading className="space-y-4 sm:space-y-6" label="Loading orders">
      <AdminHeaderSkeleton
        title="Orders"
        description="Orders placed on the website and finished on WhatsApp."
        actions={1}
      />
      <div className="space-y-4">
        <Skeleton className="h-12 w-full rounded-lg" />
        <div className="-mx-4 flex gap-2 overflow-hidden px-4 pb-1 sm:mx-0 sm:px-0">
          {skeletonRange(6).map((i) => (
            <Skeleton key={i} className="h-11 w-32 shrink-0 rounded-full" />
          ))}
        </div>
        <ul className="space-y-3">
          {skeletonRange(6).map((i) => (
            <li key={i} className="rounded-xl border bg-card p-4 shadow-xs">
              <div className="flex items-start justify-between gap-3">
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-4 w-16" />
              </div>
              <div className="mt-1 flex items-baseline justify-between gap-3">
                <div className="space-y-1.5">
                  <Skeleton className="h-5 w-40" />
                  <Skeleton className="h-4 w-28" />
                </div>
                <div className="space-y-1.5">
                  <Skeleton className="ml-auto h-5 w-20" />
                  <Skeleton className="ml-auto h-3.5 w-12" />
                </div>
              </div>
              <Skeleton className="mt-2 h-4 w-44" />
              <div className="mt-3 flex gap-1.5">
                <Skeleton className="h-6 w-20 rounded-md" />
                <Skeleton className="h-6 w-16 rounded-md" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </AdminLoading>
  );
}
