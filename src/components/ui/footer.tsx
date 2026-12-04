"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { nav, site, whatsappLink } from "@/lib/site";
import { services } from "@/lib/services";

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from("[data-letter]", {
        yPercent: 60,
        opacity: 0,
        stagger: 0.06,
        duration: 1.4,
        ease: "expo.out",
        scrollTrigger: { trigger: "[data-word]", start: "top 95%", once: true },
      });
    },
    { scope: ref },
  );
  return (
    <footer ref={ref} className="chapter-ink relative z-10 overflow-hidden pt-24">
      <div className="container-x grid gap-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <Image src="/brand/mark-192.webp" alt="Amna scissors and brush mark" width={131} height={192} className="h-24 w-auto" />
          <p className="font-display mt-8 max-w-sm text-3xl leading-tight">
            A bridal and beauty atelier in {site.city}. <em className="text-gold">By appointment.</em>
          </p>
          <a href={whatsappLink("Hello Amna, I'd like to book an appointment.")} target="_blank" rel="noopener" className="btn btn-gold mt-8">
            Message on WhatsApp
          </a>
        </div>
        <div className="grid grid-cols-2 gap-10 text-sm md:col-span-7 md:grid-cols-3">
          <div>
            <p className="eyebrow mb-5 text-gold">Studio</p>
            <ul className="space-y-3 text-blush">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link className="hover:text-ivory" href={n.href}>
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link className="hover:text-ivory" href="/credits">
                  Photo credits
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-5 text-gold">Services</p>
            <ul className="space-y-3 text-blush">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link className="hover:text-ivory" href={`/services/${s.slug}`}>
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-2 md:col-span-1">
            <p className="eyebrow mb-5 text-gold">Visit</p>
            <address className="space-y-3 not-italic text-blush">
              <p>Gulberg III, {site.city}</p>
              {site.hours.map((h) => (
                <p key={h.days}>
                  {h.days}
                  <br />
                  <span className="text-ivory">{h.time}</span>
                </p>
              ))}
              <p className="pt-2 text-xs text-mute">Demo website: contact details and prices are placeholders.</p>
            </address>
          </div>
        </div>
      </div>
      <div data-word className="font-display pointer-events-none mt-20 flex select-none justify-center overflow-hidden leading-[0.78] text-[27vw] tracking-[0.04em] text-wine" aria-hidden>
        {"AMNA".split("").map((l, i) => (
          <span key={i} data-letter className="inline-block">
            {l}
          </span>
        ))}
      </div>
      <div className="container-x flex flex-col gap-2 border-t border-ivory/10 py-6 text-xs text-mute md:flex-row md:justify-between">
        <p>© {new Date().getFullYear()} {site.name}. Portfolio concept.</p>
        <p>Photography via Unsplash · Film via Mixkit</p>
      </div>
    </footer>
  );
}
