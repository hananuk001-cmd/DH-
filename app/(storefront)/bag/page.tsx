import type { Metadata } from "next";

import { Eyebrow } from "@/components/brand/eyebrow";
import { Container } from "@/components/shared/container";
import { BagView } from "@/app/(storefront)/bag/bag-view";

export const metadata: Metadata = {
  title: "Your bag",
  description: "Your DH — DESIRE HARMONY shopping bag.",
  robots: { index: false, follow: false },
};

export default function BagPage() {
  return (
    <div className="pb-24 pt-12 lg:pb-32 lg:pt-16">
      <Container>
        <Eyebrow withRule>Client services — Bag</Eyebrow>
        <h1 className="mt-6 font-display text-[clamp(2.6rem,6vw,4.5rem)] leading-[0.95] font-light tracking-[-0.03em] text-ink">
          Your bag.
        </h1>
        <div className="mt-12">
          <BagView />
        </div>
      </Container>
    </div>
  );
}
