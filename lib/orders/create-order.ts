import "server-only";
import { z } from "zod";

import { siteConfig } from "@/config/site";
import { connectToDatabase } from "@/lib/db/connect";
import { computeShipping, type Size } from "@/lib/catalog/types";
import { OrderModel } from "@/lib/models/order";
import { ProductModel } from "@/lib/models/product";
import { makeOrderNumber, roundInr } from "@/lib/orders/format";

const cartItemSchema = z.object({
  productId: z.string().min(1),
  slug: z.string().min(1),
  size: z.enum(["S", "M", "L", "XL", "XXL"]),
  color: z.string().min(1),
  quantity: z.number().int().min(1).max(10),
});

const addressSchema = z.object({
  fullName: z.string().trim().min(2).max(80),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number."),
  email: z.string().trim().email().optional().or(z.literal("")),
  line1: z.string().trim().min(3).max(120),
  line2: z.string().trim().min(3).max(160),
  city: z.string().trim().min(2).max(80),
  state: z.string().trim().min(2).max(80),
  pincode: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "Enter a valid 6-digit PIN code."),
  deliveryInstructions: z.string().trim().max(300).optional().or(z.literal("")),
});

export const createOrderSchema = z.object({
  customer: addressSchema,
  items: z.array(cartItemSchema).min(1).max(50),
  idempotencyKey: z.string().trim().min(8).max(120),
});

export type CreateOrderInput = z.infer<typeof createOrderSchema>;

export type OrderSuccess = {
  orderNumber: string;
  total: number;
  status: string;
  whatsappUrl: string;
  whatsappMessage: string;
};

export type CreateOrderResult =
  | { ok: true; order: OrderSuccess }
  | {
      ok: false;
      status: number;
      error: string;
      fieldErrors?: Record<string, string[]>;
    };

function hasDb() {
  return Boolean(process.env.MONGODB_URI);
}

type ProductLike = {
  _id?: unknown;
  slug: string;
  sku: string;
  name: string;
  price: number;
  images?: { src: string; alt?: string }[];
  sizes: string[];
  colors: { name: string; hex: string }[];
  stock: number;
  active?: boolean;
  isDemo?: boolean;
};

type ResolvedItem = {
  productId: string;
  slug: string;
  sku: string;
  name: string;
  size: Size;
  color: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
  image: string;
  isDemo: boolean;
  stock: number;
};

function successFromDoc(order: OrderForMessage & { status: string }): OrderSuccess {
  const message = buildWhatsAppMessageFromDoc(order);
  return {
    orderNumber: order.orderNumber,
    total: order.total,
    status: order.status,
    whatsappUrl: buildWhatsAppUrl(message),
    whatsappMessage: message,
  };
}

type ReusableOrder = OrderForMessage & { status: string; _id: unknown };

async function findReusableOrder(idempotencyKey: string): Promise<ReusableOrder | null> {
  const existing = await OrderModel.findOne({ idempotencyKey }).lean();
  if (!existing) return null;
  if (existing.status === "CANCELLED") {
    // A cancelled order must not block a genuine retry with the same key.
    await OrderModel.updateOne({ _id: existing._id }, { $unset: { idempotencyKey: "" } });
    return null;
  }
  return existing as unknown as ReusableOrder;
}

