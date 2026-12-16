import { NextResponse } from "next/server";

import { requireAdminApi } from "@/lib/admin/guard";
import { connectToDatabase } from "@/lib/db/connect";
import { OrderModel } from "@/lib/models/order";
import {
  ORDER_STATUSES,
  orderStatusLabel,
  type OrderStatus,
} from "@/lib/orders/status";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ orderNumber: string }> },
) {
  const guard = await requireAdminApi();
  if (!guard.session) return guard.error;

  if (!process.env.MONGODB_URI) {
    return NextResponse.json(
      { error: "MONGODB_URI is not configured." },
      { status: 503 },
    );
  }

  const { orderNumber } = await params;

  let body: { status?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (body.status && !ORDER_STATUSES.includes(body.status as OrderStatus)) {
    return NextResponse.json({ error: "Invalid order status." }, { status: 400 });
  }

  await connectToDatabase();

  if (!body.status) {
    return NextResponse.json({ error: "An order status is required." }, { status: 400 });
  }

  const current = await OrderModel.findOne({ orderNumber }).lean();
  if (!current) {
    return NextResponse.json({ error: "Order not found." }, { status: 404 });
  }

  const changes: string[] = [];
  if (body.status && body.status !== current.status) {
    changes.push(
      `Status: ${orderStatusLabel(current.status as OrderStatus)} → ${orderStatusLabel(body.status as OrderStatus)}`,
    );
  }
  const nextStatus = body.status as OrderStatus;

  const order = await OrderModel.findOneAndUpdate(
    { orderNumber },
    {
      $set: { status: nextStatus },
      $push: {
        statusHistory: {
          status: nextStatus,
          paymentStatus: current.paymentStatus,
          note: changes.join("; ") || "Details reviewed; no change made.",
          changedAt: new Date(),
          changedBy: guard.session.email,
        },
      },
    },
    { new: true },
  ).lean();

  return NextResponse.json({ ok: true, order });
}
