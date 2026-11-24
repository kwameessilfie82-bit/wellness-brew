import { Skeleton, SkeletonRegion } from "@/ui/primitives/skeleton";
import { AuthCardSkeleton } from "@/ui/skeletons";

export default function SignInLoading() {
  return (
    <SkeletonRegion
      label="Loading sign in"
      className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-primary/10 via-background to-background"
    >
      <div className="container mx-auto flex min-h-screen items-center justify-center px-4 py-16">
        <AuthCardSkeleton className="max-w-md border-border/60 shadow-lg">
          <div className="px-6 pt-8 pb-8">
            <div className="flex flex-col items-center space-y-2 text-center">
              <Skeleton className="h-[120px] w-[120px]" />
              <h1 className="text-2xl font-bold">Welcome back</h1>
              <Skeleton className="h-5 w-56" />
            </div>
            <div className="mt-6 grid gap-4">
              <div className="grid gap-2">
                <span className="text-sm leading-none font-medium">Email</span>
                <Skeleton className="h-9 w-full" />
              </div>
              <div className="grid gap-2">
                <span className="text-sm leading-none font-medium">Password</span>
                <Skeleton className="h-9 w-full" />
              </div>
              <Skeleton className="h-10 w-full" />
            </div>
            <div className="my-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-border" />
              <span className="text-xs text-muted-foreground">OR</span>
              <div className="h-px flex-1 bg-border" />
            </div>
            <Skeleton className="h-10 w-full" />
            <div className="mt-6 text-center text-sm text-muted-foreground">
              Don&apos;t have an account? <span className="font-medium text-primary">Sign up</span>
            </div>
            <div className="mt-4 text-center text-xs text-muted-foreground">
              By continuing, you agree to our terms and privacy policy.
            </div>
          </div>
        </AuthCardSkeleton>
      </div>
    </SkeletonRegion>
  );
}
