import Link from "next/link";

import { cn } from "@/lib/utils";

export function Wordmark({
  className,
  showTagline = true,
  taglineClassName,
}: {
  className?: string;
  showTagline?: boolean;
  taglineClassName?: string;
}) {
  return (
    <Link
      href="/"
      aria-label="DH — Desire Harmony, home"
      className={cn("group inline-flex items-baseline gap-3", className)}
    >
      <span className="font-display text-[1.8rem] leading-none tracking-[0.1em]">
        DH
      </span>
      {showTagline ? (
        <span
          className={cn(
            "eyebrow hidden text-[0.5rem] tracking-[0.32em] text-slate transition-colors duration-500 group-hover:text-current sm:inline",
            taglineClassName,
          )}
        >
          Desire Harmony
        </span>
      ) : null}
    </Link>
  );
}
