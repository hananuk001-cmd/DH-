import Link from "next/link";

import { ArrowLink } from "@/components/brand/arrow-link";
import { CampaignPlate } from "@/components/brand/campaign-plate";
import { Eyebrow } from "@/components/brand/eyebrow";
import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { menCategories } from "@/features/collections/data/categories";
import type { Chapter } from "@/features/collections/data/chapters";
import { cn } from "@/lib/utils";

export function ChapterPage({ chapter }: { chapter: Chapter }) {
  const previewHref = `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(
    `${chapter.name} — private preview request`,
  )}`;

  return (
    <>
      <section className="border-b border-line">
        <Container className="grid gap-12 pt-14 pb-16 lg:grid-cols-12 lg:gap-8 lg:pt-20 lg:pb-24">
          <div className="lg:col-span-7 lg:pr-8">
            <Eyebrow withRule>
              {chapter.name} — {chapter.season}
            </Eyebrow>
            <h1 className="mt-8 font-display text-[clamp(3rem,7.5vw,6.25rem)] leading-[0.9] font-light tracking-[-0.03em] text-balance">
              {chapter.headline}
            </h1>
            <p className="mt-8 max-w-lg text-[0.95rem] leading-[1.9] font-light text-slate">
              {chapter.intro}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <Button asChild variant="brand" size="brand">
                <a href={previewHref}>Request a private preview</a>
              </Button>
              <ArrowLink href="/collections">All chapters</ArrowLink>
            </div>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <CampaignPlate
              className="aspect-[4/5] w-full"
              index={chapter.index}
              label={`${chapter.name} — Chapter One`}
              title={chapter.headline}
              tone="ink"
              titleClassName="text-[clamp(1.5rem,2.2vw,2rem)]"
            />
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <Eyebrow withRule>The silhouettes</Eyebrow>
              <p className="mt-5 max-w-[16rem] text-sm leading-[1.85] font-light text-slate">
                A first study of the chapter. Each piece is developed slowly,
                in cloth chosen for how it falls and how it lasts.
              </p>
            </div>

            <ul className="lg:col-span-8 lg:col-start-5">
              {chapter.silhouettes.map((silhouette, index) => (
                <li
                  key={silhouette.name}
                  className="grid gap-3 border-t border-line py-7 sm:grid-cols-12 sm:gap-6"
                >
                  <span className="eyebrow pt-1 text-[0.55rem] text-slate sm:col-span-1">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="sm:col-span-5">
                    <h2 className="font-display text-2xl leading-tight font-light sm:text-[1.7rem]">
                      {silhouette.name}
                    </h2>
                    <p className="eyebrow mt-2 text-[0.55rem] text-slate">
                      {silhouette.material}
                    </p>
                  </div>
                  <p className="text-sm leading-[1.85] font-light text-slate sm:col-span-6">
                    {silhouette.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="grain border-y border-line bg-mist/60">
        <Container className="grid gap-10 py-16 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-4">
            <Eyebrow withRule>The palette</Eyebrow>
            <p className="mt-5 max-w-xs text-sm leading-[1.85] font-light text-slate">
              A restrained set of tones, chosen to work together over time.
            </p>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {chapter.palette.map((colour) => (
                <div key={colour.name}>
                  <div
                    className={cn(
                      "grain aspect-square border border-ink/10",
                    )}
                    style={{ backgroundColor: colour.hex }}
                  />
                  <p className="mt-3 text-[0.7rem] tracking-[0.14em] uppercase text-slate">
                    {colour.name}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-8 border-t border-ink/10 pt-5 text-xs leading-relaxed font-light text-slate">
              {chapter.note} Final colourways are confirmed at release.
            </p>
          </div>
        </Container>
      </section>

      <section className="border-t border-line py-16 lg:py-20">
        <Container>
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Eyebrow>The men&apos;s wardrobe</Eyebrow>
              <div className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
                {menCategories.map((category) => (
                  <Link
                    key={category.slug}
                    href={`/men/${category.slug}`}
                    className="link-underline font-display text-[clamp(1.5rem,2.6vw,2.1rem)] leading-none font-light"
                  >
                    {category.name}
                  </Link>
                ))}
              </div>
            </div>
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-8">
              <ArrowLink href="/best-sellers">Best sellers</ArrowLink>
              <ArrowLink href="/about">Our philosophy</ArrowLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
