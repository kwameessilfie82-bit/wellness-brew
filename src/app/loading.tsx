import { Skeleton } from "@/ui/primitives/skeleton";
import { ProductGridSkeleton, StorefrontShell } from "@/ui/skeletons";

export default function HomeLoading() {
  return (
    <StorefrontShell label="Loading">
      <section className="relative overflow-hidden bg-background pb-10 pt-6 md:pb-20 md:pt-24">
        <div className="section-container relative z-10 grid grid-cols-[minmax(0,1fr)] items-center gap-2 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-8">
          <div className="order-2 min-w-0 md:order-1 md:max-w-2xl">
            <div className="flex flex-col items-center text-center md:items-start md:text-left">
              <Skeleton className="mb-4 h-8 w-48 rounded-full md:mb-6" />
              <Skeleton className="mb-3 h-12 w-full max-w-md sm:h-14 md:h-16 lg:h-20 lg:max-w-xl" />
              <Skeleton className="mb-4 h-12 w-3/4 max-w-sm sm:h-14 md:mb-6 md:h-16 lg:h-20 lg:max-w-lg" />
              <div className="mb-6 w-full max-w-md space-y-2 md:mb-8 md:max-w-xl">
                <Skeleton className="h-5 w-full md:h-6" />
                <Skeleton className="h-5 w-4/5 md:h-6" />
              </div>
              <Skeleton className="mb-6 h-8 w-44 rounded-full md:mb-8" />
              <div className="grid w-full max-w-md grid-cols-2 gap-3 sm:flex sm:max-w-none sm:justify-center md:justify-start">
                <Skeleton className="h-12 rounded-full sm:w-44" />
                <Skeleton className="h-12 rounded-full sm:w-44" />
              </div>
            </div>
          </div>
          <div className="relative order-1 min-w-0 md:order-2">
            <Skeleton className="h-[min(42svh,340px)] w-full rounded-3xl sm:h-[420px] md:h-[600px] lg:h-[640px]" />
          </div>
        </div>
      </section>

      <section className="relative bg-background py-12 md:py-20">
        <div className="section-container">
          <div className="mb-12">
            <Skeleton className="mb-3 h-4 w-24" />
            <Skeleton className="h-10 w-72 max-w-full" />
            <Skeleton className="mt-3 h-5 w-96 max-w-full" />
          </div>
          <ProductGridSkeleton count={4} />
        </div>
      </section>
    </StorefrontShell>
  );
}
