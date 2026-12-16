"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { formatRupees, type PublicOrder } from "@/lib/orders/public";

type ResponseData = {
  order?: PublicOrder;
  whatsappUrl?: string;
  error?: string;
};

export function OrderSuccessView() {
  const params = useParams<{ orderId: string }>();
  const orderNumber = decodeURIComponent(params.orderId ?? "");
  const [data, setData] = useState<ResponseData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch(`/api/orders/${encodeURIComponent(orderNumber)}`)
      .then(async (res) => ({ ok: res.ok, json: (await res.json()) as ResponseData }))
      .then(({ ok, json }) => {
        if (!active) return;
        if (!ok || !json.order) {
          setError(json.error ?? "We could not load your order.");
          return;
        }
        setData(json);
      })
      .catch(() => {
        if (active) setError("Network error. Please try refreshing this page.");
      });
    return () => {
      active = false;
    };
  }, [orderNumber]);

  if (error) {
    return (
      <div className="border border-line bg-mist/40 p-10 text-center">
        <p className="text-lg font-light text-ink">{error}</p>
        <Button asChild variant="brand" size="brand" className="mt-7">
          <Link href="/bag">Return to your bag</Link>
        </Button>
      </div>
    );
  }

  if (!data?.order) {
    return <p className="py-20 text-center text-sm text-slate">Loading your order…</p>;
  }

  const order = data.order;

  return (
    <div className="space-y-12">
      <section className="border border-line bg-mist/50 p-7 sm:p-10">
        <p className="text-[0.6rem] tracking-[0.22em] uppercase text-slate">
          Order received — {order.orderNumber}
        </p>
        <h1 className="mt-6 max-w-3xl font-display text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.05] font-light tracking-[-0.02em] text-ink">
          Thank you for choosing DH — DESIRE HARMONY. Your order has been received. Please send the order details through WhatsApp to complete your order request. Our team will review and confirm your order.
        </h1>
        <p className="mt-6 inline-flex border border-ink/25 px-4 py-2 text-[0.62rem] tracking-[0.2em] uppercase text-ink">
          Status: Pending confirmation
        </p>
      </section>

      <section className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="font-display text-2xl font-light text-ink">Order summary</h2>
          <ul className="mt-6 border-t border-line">
            {order.items.map((item, index) => (
              <li key={`${item.sku}-${index}`} className="grid gap-2 border-b border-line py-5 sm:grid-cols-[1fr_auto]">
                <div>
                  <p className="text-sm font-light text-ink">{item.name}</p>
                  <p className="mt-1 text-xs text-slate">
                    SKU {item.sku} · Size {item.size} · Colour {item.color} · Qty {item.quantity}
                  </p>
                  {item.isDemo && (
                    <p className="mt-1 text-[0.6rem] uppercase tracking-[0.18em] text-slate">
                      Demo sample item
                    </p>
                  )}
                </div>
                <p className="text-sm font-light text-ink">{formatRupees(item.lineTotal)}</p>
              </li>
            ))}
          </ul>
          <dl className="mt-6 space-y-2 text-sm font-light">
            <div className="flex justify-between text-graphite">
              <dt>Subtotal</dt>
              <dd>{formatRupees(order.subtotal)}</dd>
            </div>
            <div className="flex justify-between text-graphite">
              <dt>Shipping</dt>
              <dd>{order.shipping === 0 ? "Complimentary" : formatRupees(order.shipping)}</dd>
            </div>
            <div className="flex justify-between border-t border-line pt-3 text-base text-ink">
              <dt>Total</dt>
              <dd>{formatRupees(order.total)}</dd>
            </div>
          </dl>
        </div>

        <aside className="lg:col-span-5">
          <h2 className="font-display text-2xl font-light text-ink">Customer & delivery</h2>
          <div className="mt-6 border border-line p-6 text-sm leading-[1.8] font-light text-graphite">
            <p className="text-ink">{order.customer.fullName}</p>
            <p>{order.customer.phone}</p>
            {order.customer.email && <p>{order.customer.email}</p>}
            <p className="mt-4">
              {order.customer.line1}
              <br />
              {order.customer.line2}
              <br />
              {order.customer.city}, {order.customer.state} — {order.customer.pincode}
            </p>
            {order.customer.deliveryInstructions && (
              <p className="mt-4 border-t border-line pt-3 text-xs">
                Instructions: {order.customer.deliveryInstructions}
              </p>
            )}
          </div>
        </aside>
      </section>

      <section className="border border-line bg-paper p-7 sm:p-10">
        <p className="text-[0.6rem] tracking-[0.22em] uppercase text-slate">
          Next step — WhatsApp
        </p>
        <h2 className="mt-4 font-display text-2xl font-light text-ink">
          Please send your order to the house.
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-[1.9] font-light text-slate">
          Tap the button below to open WhatsApp with your order details prefilled. The message is not sent automatically — you must press <strong className="font-normal text-ink">SEND</strong> in WhatsApp. Our team will review it and confirm your order once payment and availability are checked.
        </p>
        {data.whatsappUrl && (
          <a
            href={data.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex h-12 items-center justify-center border border-ink bg-ink px-8 text-[0.6875rem] tracking-[0.22em] text-chalk uppercase transition hover:border-graphite hover:bg-graphite"
          >
            Open WhatsApp & press Send
          </a>
        )}
      </section>

      <div>
        <Button asChild variant="brand" size="brand">
          <Link href="/men">Continue shopping</Link>
        </Button>
      </div>
    </div>
  );
}
