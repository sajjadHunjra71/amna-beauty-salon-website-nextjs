"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { imageSources, img, type ImageKey } from "@/lib/images";

gsap.registerPlugin(Flip);

const filters: { id: string; label: string; keys: ImageKey[] }[] = [
  { id: "all", label: "All", keys: Object.keys(imageSources).filter((k) => !["interior2", "products", "products2", "tools"].includes(k)) as ImageKey[] },
  { id: "bridal", label: "Bridal", keys: ["bridalRed", "bridalRed2", "hero", "bridal", "bridal2", "bridal3", "bridal4", "sari", "jewel", "jewel2"] },
  { id: "makeup", label: "Makeup", keys: ["party", "party2", "party3", "lashes", "lipstick", "lipstick2"] },
  { id: "hair", label: "Hair", keys: ["hairUpdo", "hairSideBraid", "hairCurlsTikka", "hairLowBun", "hairBraidPearls", "hairWavesPins", "haircolor", "haircolor2", "haircut", "styling", "styling2"] },
  { id: "skin", label: "Skin & nails", keys: ["facial", "facial2", "facial3", "skin", "skin2", "manicure", "pedicure", "nails", "nails2", "mehndi", "mehndi2"] },
];

export function GalleryGrid() {
  const [f, setF] = useState("all");
  const [open, setOpen] = useState<ImageKey | null>(null);
  const grid = useRef<HTMLDivElement>(null);
  const state = useRef<Flip.FlipState | null>(null);
  const keys = filters.find((x) => x.id === f)!.keys;

  const choose = (id: string) => {
    if (grid.current) state.current = Flip.getState(grid.current.querySelectorAll("[data-tile]"));
    setF(id);
  };
  useEffect(() => {
    if (!state.current || !grid.current) return;
    Flip.from(state.current, { duration: 0.8, ease: "expo.out", absolute: true, onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.6 }), onLeave: (els) => gsap.to(els, { opacity: 0, duration: 0.3 }) });
    state.current = null;
  }, [f]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  const big = open ? img(open) : null;
  return (
    <section className="chapter-light py-20 md:py-28">
      <div className="container-x">
        <div className="no-scrollbar flex gap-2 overflow-x-auto" role="tablist" aria-label="Filter gallery">
          {filters.map((x) => (
            <button key={x.id} role="tab" aria-selected={f === x.id} onClick={() => choose(x.id)} className={`eyebrow whitespace-nowrap rounded-full border px-4 py-2.5 transition-colors ${f === x.id ? "border-ink bg-ink text-ivory" : "border-ink/20 hover:border-ink"}`}>
              {x.label}
            </button>
          ))}
        </div>
        <div ref={grid} className="mt-10 columns-2 gap-4 md:columns-3 lg:columns-4">
          {keys.map((k) => {
            const p = img(k, "sm");
            return (
              <button key={k} data-tile data-flip-id={k} onClick={() => setOpen(k)} className="group relative mb-4 block w-full overflow-hidden break-inside-avoid" aria-label={`Open: ${p.alt}`}>
                <Image src={p.srcSm} alt={p.alt} width={p.width} height={p.height} sizes="(min-width:1024px) 25vw, 50vw" className="h-auto w-full transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105" placeholder="blur" blurDataURL={p.blur} />
              </button>
            );
          })}
        </div>
      </div>
      {big && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/95 p-4 backdrop-blur" role="dialog" aria-modal aria-label={big.alt} onClick={() => setOpen(null)}>
          <Image src={big.srcLg} alt={big.alt} width={big.width} height={big.height} className="max-h-[88svh] w-auto object-contain" />
          <button className="eyebrow absolute right-6 top-6 text-ivory" onClick={() => setOpen(null)}>
            Close
          </button>
        </div>
      )}
    </section>
  );
}
