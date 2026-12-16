import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";
import { ORDER_STATUSES, PAYMENT_STATUSES } from "@/lib/orders/status";
import { SIZES } from "@/lib/catalog/types";

const addressSchema = new Schema(
  {
    fullName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, trim: true, lowercase: true },
    line1: { type: String, required: true, trim: true }, // house/building
    line2: { type: String, required: true, trim: true }, // street/locality
    city: { type: String, required: true, trim: true },
    state: { type: String, required: true, trim: true },
    pincode: { type: String, required: true, trim: true },
    deliveryInstructions: { type: String, trim: true, default: "" },
  },
  { _id: false },
);

const orderItemSchema = new Schema(
  {
    productId: { type: String, required: true },
    slug: { type: String, required: true },
    sku: { type: String, required: true },
    name: { type: String, required: true },
    size: { type: String, required: true, enum: SIZES },
    color: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 },
    unitPrice: { type: Number, required: true, min: 0 },
    lineTotal: { type: Number, required: true, min: 0 },
    image: { type: String, default: "" },
    isDemo: { type: Boolean, default: false },
  },
  { _id: false },
);

const statusHistorySchema = new Schema(
  {
    status: { type: String, enum: ORDER_STATUSES, required: true },
    paymentStatus: { type: String, enum: PAYMENT_STATUSES },
    note: { type: String, default: "" },
    changedAt: { type: Date, default: Date.now },
    changedBy: { type: String, default: "admin" },
  },
  { _id: false },
);

const orderSchema = new Schema(
  {
    orderNumber: { type: String, required: true, unique: true, index: true },
    customer: { type: addressSchema, required: true },
    items: {
      type: [orderItemSchema],
      required: true,
      validate: {
        validator: (v: unknown[]) => Array.isArray(v) && v.length > 0,
        message: "Order must contain at least one item.",
      },
    },
    subtotal: { type: Number, required: true, min: 0 },
    shipping: { type: Number, required: true, min: 0 },
    total: { type: Number, required: true, min: 0 },
    currency: { type: String, required: true, default: "INR" },
    status: {
      type: String,
      enum: ORDER_STATUSES,
      default: "PENDING_CONFIRMATION",
      index: true,
    },
    paymentStatus: {
      type: String,
      enum: PAYMENT_STATUSES,
      default: "UNPAID",
    },
    statusHistory: { type: [statusHistorySchema], default: [] },
    whatsappNotified: { type: Boolean, default: false },
    notes: { type: String, default: "" },
    idempotencyKey: { type: String, unique: true, sparse: true },
    // denormalized for admin search
    customerPhone: { type: String, index: true },
    customerName: { type: String },
  },
  { timestamps: true },
);

orderSchema.index({ createdAt: -1 });
orderSchema.index({ orderNumber: "text", customerName: "text", customerPhone: "text" });

export type OrderDocument = InferSchemaType<typeof orderSchema>;

export const OrderModel: Model<OrderDocument> =
  (mongoose.models.Order as Model<OrderDocument>) ||
  mongoose.model<OrderDocument>("Order", orderSchema);
