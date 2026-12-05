"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CraftFilm } from "@/components/sections/craft-film";
import { img } from "@/lib/images";
import { Arrow } from "@/components/ui/arrow";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Scene 4: "Skin first" film (short sticky knockout), then a quiet ivory hair chapter. Not pinned. */
export function SkinHairSection() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo("[data-hair-photo]", { clipPath: "inset(18% 22% 18% 22%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: "[data-hair]", start: "top 85%", end: "center center", scrub: 0.5 } });
      gsap.fromTo("[data-hair-photo] img", { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { trigger: "[data-hair]", start: "top bottom", end: "bottom top", scrub: true } });
    },
    { scope: ref },
  );
  const hair = img("haircolor2");
  return (
    <section ref={ref} id="skin" data-chapter="skin" className="tone-light relative" aria-labelledby="skin-title">
      <h2 id="skin-title" data-chapter-heading className="sr-only">Skin and hair</h2>
      <CraftFilm />
      <div data-hair className="bg-ivory" style={{ backgroundImage: "linear-gradient(#14040f, #f4eee6 22vh)" }}>
        <div className="container-x grid gap-12 pb-28 pt-[30vh] md:grid-cols-12 md:items-end md:pb-36">
          <div data-hair-photo className="relative aspect-[4/5] overflow-hidden rounded-[2px] md:col-span-6 md:aspect-[5/6]">
            <Image src={hair.srcLg} alt={hair.alt} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <p className="eyebrow text-wine">Hair</p>
            <p className="font-display mt-5 text-[clamp(2.2rem,4vw,3.8rem)] font-light leading-[1]">
              Colour that <em className="text-winered">grows out</em> beautifully.
            </p>
            <p className="mt-6 max-w-md leading-relaxed text-ink/70">
              Soft balayage and gloss on dark hair, precise cuts and event styling. We plan colour around your skin tone, your routine and the next three months, not just the day you leave.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/services/hair-colour" className="btn btn-ink">
                Hair colour <Arrow />
              </Link>
              <Link href="/services/hair-cut-styling" className="btn btn-ghost">
                Cuts and styling
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
