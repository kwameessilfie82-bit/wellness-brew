/**
 * Layout-faithful loading placeholders. Each block mirrors the real component's
 * box model (same borders, radii, paddings, gaps) so content swaps in without a jump.
 * Static copy (page titles, section headings) should be rendered as real text in
 * loading.tsx files; only data-driven parts become skeletons.
 */
import { cn } from "@/lib/cn";
import { Footer } from "@/ui/footer";
import { Navigation } from "@/ui/navigation";
import { Skeleton, SkeletonRegion } from "@/ui/primitives/skeleton";

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/* ───────────────────────── Text ───────────────────────── */

/** A few lines of paragraph text; last line is shorter like real prose. */
export function SkeletonText({
  lines = 3,
  className,
  lineClassName = "h-4",
}: {
  lines?: number;
  className?: string;
  lineClassName?: string;
}) {
  return (
    <div className={cn("space-y-2", className)}>
      {range(lines).map((i) => (
        <Skeleton
          key={i}
          className={cn(lineClassName, i === lines - 1 && lines > 1 ? "w-2/3" : "w-full")}
        />
      ))}
    </div>
  );
}

/* ───────────────────────── Storefront ───────────────────────── */

/** Real nav + footer around a loading body, matching storefront pages. */
export function StorefrontShell({
  children,
  label,
}: {
  children: React.ReactNode;
  label?: string;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      <SkeletonRegion label={label} className="flex flex-1 flex-col">
        {children}
      </SkeletonRegion>
      <Footer />
    </div>
  );
}

/**
 * The `section-hero-bg` band used at the top of shop/journal/content pages.
 * Pass strings to render the static copy for real; omit to skeleton it.
 */
export function StorefrontHero({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
  className?: string;
}) {
  return (
    <section className={cn("section-hero-bg py-14 md:py-20", className)}>
      <div className="section-container">
        {eyebrow ? (
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-brand">{eyebrow}</p>
        ) : (
          <Skeleton className="mb-3 h-4 w-20" />
        )}
        {title ? (
          <h1 className="mb-4 font-serif text-4xl font-bold text-heading md:text-5xl">{title}</h1>
        ) : (
          <Skeleton className="mb-5 h-10 w-72 max-w-full md:h-12" />
        )}
        {description ? (
          <p className="max-w-2xl text-muted-foreground">{description}</p>
        ) : (
          <Skeleton className="h-5 w-[28rem] max-w-full" />
        )}
      </div>
    </section>
  );
}

