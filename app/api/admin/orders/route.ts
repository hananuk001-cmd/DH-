import { NextResponse } from "next/server";

import { requireAdminApi } from "@/lib/admin/guard";
import { connectToDatabase } from "@/lib/db/connect";
import { OrderModel } from "@/lib/models/order";

export async function GET(request: Request) {
  const guard = await requireAdminApi();
  if (!guard.session) return guard.error;

  if (!process.env.MONGODB_URI) {
    return NextResponse.json(
      { error: "MONGODB_URI is not configured." },
      { status: 503 },
    );
  }

  await connectToDatabase();

  const { searchParams } = new URL(request.url);
  const query = (searchParams.get("q") ?? "").trim();
  const filter = query
    ? {
        $or: [
          { orderNumber: { $regex: query, $options: "i" } },
          { customerName: { $regex: query, $options: "i" } },
          { customerPhone: { $regex: query, $options: "i" } },
        ],
      }
    : {};

  const orders = await OrderModel.find(filter).sort({ createdAt: -1 }).limit(200).lean();
  return NextResponse.json({ orders });
}
