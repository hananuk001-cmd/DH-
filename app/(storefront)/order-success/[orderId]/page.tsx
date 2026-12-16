import type { Metadata } from "next";

import { Container } from "@/components/shared/container";
import { OrderSuccessView } from "@/app/(storefront)/order-success/[orderId]/order-success-view";

export const metadata: Metadata = {
  title: "Order received",
  description: "Your DH — DESIRE HARMONY order request details.",
  robots: { index: false, follow: false },
};

// Order confirmation URLs are per-request dynamic segments.
export const instant = false;

export default function OrderSuccessPage() {
  return (
    <div className="pb-24 pt-12 lg:pb-32 lg:pt-16">
      <Container>
        <OrderSuccessView />
      </Container>
    </div>
  );
}
