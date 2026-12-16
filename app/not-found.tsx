import Link from "next/link";

import { Eyebrow } from "@/components/brand/eyebrow";
import { Wordmark } from "@/components/brand/wordmark";
import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col">
      <Container className="flex h-16 items-center border-b border-line lg:h-20">
        <Wordmark />
      </Container>
      <Container className="flex flex-1 flex-col justify-center py-20">
        <Eyebrow withRule>404 — Off the rail</Eyebrow>
        <h1 className="mt-6 max-w-3xl font-display text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.94] font-light tracking-[-0.03em]">
          This page has left the atelier.
        </h1>
        <p className="mt-6 max-w-md text-sm leading-[1.9] font-light text-slate">
          The page you were looking for is not here. It may have moved, or it may
          still be in preparation.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <Button asChild variant="brand" size="brand">
            <Link href="/">Return home</Link>
          </Button>
          <Link
            href="/collections"
            className="eyebrow link-underline text-ink"
          >
            Explore the chapters
          </Link>
        </div>
      </Container>
      <Container className="border-t border-line py-6">
        <p className="text-[0.6rem] tracking-[0.18em] text-slate uppercase">
          DH — Desire Harmony · Made in India
        </p>
      </Container>
    </div>
  );
}
