"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { HeroView } from "@/components/three/lazy-views";
import { Intro, INTRO_DONE } from "@/components/ui/intro";
import { Magnetic } from "@/components/ui/magnetic";
import { Arrow } from "@/components/ui/arrow";
import { hasWebGL } from "@/lib/webgl";
import { img } from "@/lib/images";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const reveal = useRef(0);
  const [gl, setGl] = useState(false);
  const [glReady, setGlReady] = useState(false);
  const photo = img("hero");

  useEffect(() => setGl(hasWebGL()), []);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      ScrollTrigger.create({
        trigger: ref.current,
        start: "top top",
        end: "bottom top",
        onUpdate: (s) => (progress.current = s.progress),
      });
      const tl = gsap.timeline({ paused: true });
      tl.to(reveal, { current: 1, duration: 2.2, ease: "power2.inOut" }, 0)
        .from("[data-hero-line] > span", { yPercent: 110, duration: 1.2, stagger: 0.09, ease: "expo.out" }, 0.35)
        .from("[data-hero-fade]", { opacity: 0, y: 16, duration: 1, stagger: 0.08, ease: "power3.out" }, 0.8);
      const play = () => (reduce ? tl.progress(1) : tl.play());
      if ((window as unknown as { __amnaIntroDone?: boolean }).__amnaIntroDone) play();
      else window.addEventListener(INTRO_DONE, play, { once: true });
      // parallax the copy as the hero leaves
      gsap.to("[data-hero-copy]", { yPercent: -18, ease: "none", scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true } });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden" aria-labelledby="hero-title">
      <Intro />
      {/* Photo: server-rendered for LCP and no-WebGL; WebGL draws over it once ready */}
      <div className="absolute inset-y-0 right-0 w-full md:w-[60%]">
        <Image src={photo.srcLg} alt={photo.alt} fill priority sizes="(min-width: 768px) 60vw, 100vw" className={`object-cover object-[50%_25%] transition-opacity duration-300 ${glReady ? "opacity-0" : ""}`} placeholder="blur" blurDataURL={photo.blur} />
        {gl && <HeroView src={photo.srcLg} imgSize={[photo.width, photo.height]} progress={progress} reveal={reveal} onReady={() => setGlReady(true)} />}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent md:bg-gradient-to-r md:from-ink md:via-transparent" />
      </div>

      <div data-hero-copy className="container-x relative z-10 flex h-full flex-col justify-end pb-14 md:justify-center md:pb-0">
        <p data-hero-fade className="eyebrow mb-6 text-gold">Bridal · Makeup · Hair · Skin — Lahore</p>
        <h1 id="hero-title" className="font-display max-w-[13ch] text-[clamp(3.1rem,8.2vw,8.4rem)] font-light leading-[0.92]">
          <span data-hero-line className="line-mask"><span>The art of</span></span>
          <span data-hero-line className="line-mask"><span><em className="text-gold">your</em> most</span></span>
          <span data-hero-line className="line-mask"><span>beautiful day.</span></span>
        </h1>
        <p data-hero-fade className="mt-7 max-w-md text-[1.02rem] leading-relaxed text-blush">
          Bridal and beauty by appointment: considered looks, skin-first makeup and colour that suits you, in a calm private studio.
        </p>
        <div data-hero-fade className="mt-9 flex flex-wrap items-center gap-4">
          <Magnetic>
            <Link href="/book" className="btn btn-gold">
              Book a consultation <Arrow />
            </Link>
          </Magnetic>
          <Link href="/bridal" className="btn btn-ghost">
            Bridal journey
          </Link>
        </div>
      </div>

      <div data-hero-fade className="absolute bottom-6 right-6 z-10 hidden items-center gap-3 text-xs text-blush md:flex">
        <span className="block h-10 w-px origin-top animate-pulse bg-gold" aria-hidden /> Scroll
      </div>
    </section>
  );
}
