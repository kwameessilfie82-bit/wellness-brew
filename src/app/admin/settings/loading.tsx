import { Skeleton } from "@/ui/primitives/skeleton";
import { AdminLoading, CardSkeleton, FieldSkeleton, skeletonRange } from "@/ui/skeletons";

/** Mirrors settings/settings-client.tsx (Brand tab is the default). */
export default function SettingsLoading() {
  return (
    <AdminLoading className="space-y-6" label="Loading settings">
      <div>
        <h1 className="font-serif text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground">
          Business details used across the website and invoices. Changes go live as soon as you save.
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <div className="md:hidden">
          <Skeleton className="mb-2 h-4 w-16" />
          <Skeleton className="h-11 w-full" />
        </div>
        <div className="hidden w-fit max-w-full flex-wrap items-center gap-1 rounded-lg bg-muted p-[3px] md:flex">
          {skeletonRange(22).map((i) => (
            <Skeleton key={i} className={`h-7 rounded-md ${["w-16", "w-24", "w-20", "w-28", "w-14"][i % 5]}`} />
          ))}
        </div>

        <CardSkeleton
          title="Brand"
          description="The name and wording customers see across the website, invoices and search results."
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <FieldSkeleton />
            <FieldSkeleton />
            <FieldSkeleton />
            <FieldSkeleton />
            <FieldSkeleton tall className="sm:col-span-2" />
          </div>
          <div className="-mx-6 mt-6 flex items-center justify-end gap-2 border-t px-6 pt-3">
            <Skeleton className="h-9 w-24" />
            <Skeleton className="h-9 w-24" />
          </div>
        </CardSkeleton>
      </div>
    </AdminLoading>
  );
}
