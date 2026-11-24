import { Skeleton } from "@/ui/primitives/skeleton";
import { AdminLoading, CardSkeleton, skeletonRange } from "@/ui/skeletons";

/** Mirrors ui/components/admin/category-management.tsx. */
export default function CategoriesLoading() {
  return (
    <AdminLoading className="space-y-6" label="Loading categories">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Categories</h1>
          <p className="mt-1 text-muted-foreground">Manage your product categories and organization</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Skeleton className="h-9 w-28" />
          <Skeleton className="h-9 w-36" />
        </div>
      </div>

      <div className="rounded-xl border bg-card py-6 shadow-sm">
        <div className="px-6">
          <Skeleton className="h-9 w-full" />
        </div>
      </div>

      <CardSkeleton title="All Categories" description="Manage your product categories and their settings">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
          {skeletonRange(10).map((i) => (
            <div key={i} className="overflow-hidden rounded-lg border bg-card shadow-sm">
              <Skeleton className="aspect-[4/3] w-full rounded-none" />
              <div className="space-y-2 p-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1.5">
                    <Skeleton className="h-5 w-24" />
                    <Skeleton className="h-3.5 w-20" />
                  </div>
                  <Skeleton className="h-5 w-16 rounded-md" />
                </div>
                <Skeleton className="h-4 w-full" />
              </div>
              <div className="flex items-center justify-between border-t p-3">
                <Skeleton className="h-5 w-20" />
                <div className="flex gap-2">
                  <Skeleton className="h-8 w-12" />
                  <Skeleton className="h-8 w-16" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardSkeleton>
    </AdminLoading>
  );
}
