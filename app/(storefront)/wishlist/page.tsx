import type { Metadata } from "next";
import Link from "next/link";

import { ArrowLink } from "@/components/brand/arrow-link";
import { EmptyState } from "@/components/shop/empty-state";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Wishlist",
  description: "Pieces saved to your DH wishlist.",
  robots: { index: false, follow: false },
};

export default function WishlistPage() {
  return (
    <EmptyState
      eyebrow="Client services — Wishlist"
      title="Nothing saved yet."
      description="When the collection opens, keep the pieces you are considering here. Your wishlist will stay with your account."
    >
      <Button asChild variant="brand" size="brand">
        <Link href="/collections">Explore the chapters</Link>
      </Button>
      <ArrowLink href="/account">Your account</ArrowLink>
    </EmptyState>
  );
}
