import type { ReactNode } from "react";

import { Eyebrow } from "@/components/brand/eyebrow";
import { cn } from "@/lib/utils";

export function SectionIntro({
  eyebrow,
  title,
  description,
  action,
  className,
  titleClassName,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
  titleClassName?: string;
}) {
  return (
    <div className={cn("space-y-8", className)}>
      <div className="flex flex-col gap-6 border-t border-line pt-6 sm:flex-row sm:items-start sm:justify-between">
        <Eyebrow withRule>{eyebrow}</Eyebrow>
        {action ? <div className="hidden sm:block">{action}</div> : null}
      </div>
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <h2
          className={cn(
            "font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.98] font-light tracking-[-0.02em] text-balance lg:col-span-7",
            titleClassName,
          )}
        >
          {title}
        </h2>
        {description ? (
          <div className="max-w-md text-[0.95rem] leading-[1.85] font-light text-slate lg:col-span-4 lg:col-start-9">
            {description}
          </div>
        ) : null}
      </div>
      {action ? <div className="sm:hidden">{action}</div> : null}
    </div>
  );
}
