import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Wordmark } from "@/components/brand/wordmark";
import { ArrowLink } from "@/components/brand/arrow-link";
import { Container } from "@/components/shared/container";
import { footerNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  const appointmentHref = `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(
    "Private appointment request",
  )}`;

  return (
    <footer className="bg-ink text-chalk">
      <Container>
        <div className="grid gap-12 border-b border-chalk/15 py-16 lg:grid-cols-12 lg:gap-10 lg:py-20">
          <div className="lg:col-span-6">
            <Wordmark
              className="text-chalk"
              taglineClassName="text-chalk/50 group-hover:text-chalk"
            />
            <p className="mt-8 max-w-lg font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.02] font-light tracking-[-0.02em]">
              Desire, in harmony.
            </p>
            <p className="mt-5 max-w-sm text-sm leading-[1.85] font-light text-chalk/55">
              Considered menswear in natural fibres, made in limited runs in
              India. Designed to be lived in, and kept.
            </p>
            <div className="mt-8">
              <ArrowLink
                href={`mailto:${siteConfig.contactEmail}`}
                className="text-chalk"
              >
                Write to the house
              </ArrowLink>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-6">
            {footerNav.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <p className="eyebrow text-[0.55rem] text-chalk/40">
                  {group.title}
                </p>
                <ul className="mt-5 space-y-3">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="link-underline text-sm font-light text-chalk/70 transition-colors duration-300 hover:text-chalk"
                      >
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            <div>
              <p className="eyebrow text-[0.55rem] text-chalk/40">
                Client care
              </p>
              <ul className="mt-5 space-y-3">
                <li>
                  <a
                    href={`mailto:${siteConfig.contactEmail}`}
                    className="link-underline text-sm font-light text-chalk/70 transition-colors duration-300 hover:text-chalk"
                  >
                    Email us
                  </a>
                </li>
                <li>
                  <a
                    href={appointmentHref}
                    className="link-underline text-sm font-light text-chalk/70 transition-colors duration-300 hover:text-chalk"
                  >
                    Private appointments
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-sm font-light text-chalk/70 transition-colors duration-300 hover:text-chalk"
                  >
                    Instagram
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.25}
                    />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 py-8 text-[0.6rem] tracking-[0.18em] text-chalk/40 uppercase sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {siteConfig.name} — {siteConfig.fullName} · All rights reserved
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <span>Made in {siteConfig.country}</span>
            <span aria-hidden="true" className="text-chalk/20">
              /
            </span>
            <span>Chapter One · {siteConfig.established}</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
