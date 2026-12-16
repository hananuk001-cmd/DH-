import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { Eyebrow } from "@/components/brand/eyebrow";
import { Wordmark } from "@/components/brand/wordmark";
import { Container } from "@/components/shared/container";
import { requireAdmin } from "@/lib/admin/guard";
import { AdminLoginForm } from "@/app/admin/login/login-form";

export const metadata: Metadata = {
  title: "Admin sign in",
  robots: { index: false, follow: false },
};

// This page reads the admin session cookie on every request.
export const instant = false;

export default async function AdminLoginPage() {
  const session = await requireAdmin();
  if (session) redirect("/admin/orders");

  return (
    <main className="flex min-h-svh flex-col bg-paper">
      <header className="border-b border-line">
        <Container className="flex h-16 items-center justify-between">
          <Wordmark />
          <p className="text-[0.6rem] tracking-[0.2em] uppercase text-slate">
            Administration
          </p>
        </Container>
      </header>
      <Container className="flex flex-1 items-center justify-center py-20">
        <div className="w-full max-w-md">
          <Eyebrow>Restricted access</Eyebrow>
          <h1 className="mt-5 font-display text-4xl font-light tracking-[-0.02em] text-ink">
            Admin sign in.
          </h1>
          <p className="mt-4 text-sm leading-[1.8] font-light text-slate">
            Use the administrator credentials configured in the deployment environment.
          </p>
          <div className="mt-9">
            <AdminLoginForm />
          </div>
        </div>
      </Container>
    </main>
  );
}
