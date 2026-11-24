import { Skeleton } from "@/ui/primitives/skeleton";
import { FormCardSkeleton, PageShellSkeleton, skeletonRange } from "@/ui/skeletons";

export default function GiftingLoading() {
  return (
    <PageShellSkeleton label="Loading" subtitleLines={2}>
      <Skeleton className="mb-12 aspect-[16/9] rounded-2xl" />

      <section className="mb-14">
        <h2 className="mb-6 font-serif text-2xl font-bold">Gift options</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {skeletonRange(2).map((i) => (
            <article key={i} className="flex flex-col overflow-hidden rounded-2xl border bg-card">
              <Skeleton className="aspect-[4/3] rounded-none" />
              <div className="flex flex-1 flex-col gap-2 p-5">
                <Skeleton className="h-6 w-2/3" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
                <div className="mt-auto grid grid-cols-2 gap-2 pt-3">
                  <Skeleton className="h-10 w-full" />
                  <Skeleton className="h-10 w-full" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <FormCardSkeleton title="Request a quote" fields={5} />
    </PageShellSkeleton>
  );
}
