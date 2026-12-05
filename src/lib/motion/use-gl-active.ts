"use client";
import { useEffect } from "react";
import { glActivity } from "./gl-activity";

/** Marks a 3D scene as active (shared canvas renders) while its element is within one screen of the viewport. */
export function useGLActive(ref: React.RefObject<HTMLElement | null>, enabled = true) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    let release: (() => void) | null = null;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !release) release = glActivity.acquire();
        else if (!e.isIntersecting && release) {
          release();
          release = null;
        }
      },
      { rootMargin: "100% 0px 100% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      release?.();
    };
  }, [ref, enabled]);
}
