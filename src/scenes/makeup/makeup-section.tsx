"use client";

import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { img } from "@/lib/images";
import { formatPKR } from "@/lib/services";
import { useQuality } from "@/lib/motion/quality";
import { useGLActive } from "@/lib/motion/use-gl-active";
import { useNear } from "@/lib/motion/use-near";
import { Arrow } from "@/components/ui/arrow";
import { LOOKS } from "./looks";

gsap.registerPlugin(ScrollTrigger, useGSAP);
const MakeupView = dynamic(() => import("./makeup-view"), { ssr: false });

/** Scene 3: the palette, a brush and three looks. Pinned for about 1.5 screens; scroll picks the look. */
export function MakeupSection() {
  const section = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const quality = useQuality();
  const live = quality === "high" || quality === "low";
  const near = useNear(section);
  const [mobile, setMobile] = useState(false);
  const [active, setActive] = useState(0);
  useGLActive(section, live);
  useEffect(() => setMobile(window.matchMedia("(max-width: 767px)").matches), []);

  useGSAP(
    () => {
      if (!quality || quality === "static") return;
      const root = section.current!;
      const photos = gsap.utils.toArray<HTMLElement>("[data-look-photo]", root);
      const wipes = gsap.utils.toArray<HTMLElement>("[data-look-wipe]", root);
      const copies = gsap.utils.toArray<HTMLElement>("[data-look-copy]", root);
      gsap.set(photos.slice(1), { clipPath: "inset(100% 0% 0% 0%)" });
      gsap.set(copies.slice(1), { autoAlpha: 0, y: 30 });
      gsap.set(wipes, { yPercent: 480 });
      const capture = new URLSearchParams(location.search).has("capture");
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root.querySelector("[data-stage]"),
          start: "top top",
          end: "+=150%",
          pin: true,
          scrub: capture ? true : 0.5,
          onUpdate: (s) => {
            progress.current = s.progress;
            const i = Math.min(LOOKS.length - 1, Math.floor(s.progress * LOOKS.length));
            setActive((a) => (a === i ? a : i));
          },
        },
      });
      // each look owns a third; the photo wipes in (pigment bar leading) as the brush lifts its pigment
      for (let i = 1; i < LOOKS.length; i++) {
        const at = i - 0.25;
        tl.fromTo(wipes[i], { yPercent: 480 }, { yPercent: -110, duration: 0.5, ease: "power2.inOut" }, at)
          .to(photos[i], { clipPath: "inset(0% 0% 0% 0%)", duration: 0.4, ease: "power2.inOut" }, at + 0.06)
          .to(copies[i - 1], { autoAlpha: 0, y: -30, duration: 0.2 }, at)
          .to(copies[i], { autoAlpha: 1, y: 0, duration: 0.25 }, at + 0.2);
      }
      tl.to({}, { duration: 0.25 }, LOOKS.length - 0.25);
    },
    { scope: section, dependencies: [quality], revertOnUpdate: true },
  );

  const staticMode = quality === "static";

  if (staticMode) {
    return (
      <section id="makeup" data-chapter="makeup" className="tone-dark relative bg-plum py-28" aria-labelledby="makeup-title">
        <div className="container-x">
          <p className="eyebrow text-gold">Makeup artistry</p>
          <h2 id="makeup-title" data-chapter-heading className="font-display mt-5 text-[clamp(2.6rem,5vw,4.8rem)] font-light leading-[0.98]">
            Three looks, <em className="text-gold">one</em> hand.
          </h2>
          <div className="mt-14 grid gap-12 md:grid-cols-3">
            {LOOKS.map((l) => {
              const p = img(l.image);
              return (
                <article key={l.name}>
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image src={p.srcSm} alt={p.alt} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover" />
                  </div>
                  <h3 className="font-display mt-6 text-3xl">{l.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-blush">{l.text}</p>
                  <p className="mt-3 text-sm text-gold">from {formatPKR(l.from)}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={section} id="makeup" data-chapter="makeup" data-gl-bg="#24071a" className="tone-dark relative" aria-labelledby="makeup-title">
      <div data-stage className="relative h-[100svh] min-h-[620px] overflow-hidden">
        {live && near && <MakeupView progress={progress} mobile={mobile} detail={quality === "high" ? 1 : 0.5} />}

        {/* photo frame: right on desktop, top on mobile */}
        <div className="absolute right-[5%] top-[12%] h-[34%] w-[50%] overflow-hidden rounded-[2px] shadow-[0_40px_120px_-20px_rgba(0,0,0,.7)] md:right-[7%] md:top-[14%] md:h-[72%] md:w-[34%]">
          {LOOKS.map((l, i) => {
            const p = img(l.image);
            return (
              <div key={l.name} data-look-photo className="absolute inset-0" style={{ zIndex: i }}>
                <Image src={p.srcLg} alt={p.alt} fill sizes="(min-width:768px) 34vw, 60vw" className="object-cover" />
              </div>
            );
          })}
          {LOOKS.map((l, i) => (
            <div key={l.name} data-look-wipe aria-hidden className="absolute inset-x-0 top-0 h-[22%]" style={{ zIndex: 10 + i, background: `linear-gradient(to bottom, transparent, ${l.pigment} 45%, ${l.pigment} 70%, transparent)` }} />
          ))}
        </div>

        <div className="container-x pointer-events-none relative z-10 flex h-full flex-col justify-end pb-14 md:justify-between md:py-28">
          <div className="hidden md:block">
            <p className="eyebrow text-gold">Makeup artistry</p>
            <h2 id="makeup-title" data-chapter-heading className="font-display mt-5 max-w-[11ch] text-[clamp(2.6rem,4.6vw,4.6rem)] font-light leading-[0.98]">
              Three looks, <em className="text-gold">one</em> hand.
            </h2>
          </div>
          <div className="relative min-h-[190px] md:max-w-[38%]">
            {LOOKS.map((l, i) => (
              <div key={l.name} data-look-copy className={i === 0 ? "relative" : "absolute inset-x-0 bottom-0"}>
                <p className="pin-counter text-xs text-gold">{String(i + 1).padStart(2, "0")} / {String(LOOKS.length).padStart(2, "0")}</p>
                <h3 className="font-display mt-2 text-[clamp(2.2rem,3.6vw,3.4rem)] leading-none">{l.name}</h3>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-blush">{l.text}</p>
                <p className="mt-4 flex items-center gap-6 text-sm">
                  <span>
                    <span className="text-blush">from </span>
                    {formatPKR(l.from)}
                  </span>
                  <Link href={i === 1 ? "/services/bridal-makeup" : "/services/party-makeup"} className="eyebrow pointer-events-auto flex items-center gap-2 text-gold">
                    Details <Arrow />
                  </Link>
                </p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex gap-2" aria-hidden>
            {LOOKS.map((l, i) => (
              <span key={l.name} className={`h-px w-10 transition-colors duration-500 ${i <= active ? "bg-gold" : "bg-ivory/20"}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
