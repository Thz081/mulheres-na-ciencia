import { useSyncExternalStore } from "react";

const preference = window.matchMedia("(prefers-reduced-motion: reduce)");

function subscribe(update: () => void) {
  preference.addEventListener("change", update);
  return () => preference.removeEventListener("change", update);
}

export function useReducedMotion() {
  return useSyncExternalStore(subscribe, () => preference.matches);
}
