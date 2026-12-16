import { NextResponse } from "next/server";

import {
  createAdminSession,
  getAdminCookieName,
  isAdminConfigured,
  verifyAdminCredentials,
  adminSessionCookieOptions,
} from "@/lib/admin/auth";

export async function POST(request: Request) {
  try {
    if (!isAdminConfigured()) {
      return NextResponse.json(
        { error: "Admin access is not configured on this deployment." },
        { status: 503 },
      );
    }

    const body = (await request.json()) as {
      email?: string;
      password?: string;
    };
    const email = body.email ?? "";
    const password = body.password ?? "";

    const ok = await verifyAdminCredentials(email, password);
    if (!ok) {
      return NextResponse.json(
        { error: "Invalid admin credentials." },
        { status: 401 },
      );
    }

    const token = await createAdminSession(email);
    const response = NextResponse.json({ ok: true });
    response.cookies.set(getAdminCookieName(), token, adminSessionCookieOptions());
    return response;
  } catch {
    return NextResponse.json({ error: "Login failed." }, { status: 500 });
  }
}
