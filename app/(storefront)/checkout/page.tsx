import type { Metadata } from "next";
import Link from "next/link";

import { Eyebrow } from "@/components/brand/eyebrow";
import { Container } from "@/components/shared/container";
import { CheckoutForm } from "@/app/(storefront)/checkout/checkout-form";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your DH — DESIRE HARMONY order request.",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <div className="pb-24 pt-12 lg:pb-32 lg:pt-16">
      <Container>
        <Eyebrow withRule>WhatsApp order request</Eyebrow>
        <h1 className="mt-6 font-display text-[clamp(2.6rem,6vw,4.5rem)] leading-[0.95] font-light tracking-[-0.03em] text-ink">
          Checkout.
        </h1>
        <p className="mt-5 max-w-xl text-sm leading-[1.9] font-light text-slate">
          Review your pieces, add your delivery details, and send your order to DH on WhatsApp. Your order is not confirmed until you send the message and receive confirmation from the house.
        </p>
        <div className="mt-12">
          <CheckoutForm />
        </div>
        <div className="mt-12 border-t border-line pt-6">
          <Link href="/bag" className="link-underline text-sm font-light text-ink">
            ← Return to your bag
          </Link>
        </div>
      </Container>
    </div>
  );
}
