import { Skeleton } from "@/ui/primitives/skeleton";
import { AdminLoading, skeletonRange } from "@/ui/skeletons";

/** Mirrors invoice-generator/invoice-generator-client.tsx (Products tab). */
export default function InvoiceGeneratorLoading() {
  return (
    <AdminLoading className="bg-background" label="Loading invoice generator">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex flex-col space-y-4 lg:flex-row lg:items-center lg:justify-between lg:space-y-0">
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <Skeleton className="h-12 w-12 flex-shrink-0 rounded-lg" />
            <div className="min-w-0 flex-1 space-y-2">
              <Skeleton className="h-8 w-48" />
              <p className="mt-1 text-sm text-muted-foreground">
                Professional invoice management for your healthy and tasty teas
              </p>
            </div>
          </div>
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
            <Skeleton className="h-10 w-full sm:w-36" />
            <Skeleton className="h-10 w-full sm:w-28" />
            <Skeleton className="h-10 w-full sm:w-40" />
          </div>
        </div>

        <div className="space-y-6">
          <div className="grid w-full max-w-md grid-cols-3 gap-1 rounded-lg bg-muted p-[3px]">
            {skeletonRange(3).map((i) => (
              <Skeleton key={i} className="h-7 rounded-md" />
            ))}
          </div>

          <div className="space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row">
              <Skeleton className="h-9 flex-1" />
              <Skeleton className="h-9 w-full sm:w-48" />
            </div>
            <Skeleton className="h-5 w-32" />
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {skeletonRange(6).map((i) => (
              <div key={i} className="overflow-hidden rounded-xl border bg-card shadow-sm">
                <Skeleton className="aspect-square rounded-none" />
                <div className="space-y-3 p-4">
                  <Skeleton className="h-5 w-2/3" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-9 w-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminLoading>
  );
}
