import Link from "next/link";

import { ArrowLink } from "@/components/brand/arrow-link";
import { CampaignPlate } from "@/components/brand/campaign-plate";
import { Eyebrow } from "@/components/brand/eyebrow";
import { ProductGrid } from "@/components/product/product-grid";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { getProductsByCategory } from "@/lib/catalog/products";
import {
  menCategories,
  type MenCategory,
} from "@/features/collections/data/categories";

export async function CategoryPage({ category }: { category: MenCategory }) {
  const products = await getProductsByCategory(category.slug);
  const previewHref = `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(
    `${category.name} — private preview request`,
  )}`;

  return (
    <>
      <section className="border-b border-line">
        <Container className="grid gap-12 pt-14 pb-16 lg:grid-cols-12 lg:gap-8 lg:pt-20 lg:pb-24">
          <div className="lg:col-span-7 lg:pr-8">
            <Reveal>
              <Eyebrow withRule>
                Menswear — {category.name} — Chapter One
              </Eyebrow>
              <h1 className="mt-8 font-display text-[clamp(3rem,7.5vw,6.25rem)] leading-[0.9] font-light tracking-[-0.03em] text-balance">
                {category.headline}
              </h1>
              <p className="mt-8 max-w-lg text-[0.95rem] leading-[1.9] font-light text-slate">
                {category.description}
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-5">
                <Button asChild variant="brand" size="brand">
                  <a href={previewHref}>Request a private preview</a>
                </Button>
                <ArrowLink href="/men">The men&apos;s chapter</ArrowLink>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <Reveal delay={0.1}>
              <CampaignPlate
                className="aspect-[4/5] w-full"
                index={category.index}
                label={`${category.name} — Chapter One`}
                title={category.headline}
                tone="ink"
                titleClassName="text-[clamp(1.5rem,2.2vw,2rem)]"
              />
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <Reveal>
                <Eyebrow withRule>The study</Eyebrow>
                <p className="mt-5 max-w-[16rem] text-sm leading-[1.85] font-light text-slate">
                  A first study of the {category.name.toLowerCase()}. Each piece
                  is developed slowly, in cloth chosen for how it falls and how
                  it lasts.
                </p>
                <p className="mt-6 border-t border-line pt-4 text-[0.7rem] tracking-[0.14em] uppercase text-slate">
                  {category.fabric}
                </p>
              </Reveal>
            </div>

            <ul className="lg:col-span-8 lg:col-start-5">
              {category.details.map((detail, index) => (
                <li
                  key={detail.title}
                  className="grid gap-3 border-t border-line py-7 sm:grid-cols-12 sm:gap-6"
                >
                  <span className="eyebrow pt-1 text-[0.55rem] text-slate sm:col-span-1">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-display text-2xl leading-tight font-light sm:col-span-5 sm:text-[1.7rem]">
                    {detail.title}
                  </h2>
                  <p className="text-sm leading-[1.85] font-light text-slate sm:col-span-6">
                    {detail.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="border-t border-line py-16 lg:py-20">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow withRule>Demo collection</Eyebrow>
              <h2 className="mt-4 font-display text-[clamp(2rem,3.8vw,3.2rem)] leading-none font-light tracking-[-0.02em] text-ink">
                The {category.name.toLowerCase()}, in sample.
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-[1.8] font-light text-slate">
              These demonstration pieces show how the collection will work online. They are sample products, not real inventory, and can be replaced with live catalogue data later.
            </p>
          </div>
          <div className="mt-10">
            <ProductGrid products={products} />
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-mist/60">
        <Container className="grid gap-10 py-16 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-4">
            <Eyebrow withRule>Continue through the wardrobe</Eyebrow>
            <p className="mt-5 max-w-xs text-sm leading-[1.85] font-light text-slate">
              Five essentials, one point of view.
            </p>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <ul className="grid gap-x-8 gap-y-1 sm:grid-cols-2">
              {menCategories.map((item) => (
                <li key={item.slug} className="border-t border-ink/15">
                  <Link
                    href={`/men/${item.slug}`}
                    aria-current={item.slug === category.slug ? "page" : undefined}
                    className="flex items-baseline justify-between gap-4 py-5 text-lg font-light transition-colors hover:text-graphite"
                  >
                    <span className="font-display">{item.name}</span>
                    <span className="eyebrow text-[0.5rem] text-slate">
                      {item.index}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
    </>
  );
}
