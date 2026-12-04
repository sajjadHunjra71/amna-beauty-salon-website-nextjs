"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { img } from "@/lib/images";

const looks = [
  { key: "party2" as const, name: "Soft glam", note: "Dewy base, rose lids, a lip that lasts dinner." },
  { key: "party" as const, name: "Evening glam", note: "Sculpted skin, sharp liner, a deeper lip." },
];

/** Drag (or use the slider) to wipe between two looks. Two different models, labelled as looks, not before/after. */
export function LookSwitcher() {
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const a = img(looks[0].key);
  const b = img(looks[1].key);
  const setFrom = (clientX: number) => {
    if (!box.current) return;
    const r = box.current.getBoundingClientRect();
    setPos(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)));
  };
  const drag = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" || e.buttons === 1) setFrom(e.clientX);
  };
  return (
    <section className="chapter-paper relative py-28 md:py-40" aria-labelledby="looks-title">
      <div className="container-x grid gap-12 md:grid-cols-12 md:items-end">
        <div className="md:col-span-4">
          <p className="eyebrow text-wine">Party makeup</p>
          <h2 id="looks-title" className="font-display mt-5 text-[clamp(2.4rem,4.4vw,4.2rem)] font-light leading-[1]">
            From soft <em>to</em> statement.
          </h2>
          <p className="mt-6 max-w-sm leading-relaxed text-ink/70">
            Two of our most-booked looks. Drag across the frame to compare, then tell us where on the scale you want to be.
          </p>
          <dl className="mt-10 space-y-5">
            {looks.map((l, i) => (
              <div key={l.name} className={`border-l pl-4 transition-colors ${(i === 0 ? pos > 50 : pos <= 50) ? "border-wine" : "border-ink/15"}`}>
                <dt className="font-display text-2xl">{l.name}</dt>
                <dd className="text-sm text-ink/60">{l.note}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="md:col-span-8">
          <div
            ref={box}
            className="relative aspect-[4/5] cursor-ew-resize touch-pan-y select-none overflow-hidden md:aspect-[16/11]"
            onPointerDown={(e) => setFrom(e.clientX)}
            onPointerMove={drag}
          >
            <Image src={b.srcLg} alt={b.alt} fill sizes="(min-width:768px) 60vw, 100vw" className="object-cover object-[50%_30%]" />
            <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
              <Image src={a.srcLg} alt={a.alt} fill sizes="(min-width:768px) 60vw, 100vw" className="object-cover object-[50%_40%]" />
            </div>
            <div className="pointer-events-none absolute inset-y-0 w-px bg-ivory" style={{ left: `${pos}%` }}>
              <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/70 bg-ink/30 text-ivory backdrop-blur-md">
                ‹ ›
              </span>
            </div>
            <span className="eyebrow absolute left-4 top-4 rounded-full bg-ink/40 px-3 py-1.5 text-ivory backdrop-blur">{looks[0].name}</span>
            <span className="eyebrow absolute right-4 top-4 rounded-full bg-ink/40 px-3 py-1.5 text-ivory backdrop-blur">{looks[1].name}</span>
          </div>
          <label className="mt-4 block">
            <span className="sr-only">Compare looks</span>
            <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(+e.target.value)} className="w-full accent-[#3b0a1f]" />
          </label>
        </div>
      </div>
    </section>
  );
}
