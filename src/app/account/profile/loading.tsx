import { Skeleton } from "@/ui/primitives/skeleton";
import { AccountPageFrame, CardSkeleton, FieldSkeleton } from "@/ui/skeletons";

export default function ProfileLoading() {
  return (
    <AccountPageFrame title="My Profile" maxWidth="max-w-2xl" label="Loading your profile">
      <div className="space-y-6">
        <CardSkeleton title="Account">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <Skeleton className="h-16 w-16 shrink-0 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-4 w-48" />
              </div>
            </div>
            <div className="h-px w-full bg-border" />
            <FieldSkeleton />
            <FieldSkeleton />
            <FieldSkeleton />
          </div>
        </CardSkeleton>
        <CardSkeleton
          title="Default delivery address"
          description="Pre-filled at checkout. Use GPS or Maps to set your location."
        >
          <div className="space-y-4">
            <FieldSkeleton />
            <FieldSkeleton />
            <FieldSkeleton />
          </div>
        </CardSkeleton>
        <CardSkeleton title="Security">
          <div className="space-y-3 text-sm text-muted-foreground">
            <p>You sign in with Google. Password is managed by Google.</p>
            <Skeleton className="h-9 w-48" />
          </div>
        </CardSkeleton>
        <Skeleton className="h-10 w-full" />
      </div>
    </AccountPageFrame>
  );
}
