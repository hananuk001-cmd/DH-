import type { Metadata } from "next";

import { ArrowLink } from "@/components/brand/arrow-link";
import { EmptyState } from "@/components/shop/empty-state";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Account",
  description: "Your DH client account.",
  robots: { index: false, follow: false },
};

export default function AccountPage() {
  const accountHref = `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(
    "Client account — early access",
  )}`;

  return (
    <EmptyState
      eyebrow="Client services — Account"
      title="A private account, in preparation."
      description="Client accounts, order history and saved addresses open with the first release. For early access and private previews, write to the house directly."
    >
      <Button asChild variant="brand" size="brand">
        <a href={accountHref}>Request early access</a>
      </Button>
      <ArrowLink href="/collections">Explore the chapters</ArrowLink>
    </EmptyState>
  );
}
