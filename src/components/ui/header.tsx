"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { nav, whatsappLink } from "@/lib/site";
import { useLenis } from "@/components/providers/smooth-scroll";

export function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const pathname = usePathname();
  const lenis = useLenis();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 40);
      if (y > 200 && y > last + 4) setHidden(true);
      else if (y < last - 4 || y < 200) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    const el = menuRef.current;
    if (!el) return;
    if (open) {
      gsap.fromTo(el, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.8, ease: "expo.out" });
      gsap.fromTo(el.querySelectorAll("[data-item]"), { yPercent: 100 }, { yPercent: 0, stagger: 0.05, duration: 0.9, ease: "expo.out", delay: 0.1 });
    }
  }, [open, lenis]);

  return (
    <>
      <a href="#main" className="sr-only-focusable fixed left-4 top-4 z-[70] rounded bg-gold px-3 py-2 text-ink">
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,backdrop-filter] duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${solid && !open ? "bg-ink/70 backdrop-blur-xl" : "bg-transparent"}`}
      >
        <div className="container-x flex h-[72px] items-center justify-between text-ivory">
          <Link href="/" className="group flex items-center gap-3" aria-label="Amna Beauty Salon, home">
            <Image src="/brand/mark-96.webp" alt="" width={33} height={48} className="h-9 w-auto" priority />
            <span className="leading-none">
              <span className="font-display block text-[1.35rem] tracking-[0.32em]">AMNA</span>
              <span className="eyebrow block pt-1 !text-[0.55rem] !tracking-[0.42em] text-gold">Beauty Salon</span>
            </span>
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
            {nav.slice(0, 4).map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`eyebrow relative py-2 transition-colors hover:text-gold ${pathname.startsWith(n.href) ? "text-gold" : ""}`}
              >
                {n.label}
              </Link>
            ))}
            <Link href="/book" className="btn btn-gold !py-3">
              Book a visit
            </Link>
          </nav>
          <button
            className="eyebrow flex items-center gap-3 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "Close" : "Menu"}
            <span className="relative block h-3 w-6" aria-hidden>
              <span className={`absolute left-0 right-0 top-0 h-px bg-current transition-transform duration-500 ${open ? "translate-y-1.5 rotate-45" : ""}`} />
              <span className={`absolute bottom-0 left-0 right-0 h-px bg-current transition-transform duration-500 ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </header>
      {open && (
        <div ref={menuRef} id="mobile-menu" className="chapter-wine fixed inset-0 z-40 flex flex-col justify-between px-6 pb-10 pt-28 md:hidden">
          <nav aria-label="Mobile">
            <ul className="space-y-2">
              {[{ href: "/", label: "Home" }, ...nav].map((n) => (
                <li key={n.href} className="overflow-hidden">
                  <Link data-item href={n.href} className="font-display block text-[2.8rem] leading-[1.1]">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-4 text-sm text-blush">
            <a className="btn btn-gold w-full justify-center" href={whatsappLink("Hello Amna, I'd like to book an appointment.")} target="_blank" rel="noopener">
              WhatsApp us
            </a>
            <p className="text-center opacity-70">Gulberg, Lahore · by appointment</p>
          </div>
        </div>
      )}
    </>
  );
}
