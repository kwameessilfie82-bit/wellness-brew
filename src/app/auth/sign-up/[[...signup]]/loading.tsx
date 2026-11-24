import { Skeleton, SkeletonRegion } from "@/ui/primitives/skeleton";
import { AuthCardSkeleton } from "@/ui/skeletons";

export default function SignUpLoading() {
  return (
    <SkeletonRegion label="Loading sign up" className="grid h-screen w-screen md:grid-cols-2">
      <div className="relative hidden md:block">
        <Skeleton className="absolute inset-0 rounded-none" />
        <div className="absolute bottom-8 left-8 space-y-3">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-4 w-72" />
        </div>
      </div>
      <div className="flex items-center justify-center p-4 md:p-8">
        <div className="w-full max-w-md space-y-4">
          <div className="space-y-4 text-center md:text-left">
            <h2 className="text-3xl font-bold">Create your account</h2>
            <p className="text-sm text-muted-foreground">
              Sign up with your email or Google to continue.
            </p>
          </div>
          <AuthCardSkeleton className="border-none">
            <div className="px-6 pt-2">
              <div className="grid gap-4">
                {["Name", "Email", "Password"].map((l) => (
                  <div key={l} className="grid gap-2">
                    <span className="text-sm leading-none font-medium">{l}</span>
                    <Skeleton className="h-9 w-full" />
                  </div>
                ))}
                <Skeleton className="h-9 w-full" />
              </div>
              <div className="my-6 flex items-center gap-3">
                <div className="h-px flex-1 bg-border" />
                <span className="text-xs text-muted-foreground">OR</span>
                <div className="h-px flex-1 bg-border" />
              </div>
              <Skeleton className="h-9 w-full" />
              <div className="mt-6 text-center text-sm text-muted-foreground">
                Already have an account? <span className="font-medium text-primary">Sign in</span>
              </div>
            </div>
          </AuthCardSkeleton>
        </div>
      </div>
    </SkeletonRegion>
  );
}
