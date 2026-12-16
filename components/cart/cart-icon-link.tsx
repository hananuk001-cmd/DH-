"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/features/cart/cart-store";
import { cn } from "@/lib/utils";

const iconLinkClass =
  "flex size-9 items-center justify-center text-ink/75 transition-colors duration-300 hover:text-ink";

export function CartIconLink() {
  const { count, hydrated } = useCart();
  return (
    <Link href="/bag" aria-label={count > 0 ? `Your bag, ${count} items` : "Your bag"} className={cn(iconLinkClass, "relative")}>
      <ShoppingBag aria-hidden="true" className="size-[18px]" strokeWidth={1.25} />
      {hydrated && count > 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex min-w-[18px] items-center justify-center rounded-full bg-ink px-1 py-0.5 text-[9px] leading-none tracking-normal text-chalk">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  );
}
