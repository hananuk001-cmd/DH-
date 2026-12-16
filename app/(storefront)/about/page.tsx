import type { Metadata } from "next";
import Link from "next/link";

import { ArrowLink } from "@/components/brand/arrow-link";
import { CampaignPlate } from "@/components/brand/campaign-plate";
import { Eyebrow } from "@/components/brand/eyebrow";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/shared/container";
import { SectionIntro } from "@/components/shared/section-intro";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About DH",
  description:
    "The philosophy, materials and making of DH — Desire Harmony: quietly expressive clothing in natural fibres, designed and made in India.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About DH — Desire Harmony",
    description:
      "The philosophy, materials and making of DH — a premium Indian fashion house.",
    url: "/about",
  },
};

const philosophies = [
  {
    number: "01",
    title: "Begin with cloth",
    body: "Fibre comes before form. We choose materials for how they feel, how they fall and how they will age against the body — not for how they photograph on a hanger.",
  },
  {
    number: "02",
    title: "Remove, then remove again",
    body: "A silhouette should carry only what it needs. Our patterns are refined until nothing is left to take away, and nothing feels missing.",
  },
  {
    number: "03",
    title: "Make less, better",
    body: "Chapters are released in small numbers. We would rather make fewer pieces well, and know the people who make them, than produce on a calendar we do not believe in.",
  },
];

const fibres = [
  {
    name: "Silk",
    detail:
      "Washed and matte rather than high-shine. Chosen for movement and a quiet lightness against the skin.",
  },
  {
    name: "Wool",
    detail:
      "Fine, breathable and resilient. Blended where it improves the drape, never to cut a corner.",
  },
  {
    name: "Cotton",
    detail:
      "Long-staple cotton with weight and body. The backbone of the everyday pieces in each chapter.",
  },
  {
    name: "Linen",
    detail:
      "Allowed to crease. A cloth that records the day and softens with every wear.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-line">
        <Container className="grid gap-12 pt-14 pb-16 lg:grid-cols-12 lg:gap-8 lg:pt-20 lg:pb-24">
          <div className="lg:col-span-7 lg:pr-8">
            <Reveal>
              <Eyebrow withRule>About DH — Desire Harmony</Eyebrow>
              <h1 className="mt-8 font-display text-[clamp(3rem,7.5vw,6.25rem)] leading-[0.9] font-light tracking-[-0.03em]">
                Desire, in harmony.
              </h1>
              <p className="mt-8 max-w-xl text-[0.95rem] leading-[1.9] font-light text-slate">
                DH is a premium men&apos;s fashion house built around a simple
                tension: wanting beautifully, and wanting quietly. We make
                menswear for men who would rather be remembered for how they
                carried themselves than for what they wore.
              </p>
              <p className="mt-5 max-w-xl text-[0.95rem] leading-[1.9] font-light text-slate">
                The house works in chapters — small, complete men&apos;s
                collections released when they are ready. Natural fibres,
                deliberate proportion, and a palette that stays in conversation
                with itself.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <Reveal delay={0.1}>
              <CampaignPlate
                className="aspect-[4/5] w-full"
                index="00"
                label="The house"
                title="A quiet point of view."
                tone="ink"
                titleClassName="text-[clamp(1.5rem,2.2vw,2rem)]"
              />
            </Reveal>
          </div>
        </Container>
      </section>

      <section id="philosophy" className="scroll-mt-24 py-20 lg:py-28">
        <Container>
          <Reveal>
            <SectionIntro
              eyebrow="Philosophy"
              title={
                <>
                  Less, but <em className="italic text-graphite">considered</em>.
                </>
              }
              description="Luxury, to us, is not abundance. It is the confidence to stop at the right point — and the patience to get there."
            />
          </Reveal>

          <div className="mt-14 grid gap-10 sm:grid-cols-3 sm:gap-8">
            {philosophies.map((item, index) => (
              <Reveal key={item.number} delay={index * 0.08}>
                <div className="border-t border-line pt-6">
                  <p className="eyebrow text-[0.55rem] text-slate">
                    {item.number}
                  </p>
                  <h2 className="mt-4 font-display text-2xl font-light">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-sm leading-[1.9] font-light text-slate">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="grain border-y border-line bg-mist/60">
        <Container className="grid gap-12 py-20 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-4">
            <Reveal>
              <Eyebrow withRule>Materials & care</Eyebrow>
              <h2 className="mt-6 font-display text-[clamp(2.4rem,4.2vw,3.6rem)] leading-[0.98] font-light">
                Cloth with a memory.
              </h2>
              <p className="mt-6 max-w-sm text-sm leading-[1.9] font-light text-slate">
                Every piece arrives with a care card. Wash less, air often, and
                let the cloth learn your shape. Repairs and alterations are
                offered for the life of the garment.
              </p>
            </Reveal>
          </div>

          <div
            className="scroll-mt-24 lg:col-span-7 lg:col-start-6"
            id="materials"
          >
            <dl>
              {fibres.map((fibre, index) => (
                <Reveal key={fibre.name} delay={index * 0.05}>
                  <div className="grid gap-2 border-t border-ink/15 py-5 sm:grid-cols-12 sm:gap-6">
                    <dt className="font-display text-xl font-light sm:col-span-3">
                      {fibre.name}
                    </dt>
                    <dd className="text-sm leading-[1.85] font-light text-slate sm:col-span-9">
                      {fibre.detail}
                    </dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      <section className="py-20 lg:py-28">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <Eyebrow withRule>Making</Eyebrow>
                <h2 className="mt-6 font-display text-[clamp(2.4rem,4.5vw,3.8rem)] leading-[0.98] font-light">
                  Made in India. Made with care.
                </h2>
              </Reveal>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <Reveal delay={0.08}>
                <p className="text-[0.95rem] leading-[1.9] font-light text-slate">
                  The house develops each chapter with a small circle of ateliers
                  across India — partners chosen for their craft, their
                  patience, and their willingness to work at a human pace.
                </p>
                <p className="mt-5 text-[0.95rem] leading-[1.9] font-light text-slate">
                  Production is limited by design. It keeps the work
                  accountable, the materials honest, and the pieces rare enough
                  to feel like they belong to you.
                </p>
                <div className="mt-8 border-t border-line pt-6">
                  <dl className="grid grid-cols-2 gap-6">
                    <div>
                      <dt className="eyebrow text-[0.5rem] text-slate">
                        Designed & made
                      </dt>
                      <dd className="mt-2 text-sm font-light">India</dd>
                    </div>
                    <div>
                      <dt className="eyebrow text-[0.5rem] text-slate">
                        Release rhythm
                      </dt>
                      <dd className="mt-2 text-sm font-light">
                        Chapters, not seasons
                      </dd>
                    </div>
                  </dl>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-ink text-chalk">
        <Container className="grid gap-10 py-16 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow withRule className="text-chalk/45">
                The invitation
              </Eyebrow>
              <h2 className="mt-6 max-w-2xl font-display text-[clamp(2.2rem,4.4vw,3.8rem)] leading-[1.02] font-light">
                The first chapter is best seen in person.
              </h2>
            </Reveal>
          </div>
          <div className="flex flex-col justify-end gap-5 lg:col-span-4 lg:col-start-9">
            <Reveal delay={0.08}>
              <p className="text-sm leading-[1.85] font-light text-chalk/55">
                Private previews are held by appointment in {siteConfig.country}
                . Write to the house, and we will find a time.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <Button asChild variant="brand-light" size="brand">
                  <Link href="/contact">Speak with the house</Link>
                </Button>
                <ArrowLink href="/collections" className="text-chalk">
                  The chapters
                </ArrowLink>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
