import { Skeleton } from "@/ui/primitives/skeleton";
import { skeletonRange, StorefrontShell } from "@/ui/skeletons";

export default function JournalLoading() {
  return (
    <StorefrontShell label="Loading journal">
      <main className="flex-1 py-16 md:py-24">
        <div className="section-container">
          <h1 className="mb-4 font-serif text-4xl font-bold text-foreground md:text-5xl">Brew Journal</h1>
          <p className="mb-10 max-w-2xl text-muted-foreground">
            Brewing guides, tea stories and wellness tips from our kitchen to your cup.
          </p>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {skeletonRange(6).map((i) => (
              <div key={i} className="flex flex-col overflow-hidden rounded-xl border bg-card">
                <Skeleton className="aspect-[16/10] rounded-none" />
                <div className="flex flex-1 flex-col gap-2 p-5">
                  <Skeleton className="h-3 w-32" />
                  <Skeleton className="h-6 w-4/5" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </StorefrontShell>
  );
}
