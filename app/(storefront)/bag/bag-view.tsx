"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useCart } from "@/features/cart/cart-store";
import { formatRupees } from "@/lib/orders/public";

export function BagView() {
  const { items, hydrated, setQty, removeItem, subtotal, shipping, total } =
    useCart();

  if (!hydrated) {
    return <p className="py-20 text-center text-sm text-slate">Opening your bag…</p>;
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto flex min-h-[52svh] max-w-xl flex-col items-center justify-center text-center">
        <p className="text-[0.6rem] tracking-[0.22em] uppercase text-slate">
          Client services — Bag
        </p>
        <h1 className="mt-6 font-display text-[clamp(2.4rem,5vw,4rem)] leading-none font-light tracking-[-0.02em] text-ink">
          Your bag is empty.
        </h1>
        <p className="mt-5 max-w-md text-sm leading-[1.9] font-light text-slate">
          Explore Chapter One and add a piece you would like the house to prepare.
        </p>
        <Button asChild variant="brand" size="brand" className="mt-9">
          <Link href="/men">Explore the collection</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-8">
        <ul className="border-t border-line">
          {items.map((item) => (
            <li
              key={item.lineId}
              className="grid gap-5 border-b border-line py-6 sm:grid-cols-[96px_1fr_auto] sm:gap-6"
            >
              <Link
                href={`/product/${item.slug}`}
                className="relative aspect-[4/5] w-full overflow-hidden bg-mist sm:w-24"
              >
                {item.image && (
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                )}
              </Link>

              <div className="min-w-0">
                <div className="flex items-start justify-between gap-4 sm:hidden">
                  <p className="font-display text-lg font-light text-ink">{item.name}</p>
                  <p className="text-sm font-light text-ink">
                    {formatRupees(item.price * item.quantity)}
                  </p>
                </div>
                <p className="hidden font-display text-xl font-light text-ink sm:block">
                  {item.name}
                </p>
                <p className="mt-1 text-xs text-slate">
                  {item.size} · {item.color} · SKU {item.sku}
                </p>
                <p className="mt-1 text-xs text-slate">
                  {item.stock > 0 ? `${item.stock} in stock` : "Unavailable"}
                </p>
                {item.isDemo && (
                  <p className="mt-1 text-[0.6rem] uppercase tracking-[0.18em] text-slate">
                    Demo sample product
                  </p>
                )}

                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <div className="inline-flex items-center border border-line">
                    <button
                      type="button"
                      onClick={() => setQty(item.lineId, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                      className="flex size-9 items-center justify-center text-ink transition hover:bg-mist disabled:opacity-40"
                      aria-label={`Decrease quantity of ${item.name}`}
                    >
                      <Minus className="size-3.5" strokeWidth={1.25} />
                    </button>
                    <span className="flex h-9 w-10 items-center justify-center text-sm tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty(item.lineId, item.quantity + 1)}
                      disabled={item.quantity >= Math.max(1, Math.min(item.stock, 10))}
                      className="flex size-9 items-center justify-center text-ink transition hover:bg-mist disabled:opacity-40"
                      aria-label={`Increase quantity of ${item.name}`}
                    >
                      <Plus className="size-3.5" strokeWidth={1.25} />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.lineId)}
                    className="inline-flex items-center gap-2 text-xs text-slate transition hover:text-red-700"
                  >
                    <Trash2 className="size-3.5" strokeWidth={1.25} />
                    Remove
                  </button>
                </div>
              </div>

              <p className="hidden pt-1 text-right text-sm font-light text-ink sm:block">
                {formatRupees(item.price * item.quantity)}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <aside className="lg:col-span-4">
        <div className="border border-line bg-mist/40 p-6 lg:sticky lg:top-28">
          <p className="text-[0.6rem] tracking-[0.22em] uppercase text-slate">
            Order summary
          </p>
          <dl className="mt-6 space-y-3 text-sm font-light">
            <div className="flex justify-between">
              <dt>Subtotal</dt>
              <dd>{formatRupees(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Shipping</dt>
              <dd>{shipping === 0 ? "Complimentary" : formatRupees(shipping)}</dd>
            </div>
            <div className="flex justify-between border-t border-line pt-4 text-base text-ink">
              <dt>Total</dt>
              <dd>{formatRupees(total)}</dd>
            </div>
          </dl>
          <Button asChild variant="brand" size="brand" className="mt-8 w-full">
            <Link href="/checkout">Proceed to checkout</Link>
          </Button>
          <p className="mt-4 text-center text-xs font-light text-slate">
            Shipping is complimentary on orders above ₹2,500.
          </p>
        </div>
      </aside>
    </div>
  );
}
