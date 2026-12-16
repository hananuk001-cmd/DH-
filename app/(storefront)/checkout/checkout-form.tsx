"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/config/site";
import { useCart } from "@/features/cart/cart-store";
import { formatRupees } from "@/lib/orders/public";
import { cn } from "@/lib/utils";

type FieldName =
  | "fullName"
  | "phone"
  | "email"
  | "line1"
  | "line2"
  | "city"
  | "state"
  | "pincode"
  | "deliveryInstructions";

type Customer = Record<FieldName, string>;

const emptyCustomer: Customer = {
  fullName: "",
  phone: "",
  email: "",
  line1: "",
  line2: "",
  city: "",
  state: "",
  pincode: "",
  deliveryInstructions: "",
};

function validateCustomer(c: Customer) {
  const errors: Partial<Record<FieldName, string>> = {};
  if (c.fullName.trim().length < 2) errors.fullName = "Enter your full name.";
  if (!/^[6-9]\d{9}$/.test(c.phone.trim()))
    errors.phone = "Enter a valid 10-digit mobile number.";
  if (c.email.trim() && !/^\S+@\S+\.\S+$/.test(c.email.trim()))
    errors.email = "Enter a valid email address.";
  if (c.line1.trim().length < 3) errors.line1 = "Enter your house / building.";
  if (c.line2.trim().length < 3) errors.line2 = "Enter your street / locality.";
  if (c.city.trim().length < 2) errors.city = "Enter your city.";
  if (c.state.trim().length < 2) errors.state = "Enter your state.";
  if (!/^\d{6}$/.test(c.pincode.trim())) errors.pincode = "Enter a valid 6-digit PIN code.";
  return errors;
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.2 11.7a8.2 8.2 0 0 1-12.1 7.2L3 20l1.2-4.9a8.2 8.2 0 1 1 16-3.4Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.2 7.8c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4-.1.6l-.6.7c-.2.2-.2.4 0 .6.4.7 1 1.3 1.7 1.7.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.3.3.5 0 .5-.2 1-.6 1.3-.4.4-1 .6-1.6.5-1.1-.2-2.2-.8-3.3-1.7-1-.9-1.8-2-2.1-3.1-.2-.8 0-1.8.3-2.5Z" />
    </svg>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  required,
  type = "text",
  placeholder,
  autoComplete,
  inputMode,
  maxLength,
  className,
}: {
  id: FieldName;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  inputMode?: "text" | "numeric" | "tel" | "email";
  maxLength?: number;
  className?: string;
}) {
  return (
    <div className={className}>
      <Label htmlFor={id} className="text-[0.62rem] tracking-[0.18em] uppercase text-ink">
        {label} {required && <span aria-hidden="true">*</span>}
      </Label>
      <Input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        maxLength={maxLength}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          "mt-2 h-11 rounded-none border-line bg-paper px-3 text-sm font-light",
          error && "border-red-600 focus-visible:ring-red-600/20",
        )}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

