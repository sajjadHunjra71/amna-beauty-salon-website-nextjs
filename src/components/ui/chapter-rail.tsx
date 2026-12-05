"use client";

import { useEffect, useRef, useState } from "react";
import { chapters, chapterStore, type ChapterId } from "@/lib/motion/chapters";
import { goToChapter } from "@/lib/motion/go-to-chapter";
import { useLenis } from "@/components/providers/smooth-scroll";

/** Desktop: slim right-edge chapter index with page progress. Lets visitors skip any scene. */
export function ChapterRail() {
  const [cur, setCur] = useState<ChapterId>(chapterStore.get());
  const lenis = useLenis();
  const bar = useRef<HTMLSpanElement>(null);
  useEffect(() => chapterStore.subscribe(setCur), []);
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (bar.current) bar.current.style.transform = `scaleY(${max > 0 ? window.scrollY / max : 0})`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  const light = cur === "skin" || cur === "nails" || cur === "book";
  return (
    <nav aria-label="Chapters" className={`fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 lg:block ${light ? "text-ink" : "text-ivory"} transition-colors duration-500`}>
      <span className="absolute right-[5px] top-0 h-full w-px bg-current opacity-20" aria-hidden />
      <span ref={bar} className="absolute right-[5px] top-0 h-full w-px origin-top bg-gold" style={{ transform: "scaleY(0)" }} aria-hidden />
      <ul className="relative space-y-5">
        {chapters.map((c) => {
          const on = c.id === cur;
          return (
            <li key={c.id}>
              <button
                onClick={() => goToChapter(c.id, lenis)}
                aria-current={on ? "step" : undefined}
                className="group relative flex h-[11px] w-[11px] items-center"
              >
                <span className={`eyebrow absolute right-6 whitespace-nowrap !text-[0.62rem] transition-opacity duration-300 ${on ? "opacity-100" : "opacity-0 group-hover:opacity-70 group-focus-visible:opacity-70"}`}>{c.label}</span>
                <span className={`block h-[11px] w-[11px] rounded-full border transition-colors ${on ? "border-gold bg-gold" : "border-current bg-transparent opacity-50"}`} />
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
