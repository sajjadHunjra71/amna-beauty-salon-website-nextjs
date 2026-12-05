"use client";

import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { img } from "@/lib/images";
import { useQuality } from "@/lib/motion/quality";
import { useGLActive } from "@/lib/motion/use-gl-active";
import { useNear } from "@/lib/motion/use-near";
import { useLenis } from "@/components/providers/smooth-scroll";
import { Arrow } from "@/components/ui/arrow";
import { SHADES } from "./shades";

gsap.registerPlugin(ScrollTrigger, useGSAP);
const BottlesView = dynamic(() => import("./bottles-view"), { ssr: false });

/** Scene 5: the nail atelier. Not pinned: the bottle stage is sticky while five manicures scroll past;
 *  the bottle that matches the manicure in view steps forward. */
export function NailsSection() {
  const section = useRef<HTMLElement>(null);
  const focus = useRef(0);
  const reveal = useRef(0);
  const quality = useQuality();
  const live = quality === "high" || quality === "low";
  const near = useNear(section);
  const lenis = useLenis();
  const [mobile, setMobile] = useState(false);
  const [active, setActive] = useState(0);
  useGLActive(section, live);
  useEffect(() => setMobile(window.matchMedia("(max-width: 767px)").matches), []);

  useGSAP(
    () => {
      if (!quality) return;
      const root = section.current!;
      if (quality === "static") {
        reveal.current = 1;
        return;
      }
      ScrollTrigger.create({
        trigger: root,
        start: "top 70%",
        once: true,
        onEnter: () => gsap.to(reveal, { current: 1, duration: 1.6, ease: "power2.out" }),
      });
      const desktop = window.matchMedia("(min-width: 768px)").matches;
      const rows = gsap.utils.toArray<HTMLElement>("[data-shade-row]", root);
      if (!desktop) {
        // phones: manicures are a native swipe row under the bottles; the slide in view picks the bottle
        const strip = root.querySelector<HTMLElement>("[data-shade-strip]")!;
        const io = new IntersectionObserver(
          (es) => es.forEach((e) => {
            if (!e.isIntersecting) return;
            const i = rows.indexOf(e.target as HTMLElement);
            setActive(i);
            gsap.to(focus, { current: i, duration: 0.9, ease: "power3.out", overwrite: true });
          }),
          { root: strip, threshold: 0.6 },
        );
        rows.forEach((r) => io.observe(r));
        return () => io.disconnect();
      }
      rows.forEach((row, i) => {
        ScrollTrigger.create({
          trigger: row,
          start: "top center",
          end: "bottom center",
          onToggle: (s) => {
            if (!s.isActive) return;
            setActive(i);
            gsap.to(focus, { current: i, duration: 0.9, ease: "power3.out", overwrite: true });
          },
        });
        const ph = row.querySelector("[data-shade-photo]");
        gsap.fromTo(ph, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: row, start: "top 85%", end: "top 35%", scrub: 0.5 } });
        gsap.fromTo(ph?.querySelector("img") ?? [], { scale: 1.15 }, { scale: 1, ease: "none", scrollTrigger: { trigger: row, start: "top bottom", end: "bottom top", scrub: true } });
      });
    },
    { scope: section, dependencies: [quality], revertOnUpdate: true },
  );

  const jump = (i: number) => {
    const row = section.current?.querySelectorAll<HTMLElement>("[data-shade-row]")[i];
    if (!row) return;
    if (!window.matchMedia("(min-width: 768px)").matches) {
      row.parentElement?.scrollTo({ left: row.offsetLeft - 20, behavior: "smooth" });
      return;
    }
    const y = row.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.25;
    if (lenis) lenis.scrollTo(y, { duration: 1 });
    else window.scrollTo({ top: y });
  };

  return (
    <section ref={section} id="nails" data-chapter="nails" data-gl-bg="#ecd6cc" className="tone-light relative" aria-labelledby="nails-title">
      <div className="md:grid md:grid-cols-12">
        <div className="relative h-[52svh] overflow-hidden md:sticky md:top-0 md:col-span-6 md:h-[100svh]">
          {quality === "static" && (
            <Image src="/media/nails-poster.webp" alt="Five nail polish bottles in burgundy, nude pink, champagne, blush and red" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover object-bottom" />
          )}
          {live && near && <BottlesView focus={focus} reveal={reveal} mobile={mobile} />}
          <div className="container-x pointer-events-none relative pt-24 md:pt-32">
            <p className="eyebrow text-wine">Nail atelier</p>
            <h2 id="nails-title" data-chapter-heading className="font-display mt-3 text-[clamp(2.2rem,4.4vw,4.4rem)] font-light leading-[0.98] md:mt-5">
              Five shades, <em className="text-winered">quietly</em> perfect.
            </h2>
            <p className="mt-4 hidden max-w-sm text-[0.95rem] leading-relaxed text-ink/70 md:block">Gel manicures, spa pedicures, extensions and fine nail art, with sterilised tools every time.</p>
          </div>
          <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1 md:bottom-10" role="group" aria-label="Choose a shade">
            {SHADES.map((s, i) => (
              <button key={s.name} onClick={() => jump(i)} aria-current={i === active ? "true" : undefined} aria-label={s.name} className="group flex h-11 w-11 items-center justify-center rounded-full md:w-auto md:px-3">
                <span className={`block h-3 w-3 rounded-full ring-1 ring-ink/20 transition-transform ${i === active ? "scale-150" : ""}`} style={{ background: s.lacquer }} />
                <span className={`eyebrow ml-2 hidden !text-[0.58rem] md:inline ${i === active ? "text-ink" : "text-ink/45"}`}>{s.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="relative md:col-span-6 md:pt-[30svh]">
          <div data-shade-strip className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-[clamp(1.25rem,4vw,3.5rem)] md:block md:overflow-visible md:px-0">
          {SHADES.map((s, i) => {
            const p = img(s.image);
            return (
              <article key={s.name} data-shade-row className="flex w-[76%] shrink-0 snap-center flex-col justify-center py-6 md:container-x md:min-h-[85svh] md:w-auto md:py-10 md:pl-0">
                <div data-shade-photo className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] md:w-[72%]">
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width:768px) 36vw, 82vw" className="object-cover" />
                </div>
                <p className="pin-counter mt-6 text-xs text-wine">{String(i + 1).padStart(2, "0")} / {String(SHADES.length).padStart(2, "0")}</p>
                <h3 className="font-display mt-2 text-[clamp(1.9rem,3vw,2.8rem)] leading-none">{s.name}</h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink/70">{s.note}</p>
              </article>
            );
          })}
          </div>
          <div className="container-x pb-24 pt-6 md:pl-0">
            <Link href="/services/nails" className="btn btn-ink">
              Nail menu and prices <Arrow />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
