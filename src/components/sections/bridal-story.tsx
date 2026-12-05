"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { img, type ImageKey } from "@/lib/images";
import { Arrow } from "@/components/ui/arrow";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const steps: { n: string; title: string; text: string; image: ImageKey | "video" }[] = [
  { n: "01", title: "Consultation", text: "Your joda, jewellery and references, mapped to your face and skin tone.", image: "bridal2" },
  { n: "02", title: "The trial", text: "A full trial, photographed in daylight and flash, refined until it feels like you.", image: "video" },
  { n: "03", title: "The day", text: "Makeup, hair, dupatta setting and jewellery placement, calm and on time.", image: "bridalRed2" },
];

/** Short sticky chapter (CSS sticky, no scroll-jacking): three frames travel through depth as you scroll. */
export function BridalStory() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const root = ref.current!;
      const frames = Array.from(root.querySelectorAll<HTMLElement>("[data-frame]"));
      const copies = Array.from(root.querySelectorAll<HTMLElement>("[data-copy]"));
      const bar = root.querySelector("[data-progress]");
      if (reduce) {
        gsap.set([...frames.slice(1), ...copies.slice(1)], { autoAlpha: 0 });
        return;
      }
      gsap.set(frames, { z: (i) => -900 * i, autoAlpha: (i) => (i === 0 ? 1 : 0.0) });
      gsap.set(copies.slice(1), { autoAlpha: 0, y: 24 });
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom bottom", scrub: 0.8 },
      });
      frames.forEach((f, i) => {
        if (i === frames.length - 1) return;
        const at = i;
        tl.to(f, { z: 700, autoAlpha: 0, duration: 1 }, at)
          .to(frames[i + 1], { z: 0, autoAlpha: 1, duration: 1 }, at)
          .to(frames.slice(i + 2), { z: (j) => -900 * (j + 1), duration: 1 }, at)
          .to(copies[i], { autoAlpha: 0, y: -24, duration: 0.3 }, at + 0.25)
          .to(copies[i + 1], { autoAlpha: 1, y: 0, duration: 0.3 }, at + 0.55)
          .to(bar, { scaleX: (i + 2) / frames.length, duration: 1 }, at);
      });
      tl.to({}, { duration: 0.4 });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="chapter-ink relative h-[260vh]" aria-labelledby="bridal-title">
      <div className="sticky top-0 grid h-[100svh] overflow-hidden md:grid-cols-12">
        <div className="container-x relative z-10 flex flex-col justify-between py-24 md:col-span-5 md:py-28 md:pr-0">
          <div>
            <p className="eyebrow text-gold">The bridal journey</p>
            <h2 id="bridal-title" className="font-display mt-5 text-[clamp(2.6rem,5vw,4.8rem)] font-light leading-[0.98]">
              Three meetings. <em className="text-gold">One</em> unforgettable face.
            </h2>
          </div>
          <div className="relative min-h-[150px]">
            {steps.map((s, i) => (
              <div key={s.n} data-copy className={i === 0 ? "relative" : "invisible absolute inset-x-0 top-0 opacity-0"}>
                <p className="font-display text-6xl text-gold/80">{s.n}</p>
                <p className="font-display mt-2 text-3xl">{s.title}</p>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-blush">{s.text}</p>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-6">
            <div className="h-px w-40 bg-ivory/15">
              <div data-progress className="h-px origin-left scale-x-[0.333] bg-gold" />
            </div>
            <Link href="/bridal" className="eyebrow flex items-center gap-2 text-gold">
              Bridal packages <Arrow />
            </Link>
          </div>
        </div>
        <div className="absolute inset-0 md:relative md:col-span-7" style={{ perspective: "1200px" }}>
          <div className="absolute inset-0 opacity-40 md:opacity-100" style={{ transformStyle: "preserve-3d" }}>
            {steps.map((s, i) => {
              const p = s.image === "video" ? null : img(s.image);
              return (
                <div
                  key={s.n}
                  data-frame
                  className="absolute inset-[12%_10%] overflow-hidden rounded-[2px] shadow-[0_40px_120px_-20px_rgba(0,0,0,.7)] md:inset-[10%_14%_10%_6%]"
                  style={{ zIndex: 10 - i }}
                >
                  {p ? (
                    <Image src={p.srcLg} alt={p.alt} fill sizes="(min-width:768px) 50vw, 90vw" className="object-cover" placeholder="blur" blurDataURL={p.blur} />
                  ) : (
                    <video className="h-full w-full object-cover" src="/video/bride-powder.mp4" muted loop playsInline autoPlay preload="metadata" aria-label="Makeup artist setting a bride's makeup with powder" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
