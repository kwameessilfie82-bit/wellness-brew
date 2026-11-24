import { Skeleton } from "@/ui/primitives/skeleton";
import { FieldSkeleton, skeletonRange, StorefrontShell } from "@/ui/skeletons";

export default function ContactLoading() {
  return (
    <StorefrontShell label="Loading">
      <section className="py-20 md:py-32">
        <div className="section-container">
          <div className="mx-auto max-w-3xl">
            <div className="mb-12 text-center">
              <h1 className="mb-4 font-serif text-5xl font-bold text-heading md:text-6xl">Get in Touch</h1>
              <p className="text-lg text-muted-foreground">
                We&apos;d love to hear from you. Send us a message and we&apos;ll respond as soon as possible.
              </p>
            </div>

            <div className="grid gap-12 md:grid-cols-2">
              <div className="space-y-6">
                {skeletonRange(4).map((i) => (
                  <div key={i} className="flex gap-4">
                    <Skeleton className="mt-1 h-6 w-6 shrink-0" />
                    <div className="min-w-0 flex-1 space-y-2">
                      <Skeleton className="h-6 w-24" />
                      <Skeleton className="h-4 w-48 max-w-full" />
                      <Skeleton className="h-4 w-40 max-w-full" />
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <FieldSkeleton />
                <FieldSkeleton />
                <FieldSkeleton tall />
                <Skeleton className="h-9 w-full" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </StorefrontShell>
  );
}
