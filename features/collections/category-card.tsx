import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Eyebrow } from "@/components/brand/eyebrow";
import type { MenCategory } from "@/features/collections/data/categories";
import { cn } from "@/lib/utils";

export function CategoryCard({
  category,
  className,
}: {
  category: MenCategory;
  className?: string;
}) {
  return (
    <Link
      href={`/men/${category.slug}`}
      className={cn(
        "group relative flex aspect-[4/5] flex-col justify-between border border-line bg-paper p-6 transition-colors duration-500 hover:border-ink hover:bg-ink hover:text-chalk focus-visible:border-ink focus-visible:bg-ink focus-visible:text-chalk sm:p-7",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <Eyebrow className="text-slate transition-colors duration-500 group-hover:text-chalk/50 group-focus-visible:text-chalk/50">
          Menswear — Chapter One
        </Eyebrow>
        <span
          aria-hidden="true"
          className="font-display text-lg leading-none font-light opacity-40"
        >
          {category.index}
        </span>
      </div>

      <div>
        <h3 className="font-display text-[clamp(2rem,3.2vw,2.8rem)] leading-[0.95] font-light">
          {category.name}
        </h3>
        <p className="mt-4 line-clamp-3 max-w-xs text-sm leading-[1.8] font-light text-slate transition-colors duration-500 group-hover:text-chalk/65 group-focus-visible:text-chalk/65">
          {category.description}
        </p>
        <span className="eyebrow mt-7 inline-flex items-center gap-3">
          <span className="link-underline">Explore</span>
          <ArrowUpRight
            aria-hidden="true"
            className="size-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={1.25}
          />
        </span>
      </div>
    </Link>
  );
}
