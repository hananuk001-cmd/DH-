import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { Wordmark } from "@/components/brand/wordmark";
import { Container } from "@/components/shared/container";
import { requireAdmin } from "@/lib/admin/guard";
import { OrdersDashboard } from "@/app/admin/orders/orders-dashboard";

export const metadata: Metadata = {
  title: "Orders",
  robots: { index: false, follow: false },
};

// This page reads the admin session cookie on every request.
export const instant = false;

export default async function AdminOrdersPage() {
  const session = await requireAdmin();
  if (!session) redirect("/admin/login");

  return (
    <main className="min-h-svh bg-paper pb-24">
      <header className="border-b border-line">
        <Container className="flex h-16 items-center justify-between">
          <Wordmark />
          <div className="flex items-center gap-5">
            <p className="hidden text-[0.6rem] tracking-[0.18em] uppercase text-slate sm:block">
              {session.email}
            </p>
            <form action="/api/admin/logout" method="post">
              <button
                type="submit"
                className="text-[0.6rem] tracking-[0.18em] uppercase text-ink link-underline"
              >
                Sign out
              </button>
            </form>
          </div>
        </Container>
      </header>
      <Container className="pt-12 lg:pt-16">
        <OrdersDashboard />
      </Container>
    </main>
  );
}
