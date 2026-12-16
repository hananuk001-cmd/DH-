import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

import { Eyebrow } from "@/components/brand/eyebrow";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/shared/container";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Speak with DH — Desire Harmony. Private appointments, client care, press and collaborations.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact | DH — Desire Harmony",
    description:
      "Private appointments, client care, press and collaborations with DH.",
    url: "/contact",
  },
};

function mailto(subject: string) {
  return `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(subject)}`;
}

const enquiries = [
  {
    title: "Private appointments",
    subject: "Private appointment request",
    body: "Preview Chapter One in person, with time to consider cloth, fit and proportion.",
  },
  {
    title: "Client care",
    subject: "Client care enquiry",
    body: "Sizing, materials, care, alterations or an existing order — write to us here.",
  },
  {
    title: "Press & collaborations",
    subject: "Press & collaboration enquiry",
    body: "For editorial requests, imagery or a conversation about working with the house.",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-line">
        <Container className="pt-14 pb-16 lg:pt-20 lg:pb-20">
          <Reveal>
            <Eyebrow withRule>Contact</Eyebrow>
            <h1 className="mt-8 max-w-4xl font-display text-[clamp(3rem,7.5vw,6.25rem)] leading-[0.9] font-light tracking-[-0.03em]">
              Speak with the house.
            </h1>
            <p className="mt-8 max-w-lg text-[0.95rem] leading-[1.9] font-light text-slate">
              Every message is read and answered by a person. We reply within two
              working days, Monday to Friday.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="py-14 lg:py-20">
        <Container>
          <div className="grid gap-px border border-line bg-line sm:grid-cols-3">
            {enquiries.map((enquiry, index) => (
              <Reveal key={enquiry.title} delay={index * 0.06}>
                <a
                  href={mailto(enquiry.subject)}
                  className="group flex h-full min-h-52 flex-col justify-between bg-paper p-6 transition-colors duration-500 hover:bg-mist lg:p-8"
                >
                  <span className="flex items-start justify-between gap-6">
                    <span className="eyebrow text-[0.5rem] text-slate">
                      0{index + 1}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 text-slate transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                      strokeWidth={1.25}
                    />
                  </span>
                  <span>
                    <span className="mt-10 block font-display text-2xl leading-tight font-light sm:text-[1.65rem]">
                      {enquiry.title}
                    </span>
                    <span className="mt-3 block text-sm leading-[1.8] font-light text-slate">
                      {enquiry.body}
                    </span>
                  </span>
                </a>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 grid gap-8 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="eyebrow text-[0.5rem] text-slate">Email</p>
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="link-underline mt-3 inline-block text-sm font-light"
              >
                {siteConfig.contactEmail}
              </a>
            </div>
            <div>
              <p className="eyebrow text-[0.5rem] text-slate">Instagram</p>
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline mt-3 inline-block text-sm font-light"
              >
                {siteConfig.instagramHandle}
              </a>
            </div>
            <div>
              <p className="eyebrow text-[0.5rem] text-slate">Studio</p>
              <p className="mt-3 text-sm font-light">
                By appointment, {siteConfig.country}
              </p>
            </div>
            <div>
              <p className="eyebrow text-[0.5rem] text-slate">Response time</p>
              <p className="mt-3 text-sm font-light">
                Within two working days
              </p>
            </div>
          </div>

          <p className="mt-10 max-w-xl text-xs leading-relaxed font-light text-slate">
            Prefer to write directly? Use{" "}
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="underline decoration-slate/40 underline-offset-4 transition-colors hover:text-ink"
            >
              {siteConfig.contactEmail}
            </a>
            . We do not use automated replies.
          </p>
        </Container>
      </section>
    </>
  );
}
