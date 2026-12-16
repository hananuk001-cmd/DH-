import "server-only";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { getAdminCookieName, verifyAdminSession } from "@/lib/admin/auth";

export async function requireAdmin() {
  const store = await cookies();
  const token = store.get(getAdminCookieName())?.value;
  const session = await verifyAdminSession(token);
  return session;
}

export async function requireAdminApi() {
  const session = await requireAdmin();
  if (!session) {
    return { session: null, error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }) } as const;
  }
  return { session, error: null } as const;
}
