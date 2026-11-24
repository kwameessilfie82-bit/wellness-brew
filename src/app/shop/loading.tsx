import { PillRowSkeleton, ProductGridSkeleton, StorefrontHero, StorefrontShell } from "@/ui/skeletons";

export default function ShopLoading() {
  return (
    <StorefrontShell label="Loading products">
      <StorefrontHero
        eyebrow="Shop"
        title="Our collection"
        description="Carefully selected wellness teas — shipped fresh to you"
      />
      <section className="flex-1 py-12 md:py-16">
        <div className="section-container">
          <div className="mb-8">
            <h3 className="mb-4 text-sm font-semibold text-muted-foreground">Filter by Category</h3>
            <PillRowSkeleton count={5} />
          </div>
          <ProductGridSkeleton count={8} />
        </div>
      </section>
    </StorefrontShell>
  );
}
