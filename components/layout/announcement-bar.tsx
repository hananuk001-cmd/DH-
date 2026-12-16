"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { useSyncExternalStore } from "react";

import { Container } from "@/components/shared/container";

const STORAGE_KEY = "dh:announcement:chapter-one";
const listeners = new Set<() => void>();

function subscribe(onStoreChange: () => void) {
  listeners.add(onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    listeners.delete(onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function getSnapshot() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "dismissed";
  } catch {
    return false;
  }
}

function getServerSnapshot() {
  return false;
}

function dismissAnnouncement() {
  try {
    window.localStorage.setItem(STORAGE_KEY, "dismissed");
  } catch {
    // Storage can be unavailable in private browsing; dismissal still applies.
  }
  listeners.forEach((listener) => listener());
}

export function AnnouncementBar() {
  const dismissed = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  if (dismissed) return null;

  return (
    <div className="relative bg-ink text-chalk">
      <Container className="flex h-10 items-center justify-center">
        <p className="pr-8 text-center text-[0.55rem] tracking-[0.18em] uppercase text-chalk/80 sm:text-[0.62rem] sm:tracking-[0.2em]">
          <span className="sm:hidden">Chapter One · 2026</span>
          <span className="hidden sm:inline">Chapter One, arriving 2026</span>
          <span aria-hidden="true" className="mx-2 text-chalk/30">
            —
          </span>
          <Link
            href="/contact"
            className="text-chalk underline decoration-chalk/40 underline-offset-4 transition-colors hover:decoration-chalk"
          >
            <span className="sm:hidden">Private previews</span>
            <span className="hidden sm:inline">
              Private previews by appointment
            </span>
          </Link>
        </p>
        <button
          type="button"
          onClick={dismissAnnouncement}
          aria-label="Dismiss announcement"
          className="absolute right-4 flex size-7 items-center justify-center text-chalk/60 transition-colors hover:text-chalk"
        >
          <X aria-hidden="true" className="size-3.5" strokeWidth={1.25} />
        </button>
      </Container>
    </div>
  );
}
