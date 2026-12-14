"use client";

import { useSyncExternalStore, type ReactNode } from "react";

const valg = "(prefers-reduced-motion: no-preference)";

function lyt(opdater: () => void) {
  const regel = window.matchMedia(valg);
  regel.addEventListener("change", opdater);
  return () => regel.removeEventListener("change", opdater);
}

export default function Filmvalg({ foto, children }: { foto: ReactNode; children: ReactNode }) {
  const afspil = useSyncExternalStore(lyt, () => window.matchMedia(valg).matches, () => false);
  return afspil ? children : foto;
}
