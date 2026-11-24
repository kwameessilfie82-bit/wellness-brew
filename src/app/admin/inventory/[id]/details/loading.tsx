import { Skeleton } from "@/ui/primitives/skeleton";
import { AdminHeaderSkeleton, AdminLoading, CardSkeleton, FieldSkeleton, skeletonRange } from "@/ui/skeletons";

/** Mirrors inventory/[id]/details/page.tsx + DetailsEditor. */
export default function ProductDetailsLoading() {
  return (
    <AdminLoading className="space-y-6" label="Loading product details">
      <span className="inline-flex h-8 items-center px-3 text-sm font-medium">← Catalog</span>
      <AdminHeaderSkeleton
        description="Facts customers see on the product page. Fill everything to reach a green completeness score."
        actions={1}
      />

      <div className="rounded-xl border p-4">
        <Skeleton className="h-5 w-40" />
        <Skeleton className="mt-2 h-4 w-72 max-w-full" />
      </div>

      <CardSkeleton title="Facts" description="Ingredients, taste and pack information.">
        <div className="grid gap-4 sm:grid-cols-2">
          <FieldSkeleton tall className="sm:col-span-2" />
          <FieldSkeleton tall className="sm:col-span-2" />
          <FieldSkeleton />
          <FieldSkeleton />
          <FieldSkeleton />
          <FieldSkeleton />
          <FieldSkeleton className="sm:col-span-2" />
          <FieldSkeleton tall className="sm:col-span-2" />
        </div>
      </CardSkeleton>

      <CardSkeleton title="Brewing guide" description="Shown as quick facts next to the buy button.">
        <div className="grid gap-4 sm:grid-cols-4">
          {skeletonRange(4).map((i) => (
            <FieldSkeleton key={i} />
          ))}
        </div>
      </CardSkeleton>

      <CardSkeleton
        title="Taxonomy"
        description="Tags power shop filters and the Tea Finder. Edit the lists in Settings → Taxonomy."
      >
        <div className="space-y-4">
          {skeletonRange(3).map((i) => (
            <div key={i} className="space-y-2">
              <Skeleton className="h-4 w-24" />
              <div className="flex flex-wrap gap-2">
                {skeletonRange(5).map((j) => (
                  <Skeleton key={j} className="h-8 w-20 rounded-full" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </CardSkeleton>

      <CardSkeleton
        title="Product FAQ"
        description="Questions shown on the product page (and to Google as FAQ results)."
      >
        <div className="space-y-3">
          <Skeleton className="h-24 w-full rounded-lg" />
          <Skeleton className="h-24 w-full rounded-lg" />
          <Skeleton className="h-9 w-32" />
        </div>
        <div className="-mx-6 mt-6 flex items-center justify-end gap-2 border-t px-6 pt-3">
          <Skeleton className="h-9 w-24" />
          <Skeleton className="h-9 w-24" />
        </div>
      </CardSkeleton>
    </AdminLoading>
  );
}
