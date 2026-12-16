import type { ReactNode } from "react";

import { Eyebrow } from "@/components/brand/eyebrow";
import { Container } from "@/components/shared/container";

export function EmptyState({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section>
      <Container className="flex min-h-[62svh] max-w-2xl flex-col items-center justify-center py-20 text-center">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-6 font-display text-[clamp(2.5rem,5vw,4.2rem)] leading-[0.98] font-light tracking-[-0.02em] text-balance">
          {title}
        </h1>
        <div className="mt-5 max-w-md text-sm leading-[1.9] font-light text-slate">
          {description}
        </div>
        {children ? (
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            {children}
          </div>
        ) : null}
      </Container>
    </section>
  );
}
