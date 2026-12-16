"use client";

import { useEffect } from "react";

import { Wordmark } from "@/components/brand/wordmark";
import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // In production this is the hook for the project's error reporter.
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-svh flex-col">
      <Container className="flex h-16 items-center border-b border-line lg:h-20">
        <Wordmark />
      </Container>
      <Container className="flex flex-1 flex-col justify-center py-20">
        <p className="eyebrow text-slate">Something interrupted the house</p>
        <h1 className="mt-6 max-w-3xl font-display text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.94] font-light tracking-[-0.03em]">
          A moment, please.
        </h1>
        <p className="mt-6 max-w-md text-sm leading-[1.9] font-light text-slate">
          Something went wrong while loading this page. Please try again. If it
          continues,{" "}
          <a
            href={`mailto:${siteConfig.contactEmail}`}
            className="underline decoration-slate/40 underline-offset-4 transition-colors hover:text-ink"
          >
            write to the house
          </a>{" "}
          and we will look into it.
        </p>
        <div className="mt-9">
          <Button variant="brand" size="brand" onClick={reset}>
            Try again
          </Button>
        </div>
      </Container>
    </div>
  );
}