/** Mirrors `ui/product-card.tsx`. */
export function ProductCardSkeleton() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-card">
      <div className="relative aspect-[4/5]">
        <Skeleton className="absolute inset-0 rounded-none" />
        <Skeleton className="absolute left-3 top-3 h-5 w-16 rounded-full" />
        <Skeleton className="absolute right-3 top-3 h-8 w-8 rounded-full" />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <Skeleton className="mb-2 h-5 w-4/5" />
        <Skeleton className="mb-1.5 h-3.5 w-full" />
        <Skeleton className="mb-3 h-3.5 w-3/5" />
        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <Skeleton className="h-6 w-20" />
          <Skeleton className="h-8 w-10 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export function ProductGridSkeleton({
  count = 8,
  className = "grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4",
}: {
  count?: number;
  className?: string;
}) {
  return (
    <div className={className}>
      {range(count).map((i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}

/** Row of pill/tab buttons (category filters, tab lists). */
export function PillRowSkeleton({
  count = 5,
  className,
  itemClassName = "h-10 w-24 rounded-lg",
}: {
  count?: number;
  className?: string;
  itemClassName?: string;
}) {
  const widths = ["w-14", "w-24", "w-20", "w-28", "w-16", "w-24", "w-20"];
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {range(count).map((i) => (
        <Skeleton key={i} className={cn(itemClassName, widths[i % widths.length])} />
      ))}
    </div>
  );
}

/**
 * Mirrors `PageShell` (ui/components/content-page.tsx): centred max-w-3xl column with
 * title + subtitle. Pass a real `title` when static; `subtitleLines` skeletons the intro.
 */
export function PageShellSkeleton({
  title,
  subtitle,
  subtitleLines = 0,
  label,
  children,
}: {
  title?: string;
  /** Real static subtitle text (rendered at text-lg), or a custom node placed in the subtitle slot. */
  subtitle?: React.ReactNode;
  subtitleLines?: number;
  label?: string;
  children?: React.ReactNode;
}) {
  return (
    <StorefrontShell label={label}>
      <main className="flex-1 py-16 md:py-24">
        <div className="section-container">
          <div className="mx-auto max-w-3xl">
            {title ? (
              <h1 className="mb-4 font-serif text-4xl font-bold text-foreground md:text-5xl">{title}</h1>
            ) : (
              <Skeleton className="mb-4 h-10 w-2/3 md:h-12" />
            )}
            {subtitle ? (
              typeof subtitle === "string" ? (
                <p className="mb-10 text-lg text-muted-foreground">{subtitle}</p>
              ) : (
                <div className="mb-10">{subtitle}</div>
              )
            ) : subtitleLines > 0 ? (
              <SkeletonText lines={subtitleLines} lineClassName="h-6" className="mb-10" />
            ) : (
              <div className="mb-10" />
            )}
            {children}
          </div>
        </div>
      </main>
    </StorefrontShell>
  );
}

/** Body of an owner-edited Markdown page: updated-on line + headings and paragraphs. */
export function ContentPageSkeleton({ label }: { label?: string }) {
  return (
    <PageShellSkeleton label={label} subtitle={<Skeleton className="h-5 w-44" />}>
      <div className="space-y-4">
        <SkeletonText lines={4} lineClassName="h-5" />
        <Skeleton className="mt-8 h-7 w-1/3" />
        <SkeletonText lines={3} lineClassName="h-5" />
        <SkeletonText lines={5} lineClassName="h-5" />
        <Skeleton className="mt-8 h-7 w-2/5" />
        <SkeletonText lines={4} lineClassName="h-5" />
      </div>
    </PageShellSkeleton>
  );
}

/** Rounded card section used by gifting/stockists/review forms (rounded-2xl border bg-card). */
export function FormCardSkeleton({
  title,
  fields = 4,
  className,
}: {
  title?: string;
  fields?: number;
  className?: string;
}) {
  return (
    <section className={cn("rounded-2xl border bg-card p-6 md:p-8", className)}>
      {title ? (
        <h2 className="mb-6 font-serif text-2xl font-bold">{title}</h2>
      ) : (
        <Skeleton className="mb-6 h-8 w-56" />
      )}
      <div className="space-y-4">
        {range(fields).map((i) => (
          <FieldSkeleton key={i} tall={i === fields - 1 && fields > 2} />
        ))}
        <Skeleton className="h-10 w-32 rounded-md" />
      </div>
    </section>
  );
}

/* ───────────────────────── Admin ───────────────────────── */

/** Same box as `AdminPageHeader`; title/description render as real text when given. */
export function AdminHeaderSkeleton({
  title,
  description,
  actions = 0,
}: {
  title?: string;
  description?: string;
  actions?: number;
}) {
  return (
    <div className="flex flex-col gap-4 border-b border-border/60 pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        {title ? (
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{title}</h1>
        ) : (
          <Skeleton className="h-8 w-56 sm:h-9" />
        )}
        {description ? (
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground sm:text-base">{description}</p>
        ) : title ? null : (
          <Skeleton className="mt-2 h-5 w-80 max-w-full" />
        )}
      </div>
      {actions > 0 ? (
        <div className="flex flex-wrap gap-2">
          {range(actions).map((i) => (
            <Skeleton key={i} className="h-9 w-32" />
          ))}
        </div>
      ) : null}
    </div>
  );
}

/** Mirrors `StatTile` (ui/components/admin/stat.tsx). */
export function StatTileSkeleton() {
  return (
    <div className="flex h-full flex-col gap-2 rounded-xl border bg-card p-4">
      <Skeleton className="h-3.5 w-24" />
      <Skeleton className="h-8 w-20 sm:h-9" />
      <Skeleton className="mt-auto h-3.5 w-28" />
    </div>
  );
}

export function StatTilesSkeleton({
  count = 4,
  className = "grid grid-cols-2 gap-3 lg:grid-cols-4",
}: {
  count?: number;
  className?: string;
}) {
  return (
    <div className={className}>
      {range(count).map((i) => (
        <StatTileSkeleton key={i} />
      ))}
    </div>
  );
}

/** Card shell matching the `Card` primitive (rounded-xl border bg-card py-6 shadow-sm). */
export function CardSkeleton({
  className,
  title,
  description,
  headerAction = false,
  children,
}: {
  className?: string;
  /** Real title text, or `true` to skeleton it. */
  title?: string | boolean;
  description?: string | boolean;
  headerAction?: boolean;
  children?: React.ReactNode;
}) {
  const hasHeader = Boolean(title || description || headerAction);
  return (
    <div
      className={cn(
        "flex flex-col gap-6 rounded-xl border bg-card py-6 text-card-foreground shadow-sm",
        className,
      )}
    >
      {hasHeader ? (
        <div className="flex items-start justify-between gap-2 px-6">
          <div className="min-w-0 space-y-1.5">
            {typeof title === "string" ? (
              <div className="leading-none font-semibold">{title}</div>
            ) : title ? (
              <Skeleton className="h-5 w-40" />
            ) : null}
            {typeof description === "string" ? (
              <div className="text-sm text-muted-foreground">{description}</div>
            ) : description ? (
              <Skeleton className="h-4 w-56 max-w-full" />
            ) : null}
          </div>
          {headerAction ? <Skeleton className="h-8 w-24" /> : null}
        </div>
      ) : null}
      {children ? <div className="px-6">{children}</div> : null}
    </div>
  );
}

/** A bordered data table: header row + body rows with varied cell widths. */
export function TableSkeleton({
  rows = 8,
  columns = 5,
  className,
  withToolbar = false,
}: {
  rows?: number;
  columns?: number;
  className?: string;
  withToolbar?: boolean;
}) {
  const cellWidths = ["w-24", "w-40", "w-20", "w-16", "w-28", "w-12", "w-32"];
  return (
    <div className={cn("space-y-4", className)}>
      {withToolbar ? (
        <div className="flex flex-wrap items-center gap-2">
          <Skeleton className="h-9 w-full max-w-xs" />
          <Skeleton className="h-9 w-28" />
          <Skeleton className="ml-auto h-9 w-24" />
        </div>
      ) : null}
      <div className="admin-table-wrap">
        <div className="min-w-[640px]">
          <div className="flex items-center gap-4 border-b border-border/60 bg-muted/40 px-4 py-3">
            {range(columns).map((c) => (
              <div key={c} className={cn("flex-1", c === 0 && "max-w-[9rem]")}>
                <Skeleton className="h-3.5 w-16" />
              </div>
            ))}
          </div>
          {range(rows).map((r) => (
            <div
              key={r}
              className="flex items-center gap-4 border-b border-border/60 px-4 py-3.5 last:border-b-0"
            >
              {range(columns).map((c) => (
                <div key={c} className={cn("flex-1", c === 0 && "max-w-[9rem]")}>
                  <Skeleton
                    className={cn(
                      "h-4",
                      cellWidths[(c * 3 + r) % cellWidths.length],
                      "max-w-full",
                      c === columns - 1 && "ml-auto w-16",
                    )}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Stacked list rows (divide-y), e.g. recent orders, activity feeds, inbox items. */
export function ListRowsSkeleton({
  rows = 6,
  className,
  avatar = false,
  trailing = true,
}: {
  rows?: number;
  className?: string;
  avatar?: boolean;
  trailing?: boolean;
}) {
  const widths = ["w-2/5", "w-1/2", "w-1/3", "w-3/5"];
  return (
    <ul className={cn("divide-y divide-border/60", className)}>
      {range(rows).map((i) => (
        <li key={i} className="flex items-center gap-3 px-6 py-3.5">
          {avatar ? <Skeleton className="h-9 w-9 shrink-0 rounded-full" /> : null}
          <div className="min-w-0 flex-1 space-y-1.5">
            <Skeleton className={cn("h-4", widths[i % widths.length])} />
            <Skeleton className="h-3 w-1/4" />
          </div>
          {trailing ? <Skeleton className="h-5 w-16 shrink-0 rounded-md" /> : null}
        </li>
      ))}
    </ul>
  );
}

/** Chart area with bars rising from a baseline. */
export function ChartSkeleton({ height = 220, bars = 14 }: { height?: number; bars?: number }) {
  const heights = [45, 70, 35, 80, 55, 65, 30, 90, 50, 75, 40, 60, 85, 52];
  return (
    <div className="flex items-end gap-1.5 border-b border-border/60 pb-px" style={{ height }}>
      {range(bars).map((i) => (
        <Skeleton
          key={i}
          className="flex-1 rounded-b-none rounded-t-sm"
          style={{ height: `${heights[i % heights.length]}%` }}
        />
      ))}
    </div>
  );
}

/** Form-style field: label + input. */
export function FieldSkeleton({ className, tall = false }: { className?: string; tall?: boolean }) {
  return (
    <div className={cn("space-y-2", className)}>
      <Skeleton className="h-4 w-24" />
      <Skeleton className={cn("w-full", tall ? "h-24" : "h-9")} />
    </div>
  );
}

/** Tabs list (shadcn Tabs) placeholder. */
export function TabsSkeleton({ count = 4, className }: { count?: number; className?: string }) {
  return (
    <div className={cn("inline-flex h-9 items-center gap-1 rounded-lg bg-muted p-[3px]", className)}>
      {range(count).map((i) => (
        <Skeleton key={i} className={cn("h-7 rounded-md", ["w-20", "w-24", "w-16", "w-28"][i % 4])} />
      ))}
    </div>
  );
}

/** Admin content wrapper with a polite status for screen readers. */
export function AdminLoading({
  children,
  className = "space-y-6",
  label,
}: {
  children: React.ReactNode;
  className?: string;
  label?: string;
}) {
  return (
    <SkeletonRegion label={label} className={className}>
      {children}
    </SkeletonRegion>
  );
}

export { range as skeletonRange };

/* ───────────────────────── Account / Auth ───────────────────────── */

/** Mirrors the account pages: real nav/footer, `container px-4 py-12`, optional back link + h1. */
export function AccountPageFrame({
  title,
  maxWidth = "max-w-4xl",
  back = true,
  label,
  children,
}: {
  title: string;
  maxWidth?: string;
  back?: boolean;
  label?: string;
  children: React.ReactNode;
}) {
  return (
    <StorefrontShell label={label}>
      <div className="container mx-auto px-4 py-12">
        <div className={cn("mx-auto", maxWidth)}>
          {back ? (
            <div className="mb-6 inline-flex items-center text-sm text-muted-foreground">
              ← Back to Account
            </div>
          ) : null}
          <h1 className="mb-8 font-serif text-4xl font-bold md:text-5xl">{title}</h1>
          {children}
        </div>
      </div>
    </StorefrontShell>
  );
}

/** Card box for auth screens (same box as `Card`, no header/content slots). */
export function AuthCardSkeleton({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex w-full flex-col gap-6 rounded-xl border bg-card py-6 text-card-foreground shadow-sm",
        className,
      )}
    >
      {children}
    </div>
  );
}
