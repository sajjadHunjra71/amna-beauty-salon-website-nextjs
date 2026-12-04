"use client";

import { useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(SplitText, ScrollTrigger, useGSAP);

type Props = {
  as?: "h1" | "h2" | "h3" | "p" | "div";
  className?: string;
  children: React.ReactNode;
  delay?: number;
  immediate?: boolean; // run on mount instead of on scroll
};

/** Masked line reveal for headlines only. Plays once, short, text exists in the DOM from the start. */
export function Reveal({ as: Tag = "h2", className, children, delay = 0, immediate }: Props) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = ref.current;
      if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const split = SplitText.create(el, { type: "lines", mask: "lines", linesClass: "rl" });
      gsap.from(split.lines, {
        yPercent: 110,
        duration: 1.05,
        ease: "expo.out",
        stagger: 0.08,
        delay,
        scrollTrigger: immediate ? undefined : { trigger: el, start: "top 88%", once: true },
      });
      return () => split.revert();
    },
    { scope: ref },
  );
  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={ref as any} className={className}>
      {children}
    </Tag>
  );
}
