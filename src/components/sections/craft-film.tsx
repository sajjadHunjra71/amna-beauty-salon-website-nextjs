"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Film seen through the letters, then the type opens up until the film fills the screen. */
export function CraftFilm() {
  const ref = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  // load and play only near the viewport (preload none), pause when away
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) v.play().catch(() => {});
        else v.pause();
      },
      { rootMargin: "50% 0px 50% 0px" },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom bottom", scrub: 0.6 },
      });
      tl.to("[data-knock]", { scale: 26, duration: 1, ease: "power2.in" }, 0.15)
        .to("[data-knock]", { autoAlpha: 0, duration: 0.15 }, 1.0)
        .fromTo("[data-after]", { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.25 }, 1.05);
    },
    { scope: ref },
  );
  return (
    <section ref={ref} className="relative h-[150vh] bg-ink" aria-label="Skin first">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <video ref={video} className="absolute inset-0 h-full w-full object-cover" src="/video/makeup-base-brush.mp4" poster="/video/makeup-base-brush.jpg" muted loop playsInline preload="none" aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/30" />
        {/* knockout: ink plate, white type, multiply blend = film shows only through the letters */}
        <div data-knock className="absolute inset-0 flex origin-[50%_48%] items-center justify-center bg-ink mix-blend-multiply will-change-transform">
          <p className="font-display select-none text-center text-[clamp(5rem,19vw,20rem)] font-medium leading-[0.85] tracking-[-0.03em] text-white">
            Skin
            <br />
            <em>first.</em>
          </p>
        </div>
        <div data-after className="container-x absolute inset-x-0 bottom-16 opacity-0">
          <p className="eyebrow text-gold">Our method</p>
          <p className="font-display mt-4 max-w-3xl text-[clamp(1.8rem,3.4vw,3.2rem)] leading-[1.1]">
            We prep the skin before we paint it, so makeup sits thin, moves with you and still looks like skin up close.
          </p>
        </div>
      </div>
    </section>
  );
}
