import { Skeleton } from "@/ui/primitives/skeleton";
import { AccountPageFrame, skeletonRange } from "@/ui/skeletons";

export default function WishlistLoading() {
  return (
    <AccountPageFrame title="Wishlist" label="Loading your wishlist">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skeletonRange(3).map((i) => (
          <div
            key={i}
            className="flex flex-col overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm"
          >
            <Skeleton className="aspect-[4/5] w-full rounded-none" />
            <div className="p-4">
              <Skeleton className="mb-2 h-5 w-4/5" />
              <Skeleton className="mb-4 h-7 w-20" />
              <Skeleton className="h-9 w-full" />
            </div>
          </div>
        ))}
      </div>
    </AccountPageFrame>
  );
}
