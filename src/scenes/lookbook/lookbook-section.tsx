"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { img, type ImageKey } from "@/lib/images";
import { useQuality } from "@/lib/motion/quality";
import { Arrow } from "@/components/ui/arrow";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Frames at three depths (layer 0 front, 1 and 2 drift up or down as the strip moves). */
const FRAMES: { k: ImageKey; w: number; h: number; y: number; layer: 0 | 1 | 2; cap: string }[] = [
  { k: "bridal", w: 26, h: 62, y: 18, layer: 0, cap: "Pastel lehenga bride" },
  { k: "lipstick2", w: 16, h: 36, y: 8, layer: 1, cap: "Deep red lip" },
  { k: "mehndi2", w: 18, h: 30, y: 58, layer: 2, cap: "Fine mehndi" },
  { k: "party3", w: 22, h: 54, y: 24, layer: 0, cap: "Evening smoky" },
  { k: "sari", w: 15, h: 40, y: 50, layer: 1, cap: "Red and gold sari" },
  { k: "nails2", w: 14, h: 28, y: 12, layer: 2, cap: "Jewelled nail art" },
  { k: "haircolor", w: 24, h: 58, y: 22, layer: 0, cap: "Honey balayage" },
  { k: "jewel2", w: 15, h: 32, y: 60, layer: 1, cap: "Gold detail" },
  { k: "bridalRed2", w: 30, h: 56, y: 16, layer: 0, cap: "Barat red" },
  { k: "skin2", w: 16, h: 38, y: 52, layer: 2, cap: "Luminous skin" },
  { k: "hairSideBraid", w: 18, h: 44, y: 10, layer: 1, cap: "Pearl side braid" },
  { k: "bridal4", w: 24, h: 62, y: 20, layer: 0, cap: "Nath and gold" },
];
/** Depth: layers drift vertically at different rates while the strip moves (no overlapping frames). */
const DRIFT = [0, -14, 12];

/** Scene 7: lookbook. Vertical scroll drives a horizontal strip (pinned about 1.5 screens), no wheel hijack.
 *  Reduced motion: a native, keyboard-reachable swipe row with previous/next buttons. */
export function LookbookSection() {
  const ref = useRef<HTMLElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const quality = useQuality();
  const [count, setCount] = useState(1);

  useGSAP(
    () => {
      if (!quality || quality === "static") return;
      const root = ref.current!;
      const track = root.querySelector<HTMLElement>("[data-track]")!;
      const dist = () => track.scrollWidth - window.innerWidth;
      const capture = new URLSearchParams(location.search).has("capture");
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root.querySelector("[data-stage]"),
          start: "top top",
          end: () => `+=${Math.min(dist(), window.innerHeight * 1.5)}`,
          pin: true,
          scrub: capture ? true : 0.6,
          invalidateOnRefresh: true,
          onUpdate: (s) => {
            gsap.set("[data-lb-bar]", { scaleX: s.progress });
            const n = Math.min(FRAMES.length, 1 + Math.floor(s.progress * FRAMES.length));
            setCount((c) => (c === n ? c : n));
          },
        },
      });
      tl.to(track, { x: () => -dist(), duration: 1 }, 0);
      gsap.utils.toArray<HTMLElement>("[data-lb]", root).forEach((el) => {
        const layer = Number(el.dataset.layer);
        if (layer) tl.fromTo(el, { yPercent: -DRIFT[layer] / 2 }, { yPercent: DRIFT[layer] / 2, duration: 1 }, 0);
        // reveal each frame as it enters from the right
        const inner = el.querySelector("[data-lb-img]");
        gsap.fromTo(inner, { clipPath: "inset(0% 0% 0% 100%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "power2.out", scrollTrigger: { trigger: el, containerAnimation: tl, start: "left 95%", end: "left 60%", scrub: true } });
      });
    },
    { scope: ref, dependencies: [quality], revertOnUpdate: true },
  );

  const header = (
    <div className="container-x pointer-events-none relative z-10 flex items-end justify-between pt-24 md:pt-28">
      <div>
        <p className="eyebrow text-gold">Lookbook</p>
        <h2 id="lookbook-title" data-chapter-heading className="font-display mt-4 text-[clamp(2.2rem,4.4vw,4.2rem)] font-light leading-[1]">
          From mehndi to walima, <em className="text-gold">in motion</em>.
        </h2>
      </div>
      <Link href="/gallery" className="btn btn-ghost pointer-events-auto hidden md:inline-flex">
        Full gallery <Arrow />
      </Link>
    </div>
  );

  if (quality === "static") {
    const by = (d: number) => row.current?.scrollBy({ left: d * row.current.clientWidth * 0.8 });
    return (
      <section ref={ref} id="lookbook" data-chapter="lookbook" className="tone-dark relative bg-ink pb-24" aria-labelledby="lookbook-title">
        {header}
        <div ref={row} tabIndex={0} role="region" aria-label="Lookbook photos" className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[clamp(1.25rem,4vw,3.5rem)]">
          {FRAMES.map((f) => {
            const p = img(f.k, "sm");
            return (
              <figure key={f.k} className="relative aspect-[3/4] w-[70%] shrink-0 snap-start md:w-[24%]">
                <Image src={p.srcSm} alt={p.alt} fill sizes="(min-width:768px) 24vw, 70vw" className="object-cover" />
              </figure>
            );
          })}
        </div>
        <div className="container-x mt-6 flex gap-3">
          <button className="btn btn-ghost" onClick={() => by(-1)}>Previous</button>
          <button className="btn btn-ghost" onClick={() => by(1)}>Next</button>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} id="lookbook" data-chapter="lookbook" className="tone-dark relative bg-ink" style={{ background: "linear-gradient(#3b0a1f, #14040f 30vh)" }} aria-labelledby="lookbook-title">
      <div data-stage className="relative h-[100svh] min-h-[620px] overflow-hidden">
        {header}
        <div data-track className="absolute inset-y-0 left-0 flex h-full items-stretch pl-[clamp(1.25rem,4vw,3.5rem)] pr-[12vw] pt-[30svh] md:pt-[26svh]" style={{ width: "max-content" }}>
          {FRAMES.map((f, i) => {
            const p = img(f.k, "sm");
            return (
              <figure key={f.k + i} data-lb data-layer={f.layer} className="relative mr-[3vw] w-[min(calc(var(--w)*2.4vw),72vw)] shrink-0 md:w-[calc(var(--w)*1vw)]" style={{ "--w": f.w } as React.CSSProperties}>
                <div data-lb-img className="relative overflow-hidden rounded-[2px]" style={{ height: `${f.h * 0.9}svh`, marginTop: `${f.y * 0.35}svh` }}>
                  <Image src={p.srcSm} alt={p.alt} fill sizes="(min-width:768px) 26vw, 60vw" className="object-cover" />
                </div>
                <figcaption className="eyebrow mt-3 !text-[0.6rem] text-blush/80">{f.cap}</figcaption>
              </figure>
            );
          })}
        </div>
        <div className="container-x absolute inset-x-0 bottom-6 z-10 flex items-center gap-6">
          <span className="pin-counter text-xs text-gold">{String(count).padStart(2, "0")} / {FRAMES.length}</span>
          <span className="h-px flex-1 bg-ivory/15" aria-hidden>
            <span data-lb-bar className="block h-px origin-left scale-x-0 bg-gold" />
          </span>
          <Link href="/gallery" className="eyebrow text-gold md:hidden">Gallery</Link>
        </div>
      </div>
    </section>
  );
}
