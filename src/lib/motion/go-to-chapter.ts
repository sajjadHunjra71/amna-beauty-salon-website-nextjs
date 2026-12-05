"use client";
import type Lenis from "lenis";
import type { ChapterId } from "./chapters";

/** Jump straight to a chapter: Lenis when present, native scroll otherwise (reduced motion). Focus follows. */
export function goToChapter(id: ChapterId, lenis: Lenis | null) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY;
  const focus = () => {
    const h = el.querySelector<HTMLElement>("[data-chapter-heading]") ?? el;
    if (!h.hasAttribute("tabindex")) h.setAttribute("tabindex", "-1");
    h.focus({ preventScroll: true });
  };
  if (lenis) lenis.scrollTo(top, { duration: 1.2, onComplete: focus });
  else {
    window.scrollTo({ top, behavior: "auto" });
    focus();
  }
}
