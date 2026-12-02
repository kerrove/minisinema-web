"use client";

import { useSyncExternalStore } from "react";

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mediaQuery = window.matchMedia(reducedMotionQuery);
  mediaQuery.addEventListener("change", onChange);

  return () => mediaQuery.removeEventListener("change", onChange);
}

function getSnapshot() {
  return !window.matchMedia(reducedMotionQuery).matches;
}

export function useMotionAllowed() {
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}

export const revealEase = [0.16, 1, 0.3, 1] as const;
