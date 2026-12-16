"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { menCategories } from "@/features/collections/data/categories";
import { chapters } from "@/features/collections/data/chapters";
import { cn } from "@/lib/utils";

type SearchEntry = {
  title: string;
  href: string;
  group: "Menswear" | "The house" | "Client services";
  description: string;
  keywords: string;
};

const extraEntries: SearchEntry[] = [
  {
    title: "Collections",
    href: "/collections",
    group: "The house",
    description: "An index of every DH chapter.",
    keywords: "collections chapters lookbook edit",
  },
  {
    title: "New Arrivals",
    href: "/new-arrivals",
    group: "The house",
    description: "The first release from the house.",
    keywords: "new arrivals launch chapter one",
  },
  {
    title: "Best Sellers",
    href: "/best-sellers",
    group: "The house",
    description: "The pieces drawing the most private-preview requests.",
    keywords: "best sellers most requested popular favourites",
  },
  {
    title: "About DH",
    href: "/about",
    group: "The house",
    description: "The philosophy, materials and making of Desire Harmony.",
    keywords: "about philosophy atelier materials fabric made in india story",
  },
  {
    title: "Contact",
    href: "/contact",
    group: "Client services",
    description: "Private appointments, press and client care.",
    keywords: "contact email appointment press client care help",
  },
  {
    title: "Your bag",
    href: "/bag",
    group: "Client services",
    description: "Review the pieces you have reserved.",
    keywords: "bag cart basket checkout",
  },
  {
    title: "Wishlist",
    href: "/wishlist",
    group: "Client services",
    description: "Pieces you are keeping in mind.",
    keywords: "wishlist saved favourites",
  },
  {
    title: "Account",
    href: "/account",
    group: "Client services",
    description: "Your DH account and order history.",
    keywords: "account sign in login orders profile",
  },
];

const searchIndex: SearchEntry[] = [
  ...chapters.map((chapter) => ({
    title: `${chapter.name} — Men's Chapter One`,
    href: `/${chapter.slug}`,
    group: "Menswear" as const,
    description: chapter.headline,
    keywords: [
      chapter.name,
      chapter.headline,
      chapter.description,
      "men menswear chapter one",
      ...chapter.keywords,
    ].join(" "),
  })),
  ...menCategories.map((category) => ({
    title: category.name,
    href: `/men/${category.slug}`,
    group: "Menswear" as const,
    description: category.headline,
    keywords: [
      category.name,
      category.headline,
      category.description,
      category.fabric,
    ].join(" "),
  })),
  ...extraEntries,
];

export function SearchDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [query, setQuery] = useState("");

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) setQuery("");
    onOpenChange(nextOpen);
  }

  const results = useMemo(() => {
    const normalised = query.trim().toLowerCase();
    if (!normalised) return searchIndex;
    return searchIndex.filter((entry) =>
      `${entry.title} ${entry.description} ${entry.keywords}`
        .toLowerCase()
        .includes(normalised),
    );
  }, [query]);

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        className="top-[12vh] max-h-[72svh] w-[calc(100%-2rem)] translate-y-0 gap-0 overflow-hidden border border-line bg-chalk p-0 shadow-dh sm:max-w-2xl"
        showCloseButton={false}
      >
        <DialogTitle className="sr-only">Search DH</DialogTitle>
        <DialogDescription className="sr-only">
          Search chapters, collections and client services.
        </DialogDescription>

        <div className="flex items-center gap-3 border-b border-line px-5">
          <Search
            aria-hidden="true"
            className="size-4 shrink-0 text-slate"
            strokeWidth={1.25}
          />
          <Input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search chapters, the house, client care…"
            aria-label="Search DH"
            className="h-14 rounded-none border-0 bg-transparent px-0 text-base font-light placeholder:text-slate/70 focus-visible:border-transparent focus-visible:ring-0 sm:text-[0.95rem]"
          />
          <kbd className="hidden shrink-0 border border-line px-2 py-1 text-[0.55rem] tracking-[0.14em] text-slate uppercase sm:block">
            Esc
          </kbd>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-2 py-3">
          {results.length === 0 ? (
            <div className="px-4 py-12 text-center">
              <p className="font-display text-2xl font-light">
                Nothing found for “{query}”.
              </p>
              <p className="mt-2 text-sm font-light text-slate">
                Try “shirts”, “materials” or “contact”.
              </p>
            </div>
          ) : (
            <ul>
              {results.map((entry, index) => {
                const startsGroup =
                  index === 0 || results[index - 1]?.group !== entry.group;

                return (
                  <li key={entry.href}>
                    {startsGroup ? (
                      <p className="eyebrow px-4 pt-4 pb-2 text-[0.55rem] text-slate">
                        {entry.group}
                      </p>
                    ) : null}
                    <Link
                      href={entry.href}
                      onClick={() => {
                        handleOpenChange(false);
                      }}
                      className="group flex items-start justify-between gap-6 px-4 py-3 transition-colors hover:bg-mist/50 focus-visible:bg-mist/50"
                    >
                      <span>
                        <span className="block font-display text-lg leading-tight font-normal">
                          {entry.title}
                        </span>
                        <span className="mt-1 block text-xs font-light text-slate">
                          {entry.description}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "mt-1 text-xs text-slate opacity-0 transition-opacity group-hover:opacity-100",
                        )}
                      >
                        ↗
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
