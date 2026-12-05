"use client";
import { useEffect, useState } from "react";
import { hasWebGL } from "@/lib/webgl";

export type Quality = "high" | "low" | "static";

/** static = reduced motion or no WebGL; low = small screens / few cores; high otherwise.
 *  deviceMemory is ignored on purpose (Safari has none). PerformanceMonitor can still step down at runtime. */
export function detectQuality(): Quality {
  if (typeof window === "undefined") return "static";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !hasWebGL()) return "static";
  const cores = navigator.hardwareConcurrency || 4;
  if (window.innerWidth < 900 || cores <= 4) return "low";
  return "high";
}

export function useQuality(): Quality | null {
  const [q, setQ] = useState<Quality | null>(null);
  useEffect(() => setQ(detectQuality()), []);
  return q;
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
