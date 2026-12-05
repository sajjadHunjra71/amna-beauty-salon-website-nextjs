"use client";
import { useEffect, useState } from "react";

/** True while the element is within `margin` of the viewport. Used to mount 3D scenes only when needed. */
export function useNear(ref: React.RefObject<HTMLElement | null>, margin = "150% 0px 150% 0px") {
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin]);
  return near;
}
