import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { Eyebrow } from "@/components/brand/eyebrow";
import { ProductCard } from "@/components/product/product-card";
import { ProductPurchasePanel } from "@/components/product/product-purchase-panel";
import { Container } from "@/components/shared/container";
import {
  getAllProducts,
  getProductBySlug,
  getRelatedProducts,
} from "@/lib/catalog/products";

type Props = { params: Promise<{ slug: string }> };

// Product URLs are per-request dynamic segments; the shared header reads URL data.
export const instant = false;

export async function generateStaticParams() {
  const products = await getAllProducts();
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};
  return {
    title: `${product.name} | DH — DESIRE HARMONY`,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: product.images[0] ? [{ url: product.images[0].src }] : [],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const related = await getRelatedProducts(product.category, product.slug, 4);

  return (
    <article className="pb-20 pt-10 lg:pb-28 lg:pt-14">
      <Container>
        <ProductPurchasePanel product={product} />
      </Container>

      {related.length > 0 && (
        <Container className="mt-20 border-t border-line pt-14 lg:mt-28">
          <Eyebrow>More from the house</Eyebrow>
          <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3rem)] font-light tracking-[-0.02em] text-ink">
            You may also consider
          </h2>
          <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </Container>
      )}
    </article>
  );
}
