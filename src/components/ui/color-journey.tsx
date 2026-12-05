"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { chapterStore, type ChapterId } from "@/lib/motion/chapters";

gsap.registerPlugin(ScrollTrigger);

/**
 * Homepage only. A fixed colour layer sits under the shared canvas and shows through the transparent 3D chapters
 * ([data-gl-bg]). Opaque chapters blend in with their own top gradient, so text never sits on a half-blended colour.
 * Also tracks the current chapter for the header and the chapter rail.
 */
export function ColorJourney() {
  const layer = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    const el = layer.current;
    if (!el) return;
    const triggers: ScrollTrigger[] = [];
    const stack: string[] = [];
    const apply = () => {
      const c = stack[stack.length - 1];
      if (c) gsap.to(el, { backgroundColor: c, duration: 0.8, ease: "power2.out", overwrite: true });
    };
    document.querySelectorAll<HTMLElement>("[data-gl-bg]").forEach((s) => {
      const c = s.dataset.glBg!;
      triggers.push(
        ScrollTrigger.create({
          trigger: s,
          start: "top bottom",
          end: "bottom top",
          onToggle: (t) => {
            const i = stack.indexOf(c);
            if (i >= 0) stack.splice(i, 1);
            if (t.isActive) stack.push(c);
            apply();
          },
        }),
      );
    });
    document.querySelectorAll<HTMLElement>("[data-chapter]").forEach((s) => {
      triggers.push(
        ScrollTrigger.create({
          trigger: s,
          start: "top center",
          end: "bottom center",
          onToggle: (t) => t.isActive && chapterStore.set(s.dataset.chapter as ChapterId),
        }),
      );
    });
    return () => triggers.forEach((t) => t.kill());
  }, [mounted]);
  // portalled to <body> so it stacks under the shared canvas (main is its own stacking context)
  return mounted ? createPortal(<div ref={layer} className="journey" aria-hidden />, document.body) : null;
}
