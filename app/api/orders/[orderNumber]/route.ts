import { NextResponse } from "next/server";

import { connectToDatabase } from "@/lib/db/connect";
import { OrderModel } from "@/lib/models/order";
import { buildWhatsAppMessageFromDoc, buildWhatsAppUrl } from "@/lib/orders/create-order";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ orderNumber: string }> },
) {
  if (!process.env.MONGODB_URI) {
    return NextResponse.json(
      { error: "MONGODB_URI is not configured." },
      { status: 503 },
    );
  }

  const { orderNumber } = await params;
  if (!orderNumber || !/^DH-[A-Z0-9-]+$/i.test(orderNumber)) {
    return NextResponse.json({ error: "Invalid order ID." }, { status: 400 });
  }

  await connectToDatabase();

  const order = await OrderModel.findOne({ orderNumber }).lean();
  if (!order) {
    return NextResponse.json({ error: "Order not found." }, { status: 404 });
  }

  const message = buildWhatsAppMessageFromDoc(order);
  return NextResponse.json({
    order,
    whatsappUrl: buildWhatsAppUrl(message),
    whatsappMessage: message,
  });
}
