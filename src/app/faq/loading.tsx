import { Skeleton } from "@/ui/primitives/skeleton";
import { PageShellSkeleton, skeletonRange } from "@/ui/skeletons";

export default function FaqLoading() {
  return (
    <PageShellSkeleton label="Loading FAQ" subtitleLines={1}>
      <div className="w-full">
        {skeletonRange(6).map((i) => (
          <div key={i} className="border-b py-4">
            <Skeleton className={i % 2 ? "h-6 w-3/5" : "h-6 w-4/5"} />
          </div>
        ))}
      </div>
    </PageShellSkeleton>
  );
}
