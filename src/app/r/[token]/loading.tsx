import { Skeleton, SkeletonRegion } from "@/ui/primitives/skeleton";

export default function RiderLoading() {
  return (
    <SkeletonRegion label="Loading delivery" className="mx-auto max-w-md space-y-4 p-4">
      <header>
        <p className="text-sm text-muted-foreground">Delivery</p>
        <Skeleton className="mt-1 h-8 w-48" />
        <Skeleton className="mt-2 h-4 w-32" />
      </header>

      <section className="rounded-xl border p-4">
        <Skeleton className="h-6 w-1/2" />
        <Skeleton className="mt-3 h-5 w-full" />
        <Skeleton className="mt-1.5 h-5 w-2/3" />
        <div className="mt-3 grid grid-cols-3 gap-2">
          <Skeleton className="h-10 rounded-lg" />
          <Skeleton className="h-10 rounded-lg" />
          <Skeleton className="h-10 rounded-lg" />
        </div>
      </section>

      <section className="rounded-xl border p-4">
        <Skeleton className="h-5 w-20" />
        <Skeleton className="mt-2 h-4 w-3/5" />
        <Skeleton className="mt-1.5 h-4 w-1/2" />
        <Skeleton className="mt-3 h-6 w-2/3" />
      </section>

      <Skeleton className="h-12 w-full rounded-xl" />
    </SkeletonRegion>
  );
}
