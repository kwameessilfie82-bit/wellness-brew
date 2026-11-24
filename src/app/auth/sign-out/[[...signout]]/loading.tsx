import { Skeleton, SkeletonRegion } from "@/ui/primitives/skeleton";

export default function SignOutLoading() {
  return (
    <SkeletonRegion
      label="Loading"
      className="mx-auto flex w-full max-w-2xl flex-col items-center justify-center gap-6 px-4 py-12"
    >
      <section className="flex w-full flex-col items-center gap-2 py-4 text-center md:py-8">
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900 md:text-4xl lg:text-5xl dark:text-neutral-100">
          Sign out
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-neutral-600 md:text-xl dark:text-neutral-400">
          Are you sure you want to sign out?
        </p>
      </section>
      <div className="flex w-auto flex-col-reverse justify-center gap-2 sm:flex-row">
        <Skeleton className="h-9 w-24" />
        <Skeleton className="h-9 w-24" />
      </div>
    </SkeletonRegion>
  );
}
