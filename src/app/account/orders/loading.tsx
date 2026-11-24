import { Skeleton } from "@/ui/primitives/skeleton";
import { AccountPageFrame, CardSkeleton, skeletonRange } from "@/ui/skeletons";

export default function OrdersLoading() {
  return (
    <AccountPageFrame title="Order History" label="Loading your orders">
      <div className="space-y-6">
        {skeletonRange(3).map((i) => (
          <CardSkeleton key={i}>
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-2">
                <Skeleton className="h-6 w-36" />
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-56 max-w-full" />
              </div>
              <Skeleton className="h-5 w-20 rounded-md" />
            </div>
            <div className="mb-4 space-y-3">
              {skeletonRange(i === 0 ? 2 : 1).map((j) => (
                <div key={j} className="flex gap-3">
                  <Skeleton className="h-16 w-16 shrink-0" />
                  <div className="min-w-0 flex-1 space-y-2">
                    <Skeleton className="h-5 w-2/3" />
                    <Skeleton className="h-4 w-16" />
                  </div>
                  <Skeleton className="h-5 w-16" />
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-border pt-4">
              <span className="font-semibold">Total</span>
              <Skeleton className="h-7 w-24" />
            </div>
            <Skeleton className="mt-4 h-9 w-full sm:w-28" />
          </CardSkeleton>
        ))}
      </div>
    </AccountPageFrame>
  );
}
