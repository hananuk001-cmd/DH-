import type { Metadata } from "next";
import Link from "next/link";

import { ArrowLink } from "@/components/brand/arrow-link";
import { Eyebrow } from "@/components/brand/eyebrow";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { CategoryCard } from "@/features/collections/category-card";
import { ChapterCard } from "@/features/collections/chapter-card";
import { menCategories } from "@/features/collections/data/categories";
import { chapters } from "@/features/collections/data/chapters";

const menChapter = chapters[0]!;

export const metadata: Metadata = {
  title: "Collections",
  description:
    "The men's collections of DH — Desire Harmony. Limited-run menswear in natural fibres: T-shirts, shirts, jeans, trousers and jackets.",
  alternates: { canonical: "/collections" },
  openGraph: {
    title: "Collections | DH — Desire Harmony",
    description:
      "The men's collections of DH — Desire Harmony. Limited-run menswear in natural fibres.",
    url: "/collections",
  },
};

export default function CollectionsPage() {
  return (
    <>
      <section className="border-b border-line">
        <Container className="pt-14 pb-12 lg:pt-20 lg:pb-16">
          <Reveal>
            <Eyebrow withRule>The men&apos;s collections</Eyebrow>
            <h1 className="mt-8 max-w-4xl font-display text-[clamp(3rem,7vw,6rem)] leading-[0.92] font-light tracking-[-0.03em]">
              The men&apos;s wardrobe.
            </h1>
            <div className="mt-8 grid gap-8 lg:grid-cols-12">
              <p className="max-w-xl text-[0.95rem] leading-[1.9] font-light text-slate lg:col-span-6">
                DH is released in chapters rather than seasons, and every piece
                belongs to a single men&apos;s wardrobe. Each category is a
                small, complete thought — considered together, designed to be
                worn for years.
              </p>
              <p className="max-w-sm text-sm leading-[1.85] font-light text-slate lg:col-span-4 lg:col-start-9">
                Chapter One is in preparation. Silhouettes, sizing and
                availability will be published at release.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="py-14 lg:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-5">
              <ChapterCard chapter={menChapter} />
            </Reveal>

            <div className="lg:col-span-6 lg:col-start-7 lg:self-center">
              <Reveal>
                <Eyebrow withRule>Chapter One</Eyebrow>
                <h2 className="mt-6 max-w-lg font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-[1] font-light">
                  {menChapter.headline}
                </h2>
                <p className="mt-5 max-w-md text-sm leading-[1.9] font-light text-slate">
                  {menChapter.intro}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <Button asChild variant="brand" size="brand">
                    <Link href="/men">Explore the chapter</Link>
                  </Button>
                  <ArrowLink href="/new-arrivals">New arrivals</ArrowLink>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-line">
        <Container className="py-14 lg:py-20">
          <Reveal>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <Eyebrow withRule>Shop by category</Eyebrow>
                <h2 className="mt-4 font-display text-[clamp(2rem,3.8vw,3.2rem)] leading-[1] font-light">
                  Five essentials.
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-[1.85] font-light text-slate">
                The complete men&apos;s wardrobe, organised by garment. Each
                category opens onto its own study of cloth and cut.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {menCategories.map((category, index) => (
              <Reveal key={category.slug} delay={index * 0.06}>
                <CategoryCard category={category} />
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 text-xs leading-relaxed font-light text-slate sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-xl">
                Product pages, size guides and stock availability arrive with
                Chapter One. Until then, private previews are available by
                appointment.
              </p>
              <ArrowLink href="/contact">Speak with the house</ArrowLink>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-line">
        <Container className="flex flex-col gap-8 py-14 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow withRule>Early access</Eyebrow>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.8vw,3.2rem)] leading-[1] font-light">
              See the first chapter, first.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-[1.85] font-light text-slate">
              Private appointments are held in {siteConfig.country} ahead of
              each release.
            </p>
          </div>
          <Button asChild variant="brand" size="brand">
            <Link href="/contact">Request an appointment</Link>
          </Button>
        </Container>
      </section>
    </>
  );
}
