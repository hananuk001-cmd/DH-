import type { Metadata } from "next";
import Link from "next/link";

import { ArrowLink } from "@/components/brand/arrow-link";
import { Eyebrow } from "@/components/brand/eyebrow";
import { ProductGrid } from "@/components/product/product-grid";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { menCategories } from "@/features/collections/data/categories";
import { chapters } from "@/features/collections/data/chapters";
import { getBestSellers } from "@/lib/catalog/products";

const menChapter = chapters[0]!;

export const metadata: Metadata = {
  title: "Best Sellers — Men's Chapter One",
  description:
    "The most requested pieces from DH — Desire Harmony's men's Chapter One. Quiet tailoring, natural fibres, made in India in limited runs.",
  alternates: { canonical: "/best-sellers" },
  openGraph: {
    title: "Best Sellers | DH — Desire Harmony",
    description:
      "The most requested pieces from DH's men's Chapter One. Quiet tailoring in natural fibres.",
    url: "/best-sellers",
  },
};

export default async function BestSellersPage() {
  const products = await getBestSellers(8);
  const previewHref = `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(
    "Best sellers — private preview request",
  )}`;

  return (
    <>
      <section className="border-b border-line">
        <Container className="pt-14 pb-16 lg:pt-20 lg:pb-20">
          <Reveal>
            <Eyebrow withRule>Best sellers — Men&apos;s Chapter One</Eyebrow>
            <h1 className="mt-8 max-w-4xl font-display text-[clamp(3rem,7.5vw,6.2rem)] leading-[0.9] font-light tracking-[-0.03em] text-balance">
              The pieces asked for{" "}
              <em className="italic text-graphite">first</em>.
            </h1>
            <div className="mt-8 grid gap-8 lg:grid-cols-12">
              <p className="max-w-xl text-[0.95rem] leading-[1.9] font-light text-slate lg:col-span-6">
                Ahead of the online release, a small circle has been seeing the
                men&apos;s chapter in private. These are the silhouettes drawing
                the most requests — the quiet core of the wardrobe.
              </p>
              <p className="max-w-sm text-sm leading-[1.85] font-light text-slate lg:col-span-4 lg:col-start-9">
                Availability is confirmed at release. Private previews remain
                open by appointment.
              </p>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <Button asChild variant="brand" size="brand">
                <a href={previewHref}>Request a private preview</a>
              </Button>
              <ArrowLink href="/collections">See the collections</ArrowLink>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="py-14 lg:py-20">
        <Container>
          <ul>
            {menChapter.silhouettes.map((silhouette, index) => (
              <Reveal key={silhouette.name} delay={index * 0.05}>
                <li className="grid gap-4 border-t border-line py-8 sm:grid-cols-12 sm:gap-6 lg:py-10">
                  <span className="eyebrow pt-1 text-[0.55rem] text-slate sm:col-span-1">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="sm:col-span-5">
                    <h2 className="font-display text-[clamp(1.8rem,3vw,2.4rem)] leading-tight font-light">
                      {silhouette.name}
                    </h2>
                    <p className="eyebrow mt-2 text-[0.55rem] text-slate">
                      {silhouette.material}
                    </p>
                  </div>
                  <p className="max-w-xl text-sm leading-[1.85] font-light text-slate sm:col-span-6">
                    {silhouette.description}
                  </p>
                </li>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t border-line py-16 lg:py-20">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow withRule>Demo best sellers</Eyebrow>
              <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.2rem)] leading-none font-light tracking-[-0.02em] text-ink">
                The most requested pieces.
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-[1.8] font-light text-slate">
              Demonstration products only. These sample items do not represent real demand or stock.
            </p>
          </div>
          <div className="mt-10">
            <ProductGrid products={products} />
          </div>
        </Container>
      </section>

      <section className="border-t border-line">
        <Container className="py-14 lg:py-20">
          <Reveal>
            <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <Eyebrow withRule>Shop by category</Eyebrow>
                <h2 className="mt-4 max-w-xl font-display text-[clamp(2rem,3.8vw,3.2rem)] leading-[1] font-light">
                  The rest of the wardrobe.
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-[1.85] font-light text-slate">
                Five essentials, considered together.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 border-t border-line pt-8">
            {menCategories.map((category) => (
              <Link
                key={category.slug}
                href={`/men/${category.slug}`}
                className="eyebrow link-underline text-ink"
              >
                {category.name}
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
