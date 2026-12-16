import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Eyebrow } from "@/components/brand/eyebrow";
import { DhMark } from "@/components/brand/dh-mark";
import type { Chapter } from "@/features/collections/data/chapters";
import { cn } from "@/lib/utils";

export function ChapterCard({
  chapter,
  className,
}: {
  chapter: Chapter;
  className?: string;
}) {
  const isDark = chapter.slug === "men";

  return (
    <Link
      href={`/${chapter.slug}`}
      className={cn(
        "group relative flex aspect-[4/5] flex-col justify-between overflow-hidden p-7 transition-colors duration-500 sm:p-9",
        isDark ? "bg-ink text-chalk" : "bg-mist text-ink",
        className,
      )}
    >
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        <DhMark
          className={cn(
            "absolute -right-[38%] -bottom-[28%] h-[105%] w-[130%] transition-transform duration-[1200ms] ease-out group-hover:scale-105 group-hover:-rotate-2",
            isDark ? "text-chalk/10" : "text-ink/10",
          )}
        />
        <div
          className={cn(
            "absolute inset-4 border sm:inset-6",
            isDark ? "border-chalk/15" : "border-ink/15",
          )}
        />
      </div>

      <div className="relative flex items-start justify-between gap-4">
        <Eyebrow
          className={cn(isDark ? "text-chalk/50" : "text-ink/50")}
        >
          {chapter.name} — Chapter One
        </Eyebrow>
        <span
          aria-hidden="true"
          className="font-display text-lg leading-none font-light opacity-40"
        >
          {chapter.index}
        </span>
      </div>

      <div className="relative">
        <p
          className={cn(
            "eyebrow mb-5 text-[0.55rem]",
            isDark ? "text-chalk/40" : "text-ink/45",
          )}
        >
          {chapter.season}
        </p>
        <h3 className="font-display text-[clamp(2.6rem,4.5vw,4rem)] leading-[0.95] font-light">
          {chapter.name}
        </h3>
        <p
          className={cn(
            "mt-5 max-w-xs text-sm leading-[1.85] font-light",
            isDark ? "text-chalk/65" : "text-ink/65",
          )}
        >
          {chapter.description}
        </p>
        <span
          className={cn(
            "eyebrow mt-8 inline-flex items-center gap-3",
            isDark ? "text-chalk" : "text-ink",
          )}
        >
          <span className="link-underline">Explore chapter</span>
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
