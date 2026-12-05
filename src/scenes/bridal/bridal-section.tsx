"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { img, type ImageKey } from "@/lib/images";
import { formatPKR } from "@/lib/services";
import { Arrow } from "@/components/ui/arrow";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const steps: { n: string; title: string; text: string; image: ImageKey | "video" }[] = [
  { n: "01", title: "Consultation", text: "Your joda, jewellery and references, mapped to your face and skin tone.", image: "bridal2" },
  { n: "02", title: "The trial", text: "A full trial, photographed in daylight and flash, refined until it feels like you.", image: "video" },
  { n: "03", title: "The day", text: "Makeup, hair, dupatta setting and jewellery placement, calm and on time.", image: "bridalRed2" },
];

const packages = [
  { name: "Signature Bride", price: 85000, items: "Consultation and full trial · barat makeup and hairstyling · dupatta and jewellery setting · touch-up kit", href: "/services/bridal-makeup" },
  { name: "Mehndi Night", price: 32000, items: "Bridal mehndi for hands · mehndi glam makeup · hair styling", href: "/services/mehndi" },
  { name: "Glow Ritual", price: 14500, items: "Pre-bridal glow facial · brow shaping · blow-dry", href: "/services/facials-skin" },
];

/** Scene 6: the bridal journey. Normal scroll (not pinned): full-bleed frames with parallax inside the image,
 *  a gold thread that draws as you read, and the bridal packages as an editorial price list. */
export function BridalSection() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo("[data-thread]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-steps]", start: "top 60%", end: "bottom 60%", scrub: 0.5 } });
      gsap.utils.toArray<HTMLElement>("[data-step]").forEach((st) => {
        const media = st.querySelector("[data-step-media]");
        gsap.fromTo(media, { clipPath: "inset(12% 8% 12% 8%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: st, start: "top 90%", end: "top 30%", scrub: 0.5 } });
        gsap.fromTo(media?.firstElementChild ?? [], { yPercent: -8, scale: 1.12 }, { yPercent: 8, scale: 1.12, ease: "none", scrollTrigger: { trigger: st, start: "top bottom", end: "bottom top", scrub: true } });
        gsap.from(st.querySelectorAll("[data-step-copy] > *"), { autoAlpha: 0, y: 24, stagger: 0.08, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: st, start: "top 65%", once: true } });
      });
      gsap.from("[data-price-row]", { autoAlpha: 0, y: 30, stagger: 0.1, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: "[data-prices]", start: "top 75%", once: true } });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="bridal" data-chapter="bridal" className="tone-dark relative overflow-hidden" style={{ background: "linear-gradient(#ecd6cc, #3b0a1f 24vh)" }} aria-labelledby="bridal-title">
      <div className="container-x pb-10 pt-[28vh]">
        <p className="eyebrow text-gold">The bridal journey</p>
        <h2 id="bridal-title" data-chapter-heading className="font-display mt-5 max-w-[16ch] text-[clamp(2.6rem,5.6vw,5.6rem)] font-light leading-[0.96]">
          Three meetings. <em className="text-gold">One</em> unforgettable face.
        </h2>
      </div>

      <div data-steps className="relative">
        <span data-thread aria-hidden className="absolute left-[clamp(1.25rem,4vw,3.5rem)] top-0 hidden h-full w-px origin-top bg-gold/70 md:left-1/2 md:block" />
        {steps.map((s, i) => {
          const p = s.image === "video" ? null : img(s.image);
          const right = i % 2 === 1;
          return (
            <article key={s.n} data-step className="container-x grid gap-8 py-16 md:grid-cols-12 md:items-center md:gap-0 md:py-24">
              <div data-step-media className={`relative aspect-[4/5] overflow-hidden rounded-[2px] md:col-span-5 ${right ? "md:order-2 md:col-start-8" : "md:col-start-1"}`}>
                <div className="absolute inset-0">
                  {p ? (
                    <Image src={p.srcLg} alt={p.alt} fill sizes="(min-width:768px) 42vw, 100vw" className="object-cover" />
                  ) : (
                    <video className="h-full w-full object-cover" src="/video/bride-powder.mp4" poster="/video/bride-powder.jpg" muted loop playsInline autoPlay preload="none" aria-label="Makeup artist setting a bride's makeup with powder" />
                  )}
                </div>
              </div>
              <div data-step-copy className={`md:col-span-4 ${right ? "md:order-1 md:col-start-2" : "md:col-start-8"}`}>
                <p className="font-display text-7xl text-gold/80">{s.n}</p>
                <h3 className="font-display mt-2 text-4xl">{s.title}</h3>
                <p className="mt-4 max-w-sm leading-relaxed text-blush">{s.text}</p>
              </div>
            </article>
          );
        })}
      </div>

      <div data-prices className="container-x pb-28 pt-16 md:pb-40">
        <div className="flex flex-col justify-between gap-4 border-b border-ivory/15 pb-6 md:flex-row md:items-end">
          <p className="font-display text-[clamp(2rem,3.4vw,3.2rem)] font-light">Bridal packages</p>
          <p className="text-sm text-blush">Prices are indicative for this concept site.</p>
        </div>
        <ul>
          {packages.map((pk) => (
            <li key={pk.name} data-price-row className="border-b border-ivory/15">
              <Link href={pk.href} className="group grid gap-3 py-7 md:grid-cols-12 md:items-baseline">
                <span className="font-display text-3xl transition-colors group-hover:text-gold md:col-span-4 md:text-4xl">{pk.name}</span>
                <span className="text-sm leading-relaxed text-blush md:col-span-5">{pk.items}</span>
                <span className="flex items-center justify-between gap-4 text-sm md:col-span-3 md:justify-end">
                  <span className="tabular-nums">{formatPKR(pk.price)}</span>
                  <span className="text-gold transition-transform duration-500 group-hover:translate-x-1">
                    <Arrow />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
