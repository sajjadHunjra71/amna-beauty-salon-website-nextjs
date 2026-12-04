"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/**
 * Drag-driven rotation (no scroll-jacking). Pointer drag spins the ring with inertia and snaps to the
 * nearest card; idle = slow drift. Returns refs read every frame by WebGL plus the active index for the DOM.
 */
export function useRingControl(
  target: React.RefObject<HTMLElement | null>,
  count: number,
  opts: { snap?: boolean; drift?: number; sensitivity?: number } = {},
) {
  const { snap = true, drift = 0.04, sensitivity = 0.005 } = opts;
  const rotation = useRef(0);
  const velocity = useRef(0);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);
  const goal = useRef(0);
  const step = (Math.PI * 2) / count;

  const goTo = (i: number) => {
    // shortest path to card i (card i sits in front when rotation = -i*step)
    const cur = goal.current;
    let t = -i * step;
    const turns = Math.round((cur - t) / (Math.PI * 2));
    t += turns * Math.PI * 2;
    goal.current = t;
  };

  useEffect(() => {
    const el = target.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dragging = false;
    let lastX = 0;
    let lastT = 0;
    let fling = 0;
    let idle = 0;
    let visible = false;

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);

    const down = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("a,button")) return;
      dragging = true;
      lastX = e.clientX;
      lastT = performance.now();
      fling = 0;
      el.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const now = performance.now();
      goal.current += dx * sensitivity;
      fling = (dx * sensitivity) / Math.max(1, now - lastT) * 16;
      lastX = e.clientX;
      lastT = now;
      idle = 0;
    };
    const up = () => {
      if (!dragging) return;
      dragging = false;
      goal.current += fling * 12;
      if (snap) goal.current = Math.round(goal.current / step) * step;
      idle = 0;
    };
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);

    const tick = (_t: number, dtMs: number) => {
      if (!visible) return;
      const dt = Math.min(dtMs, 50) / 1000;
      idle += dt;
      if (!dragging && !reduce) {
        if (snap && idle > 4) {
          goal.current -= step; // advance one card
          idle = 0;
        } else if (!snap && idle > 1.5) {
          goal.current -= drift * dt;
        }
      }
      const prev = rotation.current;
      rotation.current += (goal.current - rotation.current) * (reduce ? 1 : 0.075);
      const v = (rotation.current - prev) / Math.max(dt, 0.001);
      velocity.current += (gsap.utils.clamp(-1.5, 1.5, v * 0.35) - velocity.current) * 0.15;
      const idx = (((Math.round(-rotation.current / step) % count) + count) % count);
      if (idx !== activeRef.current) {
        activeRef.current = idx;
        setActive(idx);
      }
    };
    gsap.ticker.add(tick);
    return () => {
      io.disconnect();
      gsap.ticker.remove(tick);
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, [target, count, snap, drift, sensitivity, step]);

  return { rotation, velocity, activeRef, active, goTo };
}
