import { SkeletonRegion } from "@/ui/primitives/skeleton";

export default function NotAuthorizedLoading() {
  return (
    <SkeletonRegion label="Loading" className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="max-w-lg space-y-4 text-center">
        <h1 className="text-2xl font-bold">Not authorized</h1>
        <p className="text-muted-foreground">
          This area is restricted to managers. If you need access, please contact your manager.
        </p>
      </div>
    </SkeletonRegion>
  );
}
