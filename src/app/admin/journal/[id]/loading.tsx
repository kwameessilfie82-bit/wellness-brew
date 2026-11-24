import { Skeleton } from "@/ui/primitives/skeleton";
import { AdminHeaderSkeleton, AdminLoading, CardSkeleton, FieldSkeleton } from "@/ui/skeletons";

/** Mirrors journal/[id]/page.tsx + PostEditor. */
export default function JournalPostLoading() {
  return (
    <AdminLoading className="space-y-6" label="Loading post">
      <span className="inline-flex h-8 items-center px-3 text-sm font-medium">← Brew Journal</span>
      <AdminHeaderSkeleton
        description="Write in Markdown. Nothing goes live until you publish."
        actions={1}
      />

      <CardSkeleton title="Article" description="Title, summary and the article itself.">
        <div className="space-y-4">
          <FieldSkeleton />
          <FieldSkeleton tall />
          <div className="space-y-2">
            <Skeleton className="h-4 w-12" />
            <div className="flex items-center justify-between">
              <Skeleton className="h-8 w-32" />
              <Skeleton className="h-4 w-20" />
            </div>
            <Skeleton className="h-[30rem] w-full" />
          </div>
        </div>
      </CardSkeleton>

      <CardSkeleton title="Publishing & SEO" description="URL, search snippet and visibility.">
        <div className="grid gap-4 sm:grid-cols-2">
          <FieldSkeleton />
          <FieldSkeleton />
          <FieldSkeleton />
          <FieldSkeleton />
        </div>
      </CardSkeleton>

      <div className="flex items-center justify-end gap-2 rounded-xl border bg-card px-6 py-3">
        <Skeleton className="h-9 w-24" />
        <Skeleton className="h-9 w-20" />
      </div>
    </AdminLoading>
  );
}
