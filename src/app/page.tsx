import { Suspense } from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { ProductGrid } from "@/components/product/ProductGrid";
import { CategoryFilter } from "@/components/ui/CategoryFilter";
import { Divider } from "@/components/ui/Divider";
import { getProductsByCategory, type ProductCategory } from "@/data/products";

type HomeProps = {
  searchParams: Promise<{ category?: string }>;
};

export default async function Home({ searchParams }: HomeProps) {
  const { category } = await searchParams;
  const activeCategory = (category ?? "all") as ProductCategory | "all";
  const filteredProducts = getProductsByCategory(activeCategory);

  return (
    <PageWrapper className="py-12">
      <div className="flex flex-col gap-6 mb-10">
        <div className="flex items-end justify-between">
          <h1 className="text-[13px] font-medium tracking-widest uppercase">
            Collection
          </h1>
          <span className="text-[11px] text-text-muted">
            {filteredProducts.length} items
          </span>
        </div>
        <Divider />
        <Suspense>
          <CategoryFilter />
        </Suspense>
      </div>

      <ProductGrid products={filteredProducts} />
    </PageWrapper>
  );
}
