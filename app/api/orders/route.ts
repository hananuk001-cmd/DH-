import { NextResponse } from "next/server";

// New customer orders are handled directly by WhatsApp Click-to-Chat.
// Keep this endpoint explicit so legacy clients cannot create DB-backed orders.
export async function POST() {
  return NextResponse.json(
    { error: "Orders are placed directly through WhatsApp checkout." },
    { status: 410 },
  );
}
