import { Skeleton, SkeletonRegion } from "@/ui/primitives/skeleton";

export default function MfaLoading() {
  return (
    <SkeletonRegion
      label="Loading verification"
      className="flex min-h-screen flex-col items-center justify-center p-4"
    >
      <div className="w-full max-w-md space-y-8 rounded-lg border p-6 shadow-md">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Two-Factor Authentication</h1>
          <p className="mt-2 text-muted-foreground">Enter your authentication code</p>
        </div>
        <div className="mt-8 space-y-6">
          <div className="space-y-4">
            <div>
              <span className="block text-sm font-medium">Verification Code</span>
              <Skeleton className="mt-1 h-[42px] w-full" />
              <p className="mt-1 text-sm text-muted-foreground">
                enter the 6-digit code from your authenticator app
              </p>
            </div>
            <div className="flex items-start">
              <Skeleton className="mt-0.5 h-4 w-4" />
              <div className="ml-3 text-sm">
                <span className="font-medium">Trust this device</span>
                <p className="text-muted-foreground">
                  you won&#39;t need to enter a verification code on this device for 30 days
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col space-y-4">
            <Skeleton className="h-9 w-full" />
            <Skeleton className="h-9 w-full" />
          </div>
        </div>
      </div>
    </SkeletonRegion>
  );
}
