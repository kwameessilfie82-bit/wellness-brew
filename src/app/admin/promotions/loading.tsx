import { Skeleton } from "@/ui/primitives/skeleton";
import { AdminHeaderSkeleton, AdminLoading, skeletonRange } from "@/ui/skeletons";

/** Mirrors promotions/page.tsx + PromotionsClient. */
export default function PromotionsLoading() {
  return (
    <AdminLoading className="space-y-6" label="Loading promotions">
      <AdminHeaderSkeleton
        title="Promotions"
        description="Discount codes, referral codes (with a shareable link) and bundle deals. Customers enter codes at checkout."
      />
      <div className="flex justify-end">
        <Skeleton className="h-9 w-32" />
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {skeletonRange(6).map((i) => (
          <div key={i} className="space-y-3 rounded-xl border bg-card p-4">
            <div className="flex items-start justify-between gap-2">
              <div className="space-y-1.5">
                <Skeleton className="h-5 w-28" />
                <Skeleton className="h-4 w-40" />
              </div>
              <Skeleton className="h-5 w-16 rounded-md" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              {skeletonRange(3).map((j) => (
                <div key={j} className="space-y-1.5">
                  <Skeleton className="h-4 w-10" />
                  <Skeleton className="h-5 w-12" />
                </div>
              ))}
            </div>
            <Skeleton className="h-3.5 w-3/4" />
            <div className="flex flex-wrap gap-2">
              <Skeleton className="h-8 w-16" />
              <Skeleton className="h-8 w-24" />
            </div>
          </div>
        ))}
      </div>
    </AdminLoading>
  );
}
