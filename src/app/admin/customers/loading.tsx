import { Skeleton } from "@/ui/primitives/skeleton";
import { AdminLoading, skeletonRange, TableSkeleton } from "@/ui/skeletons";

/** Mirrors customers/page.client.tsx. */
export default function CustomersLoading() {
  return (
    <AdminLoading className="space-y-6" label="Loading users">
      <Skeleton className="h-5 w-96 max-w-full" />

      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Users</h1>
        <div className="flex items-center gap-3">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="h-9 w-40" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
        {skeletonRange(4).map((i) => (
          <div key={i} className="rounded-xl border border-border/60 bg-card py-6 shadow-sm">
            <div className="flex flex-col items-center space-y-3 px-4">
              <Skeleton className="h-8 w-10" />
              <Skeleton className="h-4 w-24" />
            </div>
          </div>
        ))}
      </div>

      <Skeleton className="h-9 w-full max-w-sm" />

      <TableSkeleton rows={8} columns={6} />
    </AdminLoading>
  );
}
