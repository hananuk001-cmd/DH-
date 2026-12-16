import Image from "next/image";
import Link from "next/link";
import type { ProductRecord } from "@/lib/catalog/types";

export function formatPrice(amount: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);
}

export function ProductCard({ product }: { product: ProductRecord }) {
  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-mist">
        <Image
          src={product.images[0]?.src ?? "/placeholder.png"}
          alt={product.images[0]?.alt ?? product.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <div className="absolute left-3 top-3 flex flex-col gap-2">
          {product.isDemo && (
            <span className="bg-paper/90 px-2.5 py-1 text-[0.55rem] tracking-[0.18em] uppercase text-ink">
              Demo sample
            </span>
          )}
          {product.isNewArrival && !product.isDemo && (
            <span className="bg-ink px-2.5 py-1 text-[0.55rem] tracking-[0.18em] uppercase text-chalk">
              New
            </span>
          )}
        </div>
        {product.stock <= 0 && (
          <div className="absolute inset-0 flex items-center justify-center bg-paper/60">
            <span className="border border-ink/20 bg-paper px-4 py-2 text-[0.6rem] tracking-[0.2em] uppercase text-ink">
              Currently unavailable
            </span>
          </div>
        )}
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-[0.6rem] tracking-[0.18em] uppercase text-slate">{product.category.replace("-", " ")}</p>
          <h3 className="mt-1.5 font-display text-[1.35rem] leading-tight font-light tracking-[-0.01em] text-ink">
            {product.name}
          </h3>
        </div>
        <div className="pt-5 text-right">
          <p className="text-sm font-light text-ink">{formatPrice(product.price)}</p>
          {product.compareAtPrice ? (
            <p className="mt-0.5 text-xs text-slate line-through">{formatPrice(product.compareAtPrice)}</p>
          ) : null}
        </div>
      </div>
    </Link>
  );
}
