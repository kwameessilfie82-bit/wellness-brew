import { Skeleton, SkeletonRegion } from "@/ui/primitives/skeleton";

export default function PendingLoading() {
  return (
    <SkeletonRegion label="Loading" className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="max-w-lg space-y-4 text-center">
        <h1 className="text-2xl font-bold">Registration Received</h1>
        <p className="text-muted-foreground">
          Your account has been created and is awaiting verification by a manager.
        </p>
        <p className="text-sm text-muted-foreground">
          If you need urgent access, please contact your manager.
        </p>
        <div className="flex justify-center pt-2">
          <Skeleton className="h-9 w-28" />
        </div>
      </div>
    </SkeletonRegion>
  );
}
