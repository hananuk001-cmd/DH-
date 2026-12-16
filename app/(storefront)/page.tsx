import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";

import { ArrowLink } from "@/components/brand/arrow-link";
import { CampaignPlate } from "@/components/brand/campaign-plate";
import { DhMark } from "@/components/brand/dh-mark";
import { ProductGrid } from "@/components/product/product-grid";
import { Eyebrow } from "@/components/brand/eyebrow";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/shared/container";
import { SectionIntro } from "@/components/shared/section-intro";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { CategoryCard } from "@/features/collections/category-card";
import { menCategories } from "@/features/collections/data/categories";
import { chapters } from "@/features/collections/data/chapters";
import { getFeaturedProducts } from "@/lib/catalog/products";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const menChapter = chapters[0]!;

const marqueeWords = [
  "Desire, in harmony",
  "Natural fibres",
  "Made in India",
  "Limited runs",
  "Considered clothing",
];

const principles = [
  {
    title: "Natural fibres",
    body: "Silk, wool, cotton and linen — chosen first for how they feel against the skin, then for how they age.",
  },
  {
    title: "Limited runs",
    body: "Small, deliberate production. Enough to matter, never so much that it becomes noise.",
  },
  {
    title: "Made in India",
    body: "Developed with a small circle of ateliers whose craft we know, and whose names sit behind every piece.",
  },
];

const materials = [
  {
    name: "Washed silk",
    note: "Fluid · matte · quiet",
    hex: "#F5F5F5",
    tone: "light" as const,
  },
  {
    name: "Wool–silk",
    note: "Structure · warmth",
    hex: "#171717",
    tone: "dark" as const,
  },
  {
    name: "Cotton twill",
    note: "Weight · ease",
    hex: "#D4D4D4",
    tone: "light" as const,
  },
  {
    name: "Cupro satin",
    note: "Movement · light",
    hex: "#555555",
    tone: "dark" as const,
  },
];

const organisationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: `${siteConfig.name} — ${siteConfig.fullName}`,
  url: siteConfig.url,
  logo: `${siteConfig.url}/icon.svg`,
  description: siteConfig.description,
  email: siteConfig.contactEmail,
  foundingDate: siteConfig.established,
  sameAs: [siteConfig.instagram],
};

