import { Skeleton } from "@/ui/primitives/skeleton";
import { AdminLoading, CardSkeleton } from "@/ui/skeletons";

/** Mirrors seed/seed-client.tsx. */
export default function SeedLoading() {
  return (
    <AdminLoading className="space-y-6" label="Loading seed tools">
      <CardSkeleton
        title="Seed Categories"
        description="Create the tea product categories: Tin (25), Tin (20), Paper Tubes, Paper Packs, Gift Boxes"
      >
        <Skeleton className="h-10 w-full" />
      </CardSkeleton>
      <CardSkeleton
        title="Update Product Categories"
        description="Update existing products to match the correct category based on their names"
      >
        <div className="space-y-4">
          <div className="space-y-2">
            <Skeleton className="h-4 w-56" />
            <div className="ml-4 space-y-1">
              {[40, 36, 32, 32, 28].map((w, i) => (
                <Skeleton key={i} className="h-4" style={{ width: `${w * 4}px` }} />
              ))}
            </div>
          </div>
          <Skeleton className="h-10 w-full" />
        </div>
      </CardSkeleton>
      <CardSkeleton
        title="Seed Inventory"
        description="Seed the database with all products from the invoice generator and assign random stock values"
      >
        <div className="space-y-4">
          <div className="space-y-2">
            <Skeleton className="h-4 w-20" />
            <div className="ml-4 space-y-1">
              {[64, 72, 52, 64].map((w, i) => (
                <Skeleton key={i} className="h-4" style={{ width: `${w * 4}px`, maxWidth: "100%" }} />
              ))}
            </div>
          </div>
          <Skeleton className="h-10 w-full" />
        </div>
      </CardSkeleton>
    </AdminLoading>
  );
}
