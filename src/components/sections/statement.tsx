"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { img, type ImageKey } from "@/lib/images";

const words = ["Bridal", "Party glam", "Balayage", "Facials", "Mehndi", "Nails", "Lashes & brows", "Blow-dry"];

function Chip({ k }: { k: ImageKey }) {
  const p = img(k, "sm");
  return (
    <span className="relative mx-[0.12em] inline-block h-[0.78em] w-[1.5em] translate-y-[0.08em] overflow-hidden rounded-full align-baseline">
      <Image src={p.srcSm} alt="" fill sizes="120px" className="object-cover" />
    </span>
  );
}

export function Statement() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      // marquee speed follows scroll velocity, direction flips with scroll direction
      const track = ref.current!.querySelector("[data-track]") as HTMLElement;
      const loop = gsap.to(track, { xPercent: -50, ease: "none", duration: 38, repeat: -1 });
      let dir = 1;
      const st = gsap.timeline({
        scrollTrigger: {
          trigger: ref.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (s) => {
            dir = s.direction;
            const v = Math.min(Math.abs(s.getVelocity()) / 400, 6);
            gsap.to(loop, { timeScale: dir * (1 + v), duration: 0.3, overwrite: true });
          },
        },
      });
      return () => {
        st.kill();
      };
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="chapter-light relative overflow-hidden pb-28 pt-10 md:pb-40">
      <div className="border-y border-ink/10 py-5" aria-hidden>
        <div data-track className="flex w-max gap-10 whitespace-nowrap">
          {[...words, ...words, ...words, ...words].map((w, i) => (
            <span key={i} className="font-display flex items-center gap-10 text-[clamp(1.6rem,3vw,2.6rem)] italic text-ink/80">
              {w} <span className="text-[0.5em] not-italic text-gold">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="container-x mt-24 grid gap-10 md:mt-36 md:grid-cols-12">
        <p className="eyebrow text-wine md:col-span-3">The atelier</p>
        <div className="md:col-span-9">
          <p className="font-display text-[clamp(2rem,4.6vw,4.4rem)] font-light leading-[1.08]">
            We believe a look should feel like <em>you</em> on your best day <Chip k="skin" /> not a mask. So every
            appointment begins with skin <Chip k="facial" /> light and the occasion, and ends with a face that holds
            from the first photo to the last dance <Chip k="jewel" />.
          </p>
          <div className="mt-16 grid grid-cols-3 gap-6 border-t border-ink/10 pt-8">
            {[
              ["1,200+", "brides since 2014"],
              ["8", "specialist artists"],
              ["4.9", "average client rating*"],
            ].map(([n, l]) => (
              <div key={l}>
                <p className="font-display text-[clamp(2.2rem,4vw,3.6rem)] leading-none text-wine">{n}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.16em] text-ink/60">{l}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[0.7rem] text-ink/45">*Sample figures for this concept site.</p>
        </div>
      </div>
    </section>
  );
}