export async function createOrder(
  input: CreateOrderInput,
): Promise<CreateOrderResult> {
  const parsed = createOrderSchema.safeParse(input);
  if (!parsed.success) {
    const flat = parsed.error.flatten();
    return {
      ok: false,
      status: 400,
      error: "Please correct the highlighted fields.",
      fieldErrors: flat.fieldErrors as Record<string, string[]>,
    };
  }

  const { customer, items, idempotencyKey } = parsed.data;

  if (!hasDb()) {
    return {
      ok: false,
      status: 503,
      error: "Please use WhatsApp checkout to place your order.",
    };
  }

  await connectToDatabase();

  const existing = await findReusableOrder(idempotencyKey);
  if (existing) return { ok: true, order: successFromDoc(existing) };

  const productIds = items
    .map((i) => i.productId)
    .filter((id) => /^[a-fA-F0-9]{24}$/.test(id));
  const dbProducts = await ProductModel.find({
    $or: [
      { _id: { $in: productIds } },
      { slug: { $in: items.map((i) => i.slug) } },
    ],
    active: true,
  }).lean();

  const byId = new Map<string, ProductLike>();
  const bySlug = new Map<string, ProductLike>();
  for (const product of dbProducts) {
    const p = product as unknown as ProductLike;
    byId.set(String(p._id), p);
    bySlug.set(p.slug, p);
  }
  const resolved: ResolvedItem[] = [];

  for (const item of items) {
    // Orders are only accepted for products published in MongoDB. Run
    // `npm run seed` to publish the demo catalogue before taking orders.
    const product = byId.get(item.productId) || bySlug.get(item.slug);

    if (!product) {
      return {
        ok: false,
        status: 400,
        error: `A product in your bag is no longer available (${item.slug}). Please review your bag.`,
      };
    }
    if (product.active === false) {
      return {
        ok: false,
        status: 400,
        error: `"${product.name}" is currently unavailable.`,
      };
    }
    if (!Array.isArray(product.sizes) || !product.sizes.includes(item.size)) {
      return {
        ok: false,
        status: 400,
        error: `Selected size is not available for "${product.name}".`,
      };
    }
    const canonicalColor = (product.colors || []).find(
      (c) => c.name.toLowerCase() === item.color.toLowerCase(),
    )?.name;
    if (!canonicalColor) {
      return {
        ok: false,
        status: 400,
        error: `Selected colour is not available for "${product.name}".`,
      };
    }
    const unitPrice = roundInr(Number(product.price));
    if (!Number.isFinite(unitPrice) || unitPrice < 0) {
      return {
        ok: false,
        status: 400,
        error: `Invalid price for "${product.name}".`,
      };
    }

    resolved.push({
      productId: String(product._id ?? product.slug),
      slug: product.slug,
      sku: product.sku,
      name: product.name,
      size: item.size,
      color: canonicalColor,
      quantity: item.quantity,
      unitPrice,
      lineTotal: roundInr(unitPrice * item.quantity),
      image: product.images?.[0]?.src ?? "",
      isDemo: Boolean(product.isDemo),
      stock: product.stock,
    });
  }

  // Prices, variants and stock are recalculated here. Browser-submitted
  // price/total fields are never accepted by this function.
  const subtotal = roundInr(resolved.reduce((sum, i) => sum + i.lineTotal, 0));
  const shipping = computeShipping(subtotal);
  const total = roundInr(subtotal + shipping);

  // Reserve inventory before creating the order. Aggregate variant lines by
  // product so separate sizes/colours cannot collectively exceed stock.
  const requestedByProduct = new Map<string, { quantity: number; name: string }>();
  for (const item of resolved) {
    const current = requestedByProduct.get(item.productId);
    requestedByProduct.set(item.productId, {
      quantity: (current?.quantity ?? 0) + item.quantity,
      name: item.name,
    });
  }
  const reservations: { productId: string; quantity: number }[] = [];
  for (const [productId, request] of requestedByProduct) {
    const updated = await ProductModel.findOneAndUpdate(
      { _id: productId, active: true, stock: { $gte: request.quantity } },
      { $inc: { stock: -request.quantity } },
      { new: true },
    );
    if (!updated) {
      await Promise.all(
        reservations.map(({ productId: id, quantity }) =>
          ProductModel.updateOne({ _id: id }, { $inc: { stock: quantity } }),
        ),
      );
      return {
        ok: false,
        status: 409,
          error: `Stock changed for "${request.name}". Please review your bag and try again.`,
      };
    }
    reservations.push({ productId, quantity: request.quantity });
  }

  let doc;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      doc = await OrderModel.create({
        orderNumber: makeOrderNumber(),
        customer: {
          fullName: customer.fullName,
          phone: customer.phone,
          email: customer.email || undefined,
          line1: customer.line1,
          line2: customer.line2,
          city: customer.city,
          state: customer.state,
          pincode: customer.pincode,
          deliveryInstructions: customer.deliveryInstructions || "",
        },
        items: resolved,
        subtotal,
        shipping,
        total,
        currency: "INR",
        status: "PENDING_CONFIRMATION",
        paymentStatus: "UNPAID",
        statusHistory: [
          {
            status: "PENDING_CONFIRMATION",
            paymentStatus: "UNPAID",
            note: "Order received; awaiting house confirmation.",
            changedAt: new Date(),
            changedBy: "system",
          },
        ],
        whatsappNotified: false,
        idempotencyKey,
        customerPhone: customer.phone,
        customerName: customer.fullName,
      });
      break;
    } catch (error) {
      const raced = await findReusableOrder(idempotencyKey);
      if (raced) {
        await Promise.all(
          reservations.map(({ productId, quantity }) =>
            ProductModel.updateOne({ _id: productId }, { $inc: { stock: quantity } }),
          ),
        );
        return { ok: true, order: successFromDoc(raced) };
      }
      if (attempt === 2) {
        await Promise.all(
          reservations.map(({ productId, quantity }) =>
            ProductModel.updateOne({ _id: productId }, { $inc: { stock: quantity } }),
          ),
        );
        console.error("Could not persist reserved order:", error);
        return { ok: false, status: 500, error: "Could not create your order. Please try again." };
      }
    }
  }

  if (!doc) {
    return { ok: false, status: 500, error: "Could not create your order. Please try again." };
  }

  return { ok: true, order: successFromDoc(doc.toObject()) };
}

