"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { nav, whatsappLink } from "@/lib/site";
import { useLenis } from "@/components/providers/smooth-scroll";
import { chapters, chapterStore, type ChapterId } from "@/lib/motion/chapters";
import { goToChapter } from "@/lib/motion/go-to-chapter";

/** Floating pill: logo, Menu, Book. Transparent over the hero, burgundy glass once scrolled. Never hides. */
export function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [cur, setCur] = useState<ChapterId>(chapterStore.get());
  const pathname = usePathname();
  const home = pathname === "/";
  const lenis = useLenis();
  const menuRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => chapterStore.subscribe(setCur), []);

  useEffect(() => {
    let last = false;
    const onScroll = () => {
      const s = window.scrollY > 40;
      if (s !== last) setSolid((last = s));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    const el = menuRef.current;
    if (!el || !open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    el.querySelector<HTMLElement>("a,button")?.focus();
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.fromTo(el, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.8, ease: "expo.out" });
      gsap.fromTo(el.querySelectorAll("[data-item]"), { yPercent: 100 }, { yPercent: 0, stagger: 0.04, duration: 0.9, ease: "expo.out", delay: 0.1 });
    }
    return () => window.removeEventListener("keydown", onKey);
  }, [open, lenis]);

  const jump = (id: ChapterId) => {
    setOpen(false);
    // let the menu close and Lenis restart before scrolling
    requestAnimationFrame(() => goToChapter(id, lenis));
  };

  return (
    <>
      <a href="#main" className="sr-only-focusable fixed left-4 top-4 z-[70] rounded bg-gold px-3 py-2 text-ink">
        Skip to content
      </a>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-5">
        <div
          className={`pointer-events-auto mx-auto flex h-[60px] max-w-[1440px] items-center justify-between rounded-full pl-4 pr-2 text-ivory transition-[background-color,box-shadow,backdrop-filter] duration-700 ease-[cubic-bezier(.16,1,.3,1)] md:h-[64px] md:pl-6 ${
            (solid || open) ? "bg-burgundy/80 shadow-[0_10px_40px_-12px_rgba(0,0,0,.5)] backdrop-blur-xl" : "bg-transparent"
          }`}
        >
          <Link href="/" className="flex items-center gap-3" aria-label="Amna Beauty Salon, home">
            <Image src="/brand/mark-96.webp" alt="" width={33} height={48} className="h-8 w-auto md:h-9" priority data-brand-mark />
            <span className="leading-none">
              <span className="font-display block text-[1.25rem] tracking-[0.32em] md:text-[1.35rem]">AMNA</span>
              <span className="eyebrow block pt-1 !text-[0.52rem] !tracking-[0.42em] text-gold">Beauty Salon</span>
            </span>
          </Link>
          <div className="flex items-center gap-2 md:gap-3">
            <button
              ref={btnRef}
              className="eyebrow flex h-11 items-center gap-3 rounded-full px-4 hover:text-gold"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? "Close" : "Menu"}
              <span className="relative block h-3 w-6" aria-hidden>
                <span className={`absolute left-0 right-0 top-0 h-px bg-current transition-transform duration-500 ${open ? "translate-y-1.5 rotate-45" : ""}`} />
                <span className={`absolute bottom-0 left-0 right-0 h-px bg-current transition-transform duration-500 ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
              </span>
            </button>
            <Link href={home ? "#book" : "/book"} onClick={(e) => { if (home) { e.preventDefault(); jump("book"); } }} className="btn btn-gold !px-5 !py-3 md:!px-6">
              Book
            </Link>
          </div>
        </div>
      </header>
      {open && (
        <div ref={menuRef} id="site-menu" role="dialog" aria-modal="true" aria-label="Site menu" className="chapter-wine fixed inset-0 z-40 overflow-y-auto px-6 pb-10 pt-28 md:px-14 md:pt-36">
          <div className="mx-auto grid max-w-[1440px] gap-14 md:grid-cols-12">
            {home && (
              <nav aria-label="Chapters" className="md:col-span-6">
                <p className="eyebrow mb-5 text-gold">On this page</p>
                <ul className="space-y-1">
                  {chapters.map((c, i) => (
                    <li key={c.id} className="overflow-hidden">
                      <button data-item onClick={() => jump(c.id)} aria-current={c.id === cur ? "step" : undefined} className={`font-display flex items-baseline gap-4 text-left text-[2.4rem] leading-[1.15] md:text-[3.2rem] ${c.id === cur ? "text-gold" : "hover:text-gold-soft"}`}>
                        <span className="pin-counter text-xs text-gold/80">{String(i + 1).padStart(2, "0")}</span>
                        {c.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
            <nav aria-label="Pages" className={home ? "md:col-span-5 md:col-start-8" : "md:col-span-8"}>
              <p className="eyebrow mb-5 text-gold">Pages</p>
              <ul className="space-y-1">
                {[{ href: "/", label: "Home" }, ...nav].map((n) => (
                  <li key={n.href} className="overflow-hidden">
                    <Link data-item href={n.href} className={`font-display block leading-[1.2] ${home ? "text-[1.9rem]" : "text-[2.6rem] md:text-[3.2rem]"} hover:text-gold-soft`}>
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-12 space-y-4 text-sm text-blush">
                <a className="btn btn-gold w-full justify-center md:w-auto" href={whatsappLink("Hello Amna, I'd like to book an appointment.")} target="_blank" rel="noopener">
                  WhatsApp us
                </a>
                <p className="opacity-70">Gulberg, Lahore · by appointment</p>
              </div>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
