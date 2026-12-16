"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useCart } from "@/features/cart/cart-store";
import type { ProductRecord, Size } from "@/lib/catalog/types";
import { cn } from "@/lib/utils";

function formatPrice(amount: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);
}

export function ProductPurchasePanel({ product }: { product: ProductRecord }) {
  const router = useRouter();
  const { addItem } = useCart();
  const [size, setSize] = useState<Size | "">("");
  const [color, setColor] = useState<string>(product.colors[0]?.name ?? "");
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const outOfStock = product.stock <= 0;
  const maxQty = Math.max(1, Math.min(product.stock, 10));

  const selectedColor = useMemo(
    () => product.colors.find((c) => c.name === color) ?? product.colors[0],
    [color, product.colors],
  );

  function validate() {
    if (!size) return "Please select a size.";
    if (!selectedColor) return "Please select a colour.";
    if (outOfStock) return "This piece is currently unavailable.";
    if (qty < 1) return "Quantity must be at least 1.";
    if (qty > product.stock) return `Only ${product.stock} piece(s) available.`;
    return null;
  }

  function buildItem() {
    return {
      productId: product._id ?? product.slug,
      slug: product.slug,
      sku: product.sku,
      name: product.name,
      price: product.price,
      image: product.images[0]?.src ?? "",
      size: size as Size,
      color: selectedColor?.name ?? color,
      quantity: qty,
      stock: product.stock,
      isDemo: product.isDemo,
    };
  }

  function handleAddToCart() {
    const v = validate();
    if (v) { setError(v); return; }
    setError(null);
    addItem(buildItem());
    toast.success("Added to your bag", { description: `${product.name} · ${size} · ${selectedColor?.name}` });
  }

  function handleBuyNow() {
    const v = validate();
    if (v) { setError(v); return; }
    setError(null);
    addItem(buildItem());
    router.push("/checkout");
  }

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-7">
        <div className="relative aspect-[4/5] overflow-hidden bg-mist">
          <Image
            src={product.images[activeImage]?.src ?? product.images[0]?.src}
            alt={product.images[activeImage]?.alt ?? product.name}
            fill
            priority
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="object-cover"
          />
          {product.isDemo && (
            <span className="absolute left-4 top-4 bg-paper/95 px-3 py-1.5 text-[0.55rem] tracking-[0.2em] uppercase text-ink">
              Demo sample product
            </span>
          )}
        </div>
        {product.images.length > 1 && (
          <div className="mt-3 grid grid-cols-4 gap-3">
            {product.images.map((img, i) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setActiveImage(i)}
                className={cn(
                  "relative aspect-[4/5] overflow-hidden bg-mist ring-offset-2 transition",
                  i === activeImage ? "ring-1 ring-ink" : "opacity-70 hover:opacity-100",
                )}
                aria-label={`View image ${i + 1}`}
                aria-pressed={i === activeImage}
              >
                <Image src={img.src} alt={img.alt} fill sizes="120px" className="object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="lg:col-span-5">
        <p className="text-[0.6rem] tracking-[0.22em] uppercase text-slate">
          {product.category.replace("-", " ")} · {product.sku}
        </p>
        <h1 className="mt-3 font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-[0.95] font-light tracking-[-0.02em] text-ink">
          {product.name}
        </h1>
        <div className="mt-4 flex items-baseline gap-3">
          <p className="text-lg font-light text-ink">{formatPrice(product.price)}</p>
          {product.compareAtPrice ? (
            <p className="text-sm text-slate line-through">{formatPrice(product.compareAtPrice)}</p>
          ) : null}
          <span className="text-[0.65rem] tracking-[0.14em] uppercase text-slate">INR (incl. taxes)</span>
        </div>

        <p className="mt-6 text-[0.95rem] leading-[1.9] font-light text-graphite">{product.description}</p>

        {product.isDemo && (
          <p className="mt-4 border border-line bg-mist/60 px-4 py-3 text-xs leading-relaxed text-slate">
            <span className="font-medium text-ink">Demo / sample product.</span> This item is shown for website demonstration only and does not represent real inventory.
          </p>
        )}

        <div className="mt-8 space-y-6 border-t border-line pt-6">
          <div>
            <div className="flex items-center justify-between">
              <p className="text-[0.6rem] tracking-[0.2em] uppercase text-ink">Size</p>
              {!size && <p className="text-[0.65rem] text-slate">Select a size</p>}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => { setSize(s); setError(null); }}
                  className={cn(
                    "min-w-[3rem] border px-3 py-2.5 text-[0.7rem] tracking-[0.12em] uppercase transition-colors",
                    size === s
                      ? "border-ink bg-ink text-chalk"
                      : "border-line text-ink hover:border-ink",
                  )}
                  aria-pressed={size === s}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[0.6rem] tracking-[0.2em] uppercase text-ink">
              Colour <span className="ml-2 normal-case tracking-normal text-slate">{selectedColor?.name}</span>
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => { setColor(c.name); setError(null); }}
                  className={cn(
                    "flex items-center gap-2 border px-3 py-2 text-[0.7rem] tracking-[0.06em] transition-colors",
                    color === c.name ? "border-ink" : "border-line hover:border-ink/50",
                  )}
                  aria-pressed={color === c.name}
                  aria-label={c.name}
                >
                  <span className="inline-block size-4 border border-ink/15" style={{ backgroundColor: c.hex }} />
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[0.6rem] tracking-[0.2em] uppercase text-ink">Quantity</p>
            <div className="mt-3 inline-flex items-center border border-line">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="flex h-11 w-11 items-center justify-center text-ink transition hover:bg-mist disabled:opacity-40"
                aria-label="Decrease quantity"
                disabled={qty <= 1}
              >
                <Minus className="size-4" strokeWidth={1.25} />
              </button>
              <span className="flex h-11 w-12 items-center justify-center text-sm tabular-nums">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(maxQty, q + 1))}
                className="flex h-11 w-11 items-center justify-center text-ink transition hover:bg-mist disabled:opacity-40"
                aria-label="Increase quantity"
                disabled={qty >= maxQty}
              >
                <Plus className="size-4" strokeWidth={1.25} />
              </button>
            </div>
            <p className="mt-2 text-xs text-slate">
              {outOfStock ? (
                <span className="text-red-700">Currently unavailable</span>
              ) : product.stock <= 5 ? (
                <span>Only {product.stock} left in stock</span>
              ) : (
                <span>In stock</span>
              )}
            </p>
          </div>
        </div>

        {error && <p className="mt-4 text-sm text-red-700" role="alert">{error}</p>}

        <div className="mt-8 flex flex-col gap-3">
          <Button variant="brand" size="brand" className="w-full" onClick={handleAddToCart} disabled={outOfStock}>
            <ShoppingBag className="size-4" strokeWidth={1.25} />
            Add to bag
          </Button>
          <Button variant="brand-outline" size="brand" className="w-full" onClick={handleBuyNow} disabled={outOfStock}>
            Buy now
          </Button>
        </div>

        <div className="mt-10 space-y-6 border-t border-line pt-6">
          <div>
            <p className="text-[0.6rem] tracking-[0.2em] uppercase text-ink">Details</p>
            <ul className="mt-3 space-y-2 text-sm leading-[1.8] font-light text-graphite">
              {product.details.map((d) => (
                <li key={d} className="flex gap-3"><span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-silver" />{d}</li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-6 border-t border-line pt-6 text-sm">
            <div>
              <p className="text-[0.6rem] tracking-[0.18em] uppercase text-slate">Fabric</p>
              <p className="mt-2 font-light leading-relaxed text-graphite">{product.fabric}</p>
            </div>
            <div>
              <p className="text-[0.6rem] tracking-[0.18em] uppercase text-slate">Care</p>
              <p className="mt-2 font-light leading-relaxed text-graphite">{product.care}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
