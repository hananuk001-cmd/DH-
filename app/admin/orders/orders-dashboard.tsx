"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatRupees, type PublicOrder } from "@/lib/orders/public";
import { ORDER_STATUSES, orderStatusLabel, type OrderStatus } from "@/lib/orders/status";
import { cn } from "@/lib/utils";

type StatusHistoryEntry = {
  status: OrderStatus;
  paymentStatus?: string;
  note?: string;
  changedAt: string;
  changedBy?: string;
};

type AdminOrder = PublicOrder & {
  _id: string;
  updatedAt: string;
  paymentStatus: string;
  whatsappNotified: boolean;
  notes?: string;
  statusHistory?: StatusHistoryEntry[];
};

const statusStyles: Record<OrderStatus, string> = {
  PENDING_CONFIRMATION: "border-amber-300 bg-amber-50 text-amber-900",
  CONFIRMED: "border-emerald-300 bg-emerald-50 text-emerald-900",
  PROCESSING: "border-blue-300 bg-blue-50 text-blue-900",
  SHIPPED: "border-indigo-300 bg-indigo-50 text-indigo-900",
  DELIVERED: "border-emerald-400 bg-emerald-100 text-emerald-950",
  CANCELLED: "border-red-300 bg-red-50 text-red-900",
};

export function OrdersDashboard() {
  const [query, setQuery] = useState("");
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [updating, setUpdating] = useState<string | null>(null);

  const load = useCallback(async (q: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/orders?q=${encodeURIComponent(q)}`, {
        cache: "no-store",
      });
      const data = (await res.json()) as { orders?: AdminOrder[]; error?: string };
      if (!res.ok) {
        setError(data.error ?? "Could not load orders.");
        return;
      }
      setOrders(data.orders ?? []);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const id = setTimeout(() => load(query), 250);
    return () => clearTimeout(id);
  }, [query, load]);

  async function updateStatus(orderNumber: string, status: OrderStatus) {
    if (updating) return;
    setUpdating(orderNumber);
    try {
      const res = await fetch(`/api/admin/orders/${encodeURIComponent(orderNumber)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        toast.error(data.error ?? "Status update failed.");
        return;
      }
      toast.success(`Order marked ${orderStatusLabel(status).toLowerCase()}.`);
      await load(query);
    } catch {
      toast.error("Network error. Status was not updated.");
    } finally {
      setUpdating(null);
    }
  }

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[0.6rem] tracking-[0.22em] uppercase text-slate">
            Order management
          </p>
          <h1 className="mt-4 font-display text-[clamp(2rem,4vw,3.2rem)] leading-none font-light tracking-[-0.02em] text-ink">
            All orders.
          </h1>
        </div>
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by order ID, name or phone"
          aria-label="Search orders"
          className="h-11 w-full rounded-none border-line bg-transparent px-3 text-sm sm:w-80"
        />
      </div>

      {error && (
        <p className="mt-8 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
          {error}
        </p>
      )}

      {loading ? (
        <p className="mt-12 text-sm text-slate">Loading orders…</p>
      ) : orders.length === 0 ? (
        <div className="mt-12 border border-line bg-mist/40 p-10 text-center">
          <p className="text-lg font-light text-ink">No orders found.</p>
          <p className="mt-2 text-sm font-light text-slate">
            {query ? "Try a different search term." : "New orders will appear here once customers place them."}
          </p>
        </div>
      ) : (
        <ul className="mt-10 border-t border-line">
          {orders.map((order) => (
            <li key={order._id} className="border-b border-line">
              <button
                type="button"
                onClick={() => setExpanded(expanded === order._id ? null : order._id)}
                className="grid w-full gap-3 py-5 text-left sm:grid-cols-[1.3fr_1fr_1fr_auto] sm:items-center sm:gap-6"
                aria-expanded={expanded === order._id}
              >
                <div>
                  <p className="text-sm font-light text-ink">{order.orderNumber}</p>
                  <p className="mt-1 text-xs text-slate">
                    {new Date(order.createdAt).toLocaleString("en-IN")}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-light text-ink">{order.customer.fullName}</p>
                  <p className="mt-1 text-xs text-slate">{order.customer.phone}</p>
                </div>
                <div>
                  <p className="text-sm font-light text-ink">{formatRupees(order.total)}</p>
                  <p className="mt-1 text-xs text-slate">{order.items.length} item(s)</p>
                </div>
                <span
                  className={cn(
                    "inline-flex border px-3 py-1.5 text-[0.6rem] tracking-[0.14em] uppercase",
                    statusStyles[order.status as OrderStatus] ?? "border-line text-slate",
                  )}
                >
                  {orderStatusLabel(order.status as OrderStatus) ?? order.status}
                </span>
              </button>

              {expanded === order._id && (
                <div className="pb-8">
                  <div className="grid gap-8 lg:grid-cols-2">
                    <div>
                      <p className="text-[0.6rem] tracking-[0.2em] uppercase text-slate">Customer & delivery</p>
                      <div className="mt-4 border border-line p-5 text-sm leading-[1.8] font-light text-graphite">
                        <p className="text-ink">{order.customer.fullName}</p>
                        <p>{order.customer.phone}</p>
                        {order.customer.email && <p>{order.customer.email}</p>}
                        <p className="mt-3">
                          {order.customer.line1}, {order.customer.line2}
                          <br />
                          {order.customer.city}, {order.customer.state} — {order.customer.pincode}
                        </p>
                        {order.customer.deliveryInstructions && (
                          <p className="mt-3 border-t border-line pt-3 text-xs">
                            Instructions: {order.customer.deliveryInstructions}
                          </p>
                        )}
                      </div>
                      <p className="mt-6 text-[0.6rem] tracking-[0.2em] uppercase text-slate">
                        Order history
                      </p>
                      {order.statusHistory && order.statusHistory.length > 0 ? (
                        <ol className="mt-3 space-y-3 border-l border-line pl-4">
                          {order.statusHistory.map((entry, index) => (
                            <li key={`${entry.changedAt}-${index}`} className="relative text-xs font-light text-slate">
                              <span className="absolute -left-[21px] top-1.5 size-2 rounded-full border border-ink bg-paper" />
                              <p className="text-ink">
                                {orderStatusLabel(entry.status)}
                                {entry.paymentStatus && ` · Payment ${entry.paymentStatus}`}
                              </p>
                              <p>{new Date(entry.changedAt).toLocaleString("en-IN")}</p>
                              {entry.note && <p className="mt-0.5">{entry.note}</p>}
                              {entry.changedBy && <p className="mt-0.5">By {entry.changedBy}</p>}
                            </li>
                          ))}
                        </ol>
                      ) : (
                        <p className="mt-2 text-xs font-light text-slate">
                          Placed {new Date(order.createdAt).toLocaleString("en-IN")}
                          <br />
                          Last updated {new Date(order.updatedAt).toLocaleString("en-IN")}
                        </p>
                      )}
                      <p className="mt-3 text-xs font-light text-slate">
                        Current payment: {order.paymentStatus}
                        <br />
                        WhatsApp link generated: {order.whatsappNotified ? "Yes" : "Not recorded"}
                      </p>
                    </div>

                    <div>
                      <p className="text-[0.6rem] tracking-[0.2em] uppercase text-slate">Ordered products</p>
                      <ul className="mt-4 border-t border-line">
                        {order.items.map((item, index) => (
                          <li key={`${item.sku}-${index}`} className="flex gap-4 border-b border-line py-4">
                            <div className="relative size-14 shrink-0 overflow-hidden bg-mist">
                              {item.image && (
                                <Image src={item.image} alt={item.name} fill sizes="56px" className="object-cover" />
                              )}
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm font-light text-ink">{item.name}</p>
                              <p className="mt-1 text-xs text-slate">
                                {item.sku} · {item.size} · {item.color} · Qty {item.quantity}
                              </p>
                              {item.isDemo && (
                                <p className="mt-1 text-[0.6rem] uppercase tracking-widest text-slate">Demo sample</p>
                              )}
                            </div>
                            <p className="text-sm font-light">{formatRupees(item.lineTotal)}</p>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-4 space-y-1 text-sm font-light">
                        <p className="flex justify-between"><span>Subtotal</span><span>{formatRupees(order.subtotal)}</span></p>
                        <p className="flex justify-between"><span>Shipping</span><span>{formatRupees(order.shipping)}</span></p>
                        <p className="flex justify-between border-t border-line pt-2 text-base text-ink"><span>Total</span><span>{formatRupees(order.total)}</span></p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3 border-t border-line pt-6">
                    {order.status === "PENDING_CONFIRMATION" && (
                      <Button
                        variant="brand"
                        size="sm"
                        disabled={updating === order.orderNumber}
                        onClick={() => updateStatus(order.orderNumber, "CONFIRMED")}
                      >
                        Confirm order
                      </Button>
                    )}
                    {order.status !== "CANCELLED" && order.status !== "DELIVERED" && (
                      <Button
                        variant="brand-outline"
                        size="sm"
                        disabled={updating === order.orderNumber}
                        onClick={() => updateStatus(order.orderNumber, "CANCELLED")}
                      >
                        Reject / cancel
                      </Button>
                    )}
                    <select
                      aria-label={`Update status for ${order.orderNumber}`}
                      value={order.status}
                      disabled={updating === order.orderNumber}
                      onChange={(e) => updateStatus(order.orderNumber, e.target.value as OrderStatus)}
                      className="h-9 border border-line bg-transparent px-3 text-xs font-light text-ink"
                    >
                      {ORDER_STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {orderStatusLabel(status)}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
