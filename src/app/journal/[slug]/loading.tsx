import { Skeleton } from "@/ui/primitives/skeleton";
import { SkeletonText, StorefrontShell } from "@/ui/skeletons";

export default function JournalPostLoading() {
  return (
    <StorefrontShell label="Loading article">
      <main className="flex-1 py-16 md:py-24">
        <article className="section-container">
          <div className="mx-auto max-w-3xl">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
              Brew Journal
            </nav>
            <div className="mb-4 space-y-3">
              <Skeleton className="h-10 w-full md:h-12" />
              <Skeleton className="h-10 w-2/3 md:h-12" />
            </div>
            <Skeleton className="mb-8 h-4 w-40" />
            <Skeleton className="mb-10 aspect-[16/9] rounded-xl" />
            <div className="space-y-4">
              <SkeletonText lines={4} lineClassName="h-6" />
              <Skeleton className="mt-8 h-8 w-1/2" />
              <SkeletonText lines={5} lineClassName="h-6" />
              <SkeletonText lines={3} lineClassName="h-6" />
            </div>
          </div>
        </article>
      </main>
    </StorefrontShell>
  );
}
