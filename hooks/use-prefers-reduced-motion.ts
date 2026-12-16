"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

/**
 * Reads the user's motion preference through useSyncExternalStore.
 *
 * getServerSnapshot returns false during SSR *and* during hydration, so the
 * first client render matches the server HTML. React then re-renders with the
 * real preference, which avoids the hydration mismatch caused by branching on
 * `useReducedMotion()` in render.
 */
function subscribe(onStoreChange: () => void) {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

export function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
