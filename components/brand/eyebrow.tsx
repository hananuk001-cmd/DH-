import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Eyebrow({
  children,
  className,
  withRule = false,
}: {
  children: ReactNode;
  className?: string;
  withRule?: boolean;
}) {
  return (
    <p className={cn("eyebrow flex items-center gap-3 text-slate", className)}>
      {withRule ? (
        <span
          aria-hidden="true"
          className="block h-px w-8 shrink-0 bg-current opacity-60"
        />
      ) : null}
      <span>{children}</span>
    </p>
  );
}
