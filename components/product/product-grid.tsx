import { ProductCard } from "@/components/product/product-card";
import type { ProductRecord } from "@/lib/catalog/types";

export function ProductGrid({ products }: { products: ProductRecord[] }) {
  if (products.length === 0) {
    return (
      <p className="border border-line bg-mist/40 p-8 text-sm font-light text-slate">
        No sample pieces are published in this category yet.
      </p>
    );
  }

  return (
    <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.slug} product={product} />
      ))}
    </div>
  );
}
