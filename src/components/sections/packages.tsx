"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { img, type ImageKey } from "@/lib/images";
import { formatPKR } from "@/lib/services";
import { Reveal } from "@/components/ui/reveal";
import { Arrow } from "@/components/ui/arrow";

const packs: { name: string; price: number; image: ImageKey; items: string[]; href: string; featured?: boolean }[] = [
  { name: "Glow Ritual", price: 14500, image: "facial2", items: ["Signature glow facial", "Brow shaping", "Blow-dry"], href: "/services/facials-skin" },
  { name: "Signature Bride", price: 85000, image: "bridal4", items: ["Consultation and full trial", "Barat makeup and hairstyling", "Dupatta and jewellery setting", "Touch-up kit"], href: "/services/bridal-makeup", featured: true },
  { name: "Mehndi Night", price: 32000, image: "mehndi", items: ["Bridal mehndi, hands", "Mehndi glam makeup", "Hair styling"], href: "/services/mehndi" },
];

function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(ref.current, { rotateY: x * 8, rotateX: -y * 8, duration: 0.6, ease: "power3.out", transformPerspective: 900 });
  };
  const leave = () => ref.current && gsap.to(ref.current, { rotateX: 0, rotateY: 0, duration: 1, ease: "power3.out" });
  return (
    <div ref={ref} onPointerMove={move} onPointerLeave={leave} className={className} style={{ transformStyle: "preserve-3d" }}>
      {children}
    </div>
  );
}

export function Packages() {
  return (
    <section className="chapter-light py-28 md:py-40" aria-labelledby="packages-title">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-wine">Packages</p>
            <Reveal className="font-display mt-5 text-[clamp(2.4rem,4.4vw,4.2rem)] font-light leading-[1]">
              Made for the moments <em>that matter.</em>
            </Reveal>
          </div>
          <Link href="/services" className="eyebrow flex items-center gap-2 text-wine">
            Full price list <Arrow />
          </Link>
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {packs.map((p) => {
            const im = img(p.image, "sm");
            return (
              <TiltCard key={p.name} className={`group relative flex flex-col overflow-hidden ${p.featured ? "bg-wine text-ivory md:-mt-8 md:mb-8" : "bg-paper"}`}>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={im.srcSm} alt={im.alt} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105" />
                  {p.featured && <span className="eyebrow absolute left-4 top-4 rounded-full bg-gold px-3 py-1.5 text-ink">Most booked</span>}
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <p className="font-display text-3xl">{p.name}</p>
                  <p className={`mt-1 text-sm ${p.featured ? "text-gold" : "text-wine"}`}>{formatPKR(p.price)}</p>
                  <ul className={`mt-6 flex-1 space-y-2 text-sm ${p.featured ? "text-blush" : "text-ink/70"}`}>
                    {p.items.map((it) => (
                      <li key={it} className="flex gap-3">
                        <span className="text-gold">✦</span>
                        {it}
                      </li>
                    ))}
                  </ul>
                  <Link href={p.href} className={`btn mt-8 justify-center ${p.featured ? "btn-gold" : "btn-ink"}`}>
                    Details <Arrow />
                  </Link>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