export default async function HomePage() {
  const featured = await getFeaturedProducts(4);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organisationJsonLd).replaceAll("<", "\\u003c"),
        }}
      />

      {/* Hero */}
      <section>
        <Container className="grid gap-12 pt-10 pb-14 sm:pt-14 lg:grid-cols-12 lg:gap-8 lg:pt-20 lg:pb-24">
          <div className="lg:col-span-7 lg:pr-8 xl:pr-16">
            <div className="reveal-up">
              <Eyebrow withRule>Desire Harmony — Men&apos;s Chapter One</Eyebrow>
            </div>

            <div className="reveal-up" style={{ animationDelay: "0.08s" }}>
              <h1 className="mt-8 font-display text-[clamp(3.3rem,8.5vw,7.6rem)] leading-[0.88] font-light tracking-[-0.035em] text-balance">
                The art of{" "}
                <br />
                dressing <em className="italic text-graphite">quietly</em>.
              </h1>
            </div>

            <div className="reveal-up" style={{ animationDelay: "0.16s" }}>
              <p className="mt-8 max-w-md text-[0.95rem] leading-[1.9] font-light text-slate">
                Considered menswear in natural fibres — quiet tailoring, an
                unhurried sense of luxury, designed in India in limited runs.
              </p>
            </div>

            <div className="reveal-up" style={{ animationDelay: "0.24s" }}>
              <div className="mt-10 flex flex-wrap items-center gap-5">
                <Button asChild variant="brand" size="brand">
                  <Link href="/men">Explore the collection</Link>
                </Button>
                <ArrowLink href="/about">Our philosophy</ArrowLink>
              </div>
            </div>

            <div className="reveal-up" style={{ animationDelay: "0.32s" }}>
              <dl className="mt-14 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6">
                {[
                  ["Fibre", "Natural"],
                  ["Production", "Limited"],
                  ["Origin", "India"],
                ].map(([term, value]) => (
                  <div key={term}>
                    <dt className="eyebrow text-[0.5rem] text-slate">
                      {term}
                    </dt>
                    <dd className="mt-2 text-[0.8rem] font-light text-ink/80">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div
              className="reveal-up mx-auto w-full max-w-[27rem] sm:max-w-md lg:mr-0 lg:ml-0 lg:max-w-none"
              style={{ animationDelay: "0.18s" }}
            >
              <CampaignPlate
                className="aspect-[4/5] w-full"
                index="01"
                label="The men's first chapter"
                title="Desire, in harmony."
                tone="mist"
              />
              <p className="mt-4 text-right text-[0.6rem] tracking-[0.18em] uppercase text-slate">
                Campaign study — no. 01
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Demo products */}
      <section className="border-t border-line py-16 lg:py-24">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow withRule>Demo collection — Chapter One</Eyebrow>
              <h2 className="mt-5 max-w-2xl font-display text-[clamp(2rem,4vw,3.2rem)] leading-none font-light tracking-[-0.02em] text-ink">
                A first look at the wardrobe.
              </h2>
            </div>
            <div className="flex flex-col items-start gap-3">
              <Button asChild variant="brand-outline" size="brand">
                <Link href="/men">Shop men</Link>
              </Button>
              <p className="max-w-xs text-[0.65rem] leading-relaxed text-slate">
                Demonstration sample products only — not real inventory.
              </p>
            </div>
          </div>
          <div className="mt-12">
            <ProductGrid products={featured} />
          </div>
        </Container>
      </section>

      {/* Editorial marquee */}
      <div className="marquee overflow-hidden border-y border-line bg-mist py-4">
        <p className="sr-only">
          DH — Desire Harmony. Natural fibres, limited runs, made in India.
        </p>
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden="true"
              className="flex shrink-0 items-center"
            >
              {marqueeWords.map((word) => (
                <span key={word} className="flex items-center">
                  <span className="font-display text-[1.35rem] font-light italic text-ink/70">
                    {word}
                  </span>
                  <span className="mx-8 text-silver/70">·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* The house */}
      <section className="pt-20 lg:pt-28">
        <Container>
          <Reveal>
            <SectionIntro
              eyebrow="The house"
              title={
                <>
                  Desire, held in{" "}
                  <em className="italic text-graphite">balance</em>.
                </>
              }
              description={
                <>
                  <p>
                    DH is a study in restraint. We begin with cloth, then
                    silhouette, then the smallest possible intervention — so the
                    person wearing the piece is always the loudest thing in the
                    room.
                  </p>
                  <p className="mt-4">
                    Designed in India and made in limited runs, every chapter is
                    an exercise in wanting less, and choosing better.
                  </p>
                </>
              }
              action={<ArrowLink href="/about">Read our philosophy</ArrowLink>}
            />
          </Reveal>
        </Container>
      </section>

      {/* The men's wardrobe */}
      <section id="wardrobe" className="scroll-mt-24 py-20 lg:py-28">
        <Container>
          <Reveal>
            <SectionIntro
              eyebrow="The men's wardrobe"
              title="Built on five essentials."
              description="T-shirts, shirting, denim, trousers and tailoring — each held to the same quiet standard of cloth, cut and finish."
              action={<ArrowLink href="/men">Explore the men&apos;s chapter</ArrowLink>}
            />
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {menCategories.map((category, index) => (
              <Reveal key={category.slug} delay={index * 0.06}>
                <CategoryCard category={category} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Standard */}
      <section className="relative overflow-hidden bg-ink text-chalk">
        <DhMark
          className="pointer-events-none absolute -top-48 -right-44 h-[38rem] w-[38rem] text-chalk/[0.06] sm:-top-40 sm:-right-32"
        />
        <Container className="relative py-20 lg:py-28">
          <Reveal>
            <Eyebrow withRule className="text-chalk/45">
              Our standard
            </Eyebrow>
            <blockquote className="mt-8 max-w-5xl font-display text-[clamp(2.4rem,5vw,4.6rem)] leading-[1.02] font-light tracking-[-0.02em] text-balance">
              “Luxury is not more. It is the right amount, considered{" "}
              <em className="italic text-mist">deeply</em>.”
            </blockquote>
          </Reveal>

          <div className="mt-14 grid gap-8 border-t border-chalk/15 pt-10 sm:grid-cols-3 sm:gap-10">
            {principles.map((principle, index) => (
              <Reveal key={principle.title} delay={index * 0.08}>
                <p className="eyebrow text-[0.5rem] text-chalk/40">
                  0{index + 1}
                </p>
                <h2 className="mt-4 font-display text-2xl font-light">
                  {principle.title}
                </h2>
                <p className="mt-3 text-sm leading-[1.85] font-light text-chalk/55">
                  {principle.body}
                </p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Materials */}
      <section className="grain relative overflow-hidden bg-mist/70">
        <Container className="grid gap-12 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <Eyebrow withRule>Material study</Eyebrow>
              <h2 className="mt-6 font-display text-[clamp(2.5rem,4.5vw,3.8rem)] leading-[0.98] font-light">
                Cloth first.
              </h2>
              <p className="mt-6 max-w-sm text-sm leading-[1.9] font-light text-slate">
                Before a sketch, a conversation about fibre. How it falls, how
                it breathes, how it will look after ten years rather than one
                season.
              </p>
              <div className="mt-8">
                <ArrowLink href="/about#materials">
                  Materials & care
                </ArrowLink>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {materials.map((material, index) => (
                <Reveal key={material.name} delay={index * 0.06}>
                  <div
                    className="grain flex aspect-square flex-col justify-end p-4 sm:p-5"
                    style={{ backgroundColor: material.hex }}
                  >
                    <p
                      className={cn(
                        "eyebrow text-[0.5rem]",
                        material.tone === "dark"
                          ? "text-chalk/50"
                          : "text-ink/50",
                      )}
                    >
                      {material.note}
                    </p>
                    <p
                      className={cn(
                        "mt-2 font-display text-xl font-light italic sm:text-2xl",
                        material.tone === "dark"
                          ? "text-chalk"
                          : "text-ink",
                      )}
                    >
                      {material.name}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.12}>
              <p className="mt-5 flex items-start gap-2 text-[0.65rem] leading-relaxed tracking-[0.04em] text-slate">
                <Plus
                  aria-hidden="true"
                  className="mt-0.5 size-3 shrink-0"
                  strokeWidth={1.25}
                />
                Every piece arrives with a care card. Repairs and alterations
                are offered for the life of the garment.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Best sellers */}
      <section
        id="best-sellers"
        className="scroll-mt-24 border-b border-line"
      >
        <Container className="py-20 lg:py-24">
          <Reveal>
            <SectionIntro
              eyebrow="Best sellers"
              title={
                <>
                  The pieces asked for{" "}
                  <em className="italic text-graphite">first</em>.
                </>
              }
              description="Ahead of release, these are the silhouettes drawing the most private-preview requests — the quiet core of the men's wardrobe."
              action={<ArrowLink href="/best-sellers">View best sellers</ArrowLink>}
            />
          </Reveal>

          <div className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {menChapter.silhouettes.map((silhouette, index) => (
              <Reveal key={silhouette.name} delay={index * 0.06}>
                <div className="flex h-full flex-col justify-between bg-paper p-6">
                  <div className="flex items-start justify-between gap-4">
                    <p className="eyebrow text-[0.5rem] text-slate">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <p className="eyebrow text-[0.5rem] text-slate">
                      {silhouette.material}
                    </p>
                  </div>
                  <div className="mt-16">
                    <h3 className="font-display text-2xl leading-tight font-light">
                      {silhouette.name}
                    </h3>
                    <p className="mt-3 text-sm leading-[1.8] font-light text-slate">
                      {silhouette.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* New arrivals */}
      <section className="border-b border-line">
        <Container className="flex flex-col gap-8 py-14 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <Eyebrow withRule>New arrivals</Eyebrow>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.3rem)] leading-[1] font-light">
              Chapter One, arriving 2026.
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="max-w-xs">
            <p className="text-sm leading-[1.85] font-light text-slate">
              The men&apos;s first release is in its final stages. Private
              previews are open by appointment, ahead of the online release.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <Button asChild variant="brand-outline" size="brand">
              <Link href="/new-arrivals">Follow the chapter</Link>
            </Button>
          </Reveal>
        </Container>
      </section>

      {/* Social */}
      <section className="py-16 lg:py-24">
        <Container>
          <div className="flex flex-col gap-8 border-t border-line pt-10 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <Eyebrow withRule>Instagram</Eyebrow>
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-5 inline-flex items-baseline gap-4 font-display text-[clamp(2rem,4.8vw,3.6rem)] leading-none font-light italic"
              >
                {siteConfig.instagramHandle}
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-6 self-center text-slate transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                  strokeWidth={1}
                />
              </a>
            </Reveal>
            <Reveal delay={0.08} className="max-w-xs">
              <p className="text-sm leading-[1.85] font-light text-slate">
                Campaign studies, fabric notes and quiet moments from the
                atelier.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