export function buildWhatsAppUrl(message: string) {
  const number = siteConfig.whatsappBusinessNumber.replace(/[^\d]/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

function rupees(amount: number) {
  return `₹${Math.round(Number(amount) || 0).toLocaleString("en-IN")}`;
}

type OrderForMessage = {
  orderNumber: string;
  customer: {
    fullName: string;
    phone: string;
    email?: string | null;
    line1: string;
    line2: string;
    city: string;
    state: string;
    pincode: string;
    deliveryInstructions?: string;
  };
  items: {
    name: string;
    sku: string;
    size: string;
    color: string;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
    isDemo?: boolean;
  }[];
  subtotal: number;
  shipping: number;
  total: number;
  paymentStatus?: string;
};

export function buildWhatsAppMessageFromDoc(order: OrderForMessage): string {
  const lines: string[] = [
    "DH – DESIRE HARMONY",
    "NEW CUSTOMER ORDER",
    "",
    `Order ID: ${order.orderNumber}`,
    "",
    "CUSTOMER DETAILS:",
    `Customer Name: ${order.customer.fullName}`,
    `Customer Mobile: ${order.customer.phone}`,
  ];

  if (order.customer.email) lines.push(`Email: ${order.customer.email}`);
  lines.push("", "DELIVERY ADDRESS:");
  lines.push(order.customer.line1);
  lines.push(order.customer.line2);
  lines.push(
    `${order.customer.city}, ${order.customer.state} - ${order.customer.pincode}`,
  );
  if (order.customer.deliveryInstructions) {
    lines.push(`Instructions: ${order.customer.deliveryInstructions}`);
  }

  lines.push("", "ORDERED PRODUCTS:");
  order.items.forEach((item, index) => {
    lines.push(`${index + 1}. ${item.name}`);
    lines.push(`SKU: ${item.sku}`);
    lines.push(`Size: ${item.size}`);
    lines.push(`Colour: ${item.color}`);
    lines.push(`Quantity: ${item.quantity}`);
    lines.push(`Unit Price: ${rupees(item.unitPrice)}`);
    lines.push(`Line Total: ${rupees(item.lineTotal)}`);
    if (item.isDemo) lines.push("(Demo / sample item)");
    lines.push("");
  });

  lines.push(`Subtotal: ${rupees(order.subtotal)}`);
  lines.push(`Shipping: ${rupees(order.shipping)}`);
  lines.push(`Grand Total: ${rupees(order.total)}`);
  lines.push("");
  lines.push(
    `Payment: ${order.paymentStatus === "PAID" ? "Paid" : "Unpaid (to be confirmed)"}`,
  );
  lines.push("Order Status: Pending Confirmation");
  lines.push("");
  lines.push("Please review and confirm this order.");
  return lines.join("\n");
}
