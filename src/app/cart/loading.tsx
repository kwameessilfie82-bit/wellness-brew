import { Skeleton } from "@/ui/primitives/skeleton";
import { skeletonRange, StorefrontShell } from "@/ui/skeletons";

export default function CartLoading() {
  return (
    <StorefrontShell label="Loading your cart">
      <div className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-6xl">
          <h1 className="mb-8 font-serif text-4xl font-bold text-heading md:text-5xl">Shopping Cart</h1>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-2">
              <div className="mb-4 flex items-center justify-between">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-8 w-24" />
              </div>
              {skeletonRange(3).map((i) => (
                <div key={i} className="flex gap-4 rounded-lg border border-border p-4">
                  <Skeleton className="h-24 w-24 shrink-0 md:h-32 md:w-32" />
                  <div className="min-w-0 flex-1">
                    <Skeleton className="h-6 w-3/5" />
                    <Skeleton className="mt-2 h-6 w-20" />
                    <div className="mt-4 flex items-center gap-3">
                      <Skeleton className="h-9 w-9" />
                      <Skeleton className="h-5 w-12" />
                      <Skeleton className="h-9 w-9" />
                    </div>
                  </div>
                  <div className="flex flex-col items-end justify-between">
                    <Skeleton className="h-9 w-9" />
                    <Skeleton className="h-7 w-20" />
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-24 rounded-lg border border-border p-6">
                <h2 className="mb-6 font-serif text-2xl font-bold">Order Summary</h2>
                <div className="mb-6">
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-6 w-24" />
                    <Skeleton className="h-6 w-24" />
                  </div>
                  <Skeleton className="mt-3 h-4 w-full" />
                </div>
                <Skeleton className="h-10 w-full" />
                <Skeleton className="mx-auto mb-3 mt-3 h-3.5 w-3/4" />
                <Skeleton className="h-10 w-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </StorefrontShell>
  );
}
