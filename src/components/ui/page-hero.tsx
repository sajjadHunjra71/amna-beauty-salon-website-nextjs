"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { img, type ImageKey } from "@/lib/images";

export function PageHero({ eyebrow, title, intro, image, children }: { eyebrow: string; title: React.ReactNode; intro?: string; image: ImageKey; children?: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const p = img(image);
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from("[data-ph-img]", { clipPath: "inset(100% 0 0 0)", duration: 1.6, ease: "expo.inOut" });
      gsap.from("[data-ph-line] > span", { yPercent: 110, duration: 1.2, ease: "expo.out", stagger: 0.08, delay: 0.3 });
      gsap.to("[data-ph-img] img", { yPercent: 12, ease: "none", scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true } });
    },
    { scope: ref },
  );
  return (
    <section ref={ref} className="chapter-ink relative overflow-hidden pt-32 md:pt-40">
      <div className="container-x grid gap-12 pb-20 md:grid-cols-12 md:items-end md:pb-28">
        <div className="md:col-span-6">
          <p className="eyebrow text-gold">{eyebrow}</p>
          <h1 className="font-display mt-6 text-[clamp(3rem,7vw,6.6rem)] font-light leading-[0.95]">
            <span data-ph-line className="line-mask">
              <span>{title}</span>
            </span>
          </h1>
          {intro && <p className="mt-8 max-w-lg text-[1.05rem] leading-relaxed text-blush">{intro}</p>}
          {children}
        </div>
        <div data-ph-img className="relative aspect-[4/5] overflow-hidden md:col-span-5 md:col-start-8">
          <Image src={p.srcLg} alt={p.alt} fill priority sizes="(min-width:768px) 40vw, 100vw" className="scale-110 object-cover" placeholder="blur" blurDataURL={p.blur} />
        </div>
      </div>
    </section>
  );
}
