"use client";

import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";

import { Wordmark } from "@/components/brand/wordmark";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { mainNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";

export function MobileNav() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label="Open menu"
          className="group -ml-2 flex size-10 items-center justify-center lg:hidden"
        >
          <span aria-hidden="true" className="flex w-5 flex-col gap-[5px]">
            <span className="h-px w-5 bg-ink transition-all duration-300 group-hover:w-3.5" />
            <span className="h-px w-3.5 bg-ink transition-all duration-300 group-hover:w-5" />
          </span>
        </button>
      </SheetTrigger>

      <SheetContent
        side="left"
        showCloseButton={false}
        className="w-full max-w-[22rem] gap-0 border-r border-line bg-paper p-0"
      >
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <SheetDescription className="sr-only">
          Navigate the DH storefront
        </SheetDescription>

        <div className="flex h-full flex-col">
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-5">
            <Wordmark taglineClassName="text-slate" />
            <SheetClose asChild>
              <button
                type="button"
                aria-label="Close menu"
                className="-mr-2 flex size-10 items-center justify-center text-slate transition-colors hover:text-ink"
              >
                <X aria-hidden="true" className="size-4" strokeWidth={1.25} />
              </button>
            </SheetClose>
          </div>

          <nav
            aria-label="Mobile primary"
            className="flex-1 overflow-y-auto px-5 py-8"
          >
            <p className="eyebrow text-[0.55rem] text-slate">Navigate</p>
            <ul className="mt-4">
              {mainNav.map((item, index) => (
                <li key={item.href} className="border-b border-line/70">
                  <SheetClose asChild>
                    <Link
                      href={item.href}
                      className="group flex items-baseline justify-between gap-4 py-4"
                    >
                      <span className="font-display text-[1.75rem] leading-none font-light">
                        {item.title}
                      </span>
                      <span className="flex items-center gap-2 text-[0.55rem] tracking-[0.18em] text-slate uppercase">
                        {String(index + 1).padStart(2, "0")}
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={1.25}
                        />
                      </span>
                    </Link>
                  </SheetClose>
                </li>
              ))}
            </ul>

            <div className="mt-8 grid grid-cols-3 gap-3">
              {[
                { label: "Account", href: "/account" },
                { label: "Wishlist", href: "/wishlist" },
                { label: "Bag", href: "/bag" },
              ].map((item) => (
                <SheetClose asChild key={item.href}>
                  <Link
                    href={item.href}
                    className="eyebrow border border-line px-2 py-3 text-center text-[0.5rem] text-ink/70 transition-colors hover:border-ink hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </SheetClose>
              ))}
            </div>
          </nav>

          <div className="shrink-0 border-t border-line px-5 py-6">
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="text-sm font-light text-ink transition-colors hover:text-graphite"
            >
              {siteConfig.contactEmail}
            </a>
            <p className="mt-2 text-[0.65rem] tracking-[0.16em] text-slate uppercase">
              {siteConfig.country} · {siteConfig.established}
            </p>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
