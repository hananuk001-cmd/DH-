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
import { getNewArrivals } from "@/lib/catalog/products";

export const metadata: Metadata = {
  title: "New Arrivals — Chapter One",
  description:
    "Chapter One, the first release from DH — Desire Harmony. A limited-run collection in natural fibres, made in India.",
  alternates: { canonical: "/new-arrivals" },
  openGraph: {
    title: "New Arrivals — Chapter One | DH",
    description:
      "Chapter One, the first release from DH — Desire Harmony. A limited-run collection in natural fibres, made in India.",
    url: "/new-arrivals",
  },
};

const steps = [
  {
    number: "01",
    title: "In the atelier",
    body: "Cloth is chosen, patterns refined and first samples fitted. Nothing leaves until it earns its place.",
  },
  {
    number: "02",
    title: "Private previews",
    body: "Appointments open to a small circle ahead of release, with time to consider the pieces in person.",
  },
  {
    number: "03",
    title: "The release",
    body: "Chapter One is published online in limited numbers, with full sizing, fabric notes and availability.",
  },
];

export default async function NewArrivalsPage() {
  const products = await getNewArrivals(8);
  const previewHref = `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(
    "Chapter One — private preview request",
  )}`;

  return (
    <>
      <section className="border-b border-line">
        <Container className="pt-14 pb-16 lg:pt-20 lg:pb-20">
          <Reveal>
            <Eyebrow withRule>New arrivals — Chapter One</Eyebrow>
            <h1 className="mt-8 max-w-4xl font-display text-[clamp(3rem,7.5vw,6.2rem)] leading-[0.9] font-light tracking-[-0.03em] text-balance">
              The first chapter, <em className="italic text-graphite">nearly</em>{" "}
              here.
            </h1>
            <div className="mt-8 grid gap-8 lg:grid-cols-12">
              <p className="max-w-xl text-[0.95rem] leading-[1.9] font-light text-slate lg:col-span-6">
                Chapter One is the first men&apos;s chapter: fluid tailoring, a
                restrained palette and cloth chosen for how it lives on the
                body. It is being made now, in small numbers, in India.
              </p>
              <p className="max-w-sm text-sm leading-[1.85] font-light text-slate lg:col-span-4 lg:col-start-9">
                The online release is planned for 2026. Private previews open
                first, by appointment.
              </p>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <Button asChild variant="brand" size="brand">
                <a href={previewHref}>Request a private preview</a>
              </Button>
              <ArrowLink href="/collections">See the chapters</ArrowLink>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="grain border-b border-line bg-mist/60">
        <Container className="py-16 lg:py-20">
          <div className="grid gap-10 sm:grid-cols-3 sm:gap-8">
            {steps.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.08}>
                <div className="border-t border-ink/20 pt-6">
                  <p className="eyebrow text-[0.55rem] text-slate">
                    {step.number}
                  </p>
                  <h2 className="mt-4 font-display text-2xl font-light">
                    {step.title}
                  </h2>
                  <p className="mt-3 text-sm leading-[1.85] font-light text-slate">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-20">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow withRule>Demo new arrivals</Eyebrow>
              <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.2rem)] leading-none font-light tracking-[-0.02em] text-ink">
                Chapter One, in sample.
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-[1.8] font-light text-slate">
              Demonstration products for this website. Sample imagery and stock do not represent real inventory.
            </p>
          </div>
          <div className="mt-10">
            <ProductGrid products={products} />
          </div>
        </Container>
      </section>

      <section>
        <Container className="flex flex-col gap-8 py-14 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow withRule>Before the release</Eyebrow>
            <h2 className="mt-4 max-w-2xl font-display text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.02] font-light">
              Begin with the men&apos;s wardrobe.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-[1.85] font-light text-slate">
              Five essentials share a single point of view. Explore the
              silhouettes behind the first release.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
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
