import { Skeleton, SkeletonRegion } from "@/ui/primitives/skeleton";
import { FieldSkeleton } from "@/ui/skeletons";

/** Mirrors the checkout form in order-form.tsx. Used by loading.tsx and while the cart hydrates. */
export function OrderFormSkeleton() {
  return (
    <SkeletonRegion label="Loading your cart" className="container mx-auto max-w-lg px-4 py-8 md:py-12">
      <span className="mb-4 inline-block text-sm text-muted-foreground">&larr; Back to cart</span>
      <h1 className="mb-2 font-serif text-3xl font-bold text-heading md:text-4xl">Almost done</h1>
      <p className="mb-6 text-muted-foreground">
        Tell us who you are and we&apos;ll open WhatsApp with your order ready to send.
      </p>

      <div className="space-y-5">
        <div className="space-y-4 rounded-xl border bg-card p-6 shadow-sm">
          <FieldSkeleton />
          <FieldSkeleton />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="mx-auto h-3.5 w-3/4" />
        </div>

        <div className="space-y-2 rounded-xl border bg-card p-6 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-5 w-5" />
          </div>
          <Skeleton className="h-4 w-full" />
        </div>
      </div>
    </SkeletonRegion>
  );
}