export function CheckoutForm() {
  const { items, hydrated, subtotal, shipping, total } = useCart();
  const [customer, setCustomer] = useState<Customer>(emptyCustomer);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
  const [whatsappOpened, setWhatsappOpened] = useState(false);

  const setField = (name: FieldName) => (value: string) => {
    setCustomer((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    const nextErrors = validateCustomer(customer);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      toast.error("Please correct the highlighted fields.");
      return;
    }
    if (!hydrated || items.length === 0) {
      setFormError("Your bag is empty. Add a piece before placing an order.");
      return;
    }
    setFormError(null);
    setWhatsappOpened(false);
    const lines = [
      "DH – DESIRE HARMONY",
      "NEW CUSTOMER ORDER",
      "",
      `Customer Name: ${customer.fullName.trim()}`,
      `Customer Mobile: ${customer.phone.trim()}`,
      ...(customer.email.trim() ? [`Email: ${customer.email.trim()}`] : []),
      "Delivery Address:",
      customer.line1.trim(),
      customer.line2.trim(),
      `${customer.city.trim()}, ${customer.state.trim()} - ${customer.pincode.trim()}`,
      ...(customer.deliveryInstructions.trim()
        ? [`Delivery Instructions: ${customer.deliveryInstructions.trim()}`]
        : []),
      "",
      "Ordered Products:",
      ...items.flatMap((item, index) => [
        "",
        `${index + 1}. ${item.name}`,
        `Size: ${item.size}`,
        `Colour: ${item.color}`,
        `Quantity: ${item.quantity}`,
        `Unit Price: ${formatRupees(item.price)}`,
        `Item Total: ${formatRupees(item.price * item.quantity)}`,
      ]),
      "",
      `Subtotal: ${formatRupees(subtotal)}`,
      `Shipping: ${shipping === 0 ? "Complimentary" : formatRupees(shipping)}`,
      `Grand Total: ${formatRupees(total)}`,
      "Order Status: Awaiting confirmation",
      "",
      "Please confirm availability and delivery details. This order is not confirmed until I send this message and receive confirmation from DH.",
    ];
    const number = siteConfig.whatsappBusinessNumber.replace(/\D/g, "");
    const url = `https://wa.me/${number}?text=${encodeURIComponent(lines.join("\n"))}`;
    setWhatsappUrl(url);

    // Open directly from the customer's click so mobile can hand off to the
    // WhatsApp app and desktop can open WhatsApp Web without a backend call.
    const whatsappWindow = window.open(url, "_blank");
    if (whatsappWindow) {
      whatsappWindow.opener = null;
      setWhatsappOpened(true);
      toast.success("WhatsApp opened. Review your order and press Send to place it.");
    } else {
      setFormError("Your browser blocked the WhatsApp window. Use the button below to open your order message.");
    }
  }

  if (!hydrated) {
    return (
      <div className="border border-line bg-mist/40 p-10 text-center text-sm text-slate">
        Preparing your checkout…
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="border border-line bg-mist/40 p-10 text-center">
        <p className="text-lg font-light text-ink">Your bag is empty.</p>
        <p className="mt-3 text-sm font-light text-slate">
          Add a piece to your bag before checking out.
        </p>
        <Button asChild variant="brand" size="brand" className="mt-7">
          <Link href="/men">Explore the collection</Link>
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-7">
        <section aria-labelledby="customer-heading">
          <p className="text-[0.6rem] tracking-[0.22em] uppercase text-slate">01 — Contact</p>
          <h2 id="customer-heading" className="mt-3 font-display text-2xl font-light text-ink">
            Customer details
          </h2>
          <div className="mt-6 grid gap-x-5 gap-y-5 sm:grid-cols-2">
            <Field
              id="fullName"
              label="Full name"
              value={customer.fullName}
              onChange={setField("fullName")}
              error={errors.fullName}
              required
              autoComplete="name"
              className="sm:col-span-2"
            />
            <Field
              id="phone"
              label="Mobile number"
              value={customer.phone}
              onChange={setField("phone")}
              error={errors.phone}
              required
              type="tel"
              placeholder="9876543210"
              autoComplete="tel"
            />
            <Field
              id="email"
              label="Email address (optional)"
              value={customer.email}
              onChange={setField("email")}
              error={errors.email}
              type="email"
              autoComplete="email"
            />
          </div>
        </section>

        <section aria-labelledby="address-heading" className="mt-12 border-t border-line pt-10">
          <p className="text-[0.6rem] tracking-[0.22em] uppercase text-slate">02 — Delivery</p>
          <h2 id="address-heading" className="mt-3 font-display text-2xl font-light text-ink">
            Delivery address
          </h2>
          <div className="mt-6 grid gap-x-5 gap-y-5 sm:grid-cols-2">
            <Field
              id="line1"
              label="House name / building"
              value={customer.line1}
              onChange={setField("line1")}
              error={errors.line1}
              required
              autoComplete="address-line1"
              className="sm:col-span-2"
            />
            <Field
              id="line2"
              label="Street / locality"
              value={customer.line2}
              onChange={setField("line2")}
              error={errors.line2}
              required
              autoComplete="address-line2"
              className="sm:col-span-2"
            />
            <Field
              id="city"
              label="City"
              value={customer.city}
              onChange={setField("city")}
              error={errors.city}
              required
              autoComplete="address-level2"
            />
            <Field
              id="state"
              label="State"
              value={customer.state}
              onChange={setField("state")}
              error={errors.state}
              required
              autoComplete="address-level1"
            />
            <Field
              id="pincode"
              label="PIN code"
              value={customer.pincode}
              onChange={setField("pincode")}
              error={errors.pincode}
              required
              inputMode="numeric"
              maxLength={6}
              placeholder="110001"
              autoComplete="postal-code"
              className="sm:col-span-2"
            />
            <div className="sm:col-span-2">
              <Label htmlFor="deliveryInstructions" className="text-[0.62rem] tracking-[0.18em] uppercase text-ink">
                Delivery instructions (optional)
              </Label>
              <Textarea
                id="deliveryInstructions"
                value={customer.deliveryInstructions}
                onChange={(e) => setField("deliveryInstructions")(e.target.value)}
                maxLength={300}
                placeholder="Landmark, preferred delivery time, or anything our team should know."
                className="mt-2 min-h-24 rounded-none border-line bg-paper px-3 py-3 text-sm font-light"
              />
            </div>
          </div>
        </section>
      </div>

      <aside className="lg:col-span-5">
        <div className="border border-line bg-mist/40 p-6 sm:p-8 lg:sticky lg:top-28">
          <p className="text-[0.6rem] tracking-[0.22em] uppercase text-slate">Order summary</p>
          <ul className="mt-6 space-y-5 border-b border-line/70 pb-6">
            {items.map((item) => (
              <li key={item.lineId} className="flex gap-4">
                <div className="relative size-16 shrink-0 overflow-hidden bg-paper">
                  {item.image && (
                    <Image src={item.image} alt={item.name} fill sizes="64px" className="object-cover" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-light text-ink">{item.name}</p>
                  <p className="mt-1 text-xs text-slate">
                    {item.size} · {item.color} · Qty {item.quantity}
                  </p>
                  {item.isDemo && <p className="mt-1 text-[0.6rem] uppercase tracking-widest text-slate">Demo sample</p>}
                </div>
                <p className="text-sm font-light text-ink">
                  {formatRupees(item.price * item.quantity)}
                </p>
              </li>
            ))}
          </ul>

          <dl className="mt-6 space-y-3 text-sm font-light">
            <div className="flex justify-between text-graphite">
              <dt>Subtotal</dt>
              <dd>{formatRupees(subtotal)}</dd>
            </div>
            <div className="flex justify-between text-graphite">
              <dt>Shipping</dt>
              <dd>{shipping === 0 ? "Complimentary" : formatRupees(shipping)}</dd>
            </div>
            <div className="flex justify-between border-t border-line/70 pt-4 text-base text-ink">
              <dt>Total</dt>
              <dd>{formatRupees(total)}</dd>
            </div>
          </dl>

          {formError && (
            <p className="mt-5 border border-red-200 bg-red-50 px-3 py-2 text-xs leading-relaxed text-red-800" role="alert">
              {formError}
            </p>
          )}

          <Button
            type="submit"
            variant="brand"
            size="brand"
            className="mt-8 w-full gap-2"
          >
            <WhatsAppIcon className="size-4" />
            Order via WhatsApp
          </Button>
          {whatsappUrl && !whatsappOpened && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex min-h-11 items-center justify-center gap-2 border border-ink px-4 text-xs tracking-[0.12em] text-ink uppercase transition hover:bg-mist"
            >
              <WhatsAppIcon className="size-4" />
              Open WhatsApp order
            </a>
          )}
          {whatsappOpened && (
            <p className="mt-4 border border-line bg-paper px-4 py-3 text-center text-xs leading-relaxed text-ink" role="status">
              WhatsApp opened. Your cart remains available; this site cannot detect when you press Send.
            </p>
          )}
          <p className="mt-4 text-center text-xs leading-relaxed font-light text-slate">
            WhatsApp will open with your order details. Review the message and press <strong className="font-normal text-ink">SEND</strong>. Your order is not confirmed until you send it and receive confirmation from DH.
          </p>
        </div>
      </aside>
    </form>
  );
}
