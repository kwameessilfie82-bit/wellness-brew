import { cn } from "@/lib/cn";

/**
 * Neutral, theme-aware placeholder block with a soft shimmer.
 * Colors come from --skeleton / --skeleton-highlight in globals.css so they
 * sit naturally on both `bg-background` and `bg-card` in light and dark mode.
 */
function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      aria-hidden
      className={cn("skeleton rounded-md", className)}
      data-slot="skeleton"
      {...props}
    />
  );
}

/** Wraps a loading region so screen readers announce it once. */
function SkeletonRegion({
  label = "Loading",
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { label?: string }) {
  return (
    <div role="status" aria-busy="true" aria-live="polite" className={className} {...props}>
      <span className="sr-only">{label}…</span>
      {children}
    </div>
  );
}

export { Skeleton, SkeletonRegion };
