"use client";

import { useSyncExternalStore } from "react";

function subscribeMedia(query: string, callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia(query);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getMediaSnapshot(query: string) {
  if (typeof window === "undefined") return false;
  return window.matchMedia(query).matches;
}

export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    (cb) => subscribeMedia("(prefers-reduced-motion: reduce)", cb),
    () => getMediaSnapshot("(prefers-reduced-motion: reduce)"),
    () => false
  );
}

export function useIsTouchDevice(): boolean {
  return useSyncExternalStore(
    (cb) => subscribeMedia("(hover: none) and (pointer: coarse)", cb),
    () => getMediaSnapshot("(hover: none) and (pointer: coarse)"),
    () => false
  );
}
