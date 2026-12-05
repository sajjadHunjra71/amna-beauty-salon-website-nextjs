"use client";

import Image, { getImageProps } from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Intro, INTRO_DONE } from "@/components/ui/intro";
import { Magnetic } from "@/components/ui/magnetic";
import { Arrow } from "@/components/ui/arrow";
import { img, type ImageKey } from "@/lib/images";
import { useQuality } from "@/lib/motion/quality";
import { useGLActive } from "@/lib/motion/use-gl-active";
import { goToChapter } from "@/lib/motion/go-to-chapter";
import { useLenis } from "@/components/providers/smooth-scroll";
import type { ChapterId } from "@/lib/motion/chapters";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const KitView = dynamic(() => import("./kit-view"), { ssr: false });

type Box = { l: number; t: number; w: number; h: number };
type Frame = { key: string; label: string; note: string; image: ImageKey; chapter?: ChapterId; href?: string; d: Box; m: Box };

/** Scene 2 contact sheet: one composition of offset frames, names set on the image edge. */
const FRAMES: Frame[] = [
  { key: "makeup", label: "Makeup", note: "Bridal, party, editorial", image: "hero", chapter: "makeup", d: { l: 5, t: 15, w: 31, h: 72 }, m: { l: 5, t: 13, w: 56, h: 46 } },
  { key: "hair", label: "Hair", note: "Colour, cuts, styling", image: "haircolor", href: "/services/hair-colour", d: { l: 39, t: 31, w: 21, h: 47 }, m: { l: 65, t: 20, w: 30, h: 25 } },
  { key: "nails", label: "Nails", note: "Gel, chrome, nail art", image: "nails", chapter: "nails", d: { l: 63, t: 13, w: 16, h: 36 }, m: { l: 65, t: 49, w: 30, h: 20 } },
  { key: "skin", label: "Skin", note: "Facials, skin prep", image: "skin", chapter: "skin", d: { l: 63, t: 54, w: 31, h: 33 }, m: { l: 5, t: 64, w: 56, h: 21 } },
];

const boxStyle = (b: Box) => ({ left: `${b.l}%`, top: `${b.t}%`, width: `${b.w}%`, height: `${b.h}%` });

const POSTER_ALT = "Makeup brushes with gold ferrules, an open eyeshadow palette, a blush compact, a sponge and a powder puff in warm light";

/** Rendered still of the kit (our own scene): LCP image, no-WebGL and reduced-motion view. Art-directed per breakpoint. */
function KitPoster({ hidden }: { hidden: boolean }) {
  const common = { alt: POSTER_ALT, fill: true, priority: true, sizes: "100vw" } as const;
  const { props: d } = getImageProps({ ...common, src: "/media/kit-poster.webp" });
  const { props: m } = getImageProps({ ...common, src: "/media/kit-poster-m.webp" });
  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={d.srcSet ?? d.src} sizes="100vw" />
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <img {...m} className={`object-cover object-top transition-opacity duration-500 ${hidden ? "opacity-0" : ""}`} />
    </picture>
  );
}

export function KitSection() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const intro = useRef(0);
  const progress = useRef(0);
  const quality = useQuality();
  const [mobile, setMobile] = useState(false);
  const [glReady, setGlReady] = useState(false);
  const lenis = useLenis();
  const live = quality === "high" || quality === "low";
  const portrait = img("hero");
  useGLActive(section, live);

  useEffect(() => {
    setMobile(window.matchMedia("(max-width: 767px)").matches);
    if (new URLSearchParams(location.search).has("capture")) {
      const w = window as unknown as { __capture?: boolean; __kitIntro?: (v: number) => void };
      w.__capture = true;
      w.__kitIntro = (v) => void (intro.current = v);
    }
  }, []);

  // opener: starts as the logo film wipes away (or at once), at most 1.5 s
  useEffect(() => {
    if (!live || !glReady || new URLSearchParams(location.search).has("capture")) return;
    const run = () => gsap.to(intro, { current: 1, duration: 1.5, ease: "power2.out" });
    if ((window as unknown as { __amnaIntroDone?: boolean }).__amnaIntroDone) {
      const t = run();
      return () => void t.kill();
    }
    let tw: gsap.core.Tween | null = null;
    const on = () => (tw = run());
    window.addEventListener(INTRO_DONE, on, { once: true });
    return () => {
      window.removeEventListener(INTRO_DONE, on);
      tw?.kill();
    };
  }, [live, glReady]);

  useGSAP(
    () => {
      if (!quality || quality === "static") return;
      const st = stage.current!;
      const main = st.querySelector<HTMLElement>("[data-sheet-main]")!;
      const target = st.querySelector<HTMLElement>('[data-frame="makeup"]')!;
      const inset = () => {
        const a = st.getBoundingClientRect();
        const b = target.getBoundingClientRect();
        return `inset(${b.top - a.top}px ${a.right - b.right}px ${a.bottom - b.bottom}px ${b.left - a.left}px round 2px)`;
      };
      const proxy = { p: 0 };
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: st,
          start: "top top",
          end: "+=160%",
          pin: true,
          scrub: new URLSearchParams(location.search).has("capture") ? true : 0.6,
          invalidateOnRefresh: true,
          onUpdate: (s) => gsap.set("[data-kit-bar]", { scaleX: s.progress }),
        },
      });
      tl.to(proxy, { p: 1, duration: 0.55, onUpdate: () => void (progress.current = proxy.p) }, 0)
        .to("[data-kit-copy]", { autoAlpha: 0, y: -40, duration: 0.18 }, 0.04)
        .to("[data-kit-cue]", { autoAlpha: 0, duration: 0.05 }, 0)
        .fromTo(main, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.004 }, 0.56)
        // DOM photo now covers the view: retire the WebGL portrait (p > 1)
        .to(proxy, { p: 2, duration: 0.005, onUpdate: () => void (progress.current = proxy.p) }, 0.575)
        .fromTo(main, { clipPath: "inset(0px 0px 0px 0px round 0px)" }, { clipPath: inset, duration: 0.27, ease: "power2.inOut" }, 0.58)
        .fromTo(main.querySelector("img"), { scale: 1 }, { scale: 1.06, duration: 0.27, ease: "power2.inOut" }, 0.58)
        .fromTo("[data-frame-img]", { clipPath: "inset(100% 0% 0% 0%)", y: 60 }, { clipPath: "inset(0% 0% 0% 0%)", y: 0, duration: 0.22, stagger: 0.04, ease: "power3.out" }, 0.66)
        .fromTo("[data-frame-label], [data-sheet-title]", { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.12, stagger: 0.03 }, 0.78)
        .set("[data-sheet]", { pointerEvents: "auto" }, 0.8)
        .to({}, { duration: 0.1 });
    },
    { scope: section, dependencies: [quality], revertOnUpdate: true },
  );

  const staticMode = quality === "static";
  const onFrame = (f: Frame) => (e: React.MouseEvent) => {
    if (!f.chapter) return;
    e.preventDefault();
    goToChapter(f.chapter, lenis);
  };

  const sheet = (
    <div data-sheet className={`${staticMode ? "relative h-[100svh] min-h-[620px]" : "pointer-events-none absolute inset-0 z-20"}`} aria-label="Four crafts">
      {!staticMode && (
        <div data-sheet-main className="invisible absolute inset-0">
          <Image src={portrait.srcLg} alt={portrait.alt} fill sizes="100vw" className="object-cover object-[50%_25%]" placeholder="blur" blurDataURL={portrait.blur} />
        </div>
      )}
      <h2 data-sheet-title data-chapter-heading className="font-display absolute bottom-[4%] left-[5%] text-[1.7rem] font-light leading-[1] md:bottom-auto md:left-[39%] md:top-[13%] md:text-[clamp(2.2rem,3.6vw,3.6rem)]">
        Four crafts, <br className="hidden md:block" />
        <em className="text-gold">one</em> atelier.
      </h2>
      {FRAMES.map((f) => {
        const p = img(f.image, "sm");
        return (
          <Link
            key={f.key}
            href={f.chapter ? `#${f.chapter}` : f.href!}
            onClick={onFrame(f)}
            data-frame={f.key}
            className="group absolute block [--b:0]"
            style={boxStyle(mobile ? f.m : f.d)}
          >
            {(f.key !== "makeup" || staticMode) && (
              <span data-frame-img className="absolute inset-0 overflow-hidden rounded-[2px]">
                <Image src={p.srcSm} alt={p.alt} fill sizes="(min-width:768px) 30vw, 50vw" className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]" />
              </span>
            )}
            <span data-frame-label className="absolute -bottom-[0.55em] left-[6%] block leading-none">
              <span className="font-display block text-[clamp(1.6rem,3.4vw,3.4rem)] italic drop-shadow-[0_2px_14px_rgba(20,4,15,.6)]">{f.label}</span>
              <span className="eyebrow mt-3 hidden !text-[0.6rem] text-gold md:block">{f.note}</span>
            </span>
          </Link>
        );
      })}
    </div>
  );

  return (
    <section ref={section} id="kit" data-chapter="kit" data-gl-bg="#14040f" className="tone-dark relative" aria-labelledby="hero-title">
      <Intro />
      <div ref={stage} className="relative h-[100svh] min-h-[620px] overflow-hidden">
        {/* static composition: LCP image and the no-WebGL / reduced-motion view */}
        <KitPoster hidden={glReady} />
        {live && <KitView intro={intro} progress={progress} mobile={mobile} detail={quality === "high" ? 1 : 0.5} portrait={{ src: portrait.srcLg, size: [portrait.width, portrait.height] }} onReady={() => setGlReady(true)} />}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent md:bg-gradient-to-r md:from-ink/85 md:via-ink/10 md:to-transparent" data-kit-copy />

        <div data-kit-copy className="container-x relative z-10 flex h-full flex-col justify-end pb-16 md:justify-center md:pb-0">
          <h1 id="hero-title" className="font-display max-w-[13ch] text-[clamp(3rem,8vw,8.2rem)] font-light leading-[0.92]">
            <span className="eyebrow mb-6 block !leading-normal text-gold">Bridal makeup &amp; beauty studio · Gulberg, Lahore</span>
            The art of <em className="text-gold">your</em> most beautiful day.
          </h1>
          <p className="mt-7 max-w-md text-[1.02rem] leading-relaxed text-blush">
            Bridal and party makeup, hair, skin and nails in a private studio. Every look is planned around your outfit, your skin and how you want to feel.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Magnetic>
              <Link href="/book" className="btn btn-gold">
                Book a consultation <Arrow />
              </Link>
            </Magnetic>
            <Link href="/bridal" className="btn btn-ghost">
              Bridal journey
            </Link>
          </div>
        </div>

        {!staticMode && sheet}

        <div data-kit-cue className="absolute bottom-6 right-6 z-10 hidden items-center gap-3 text-xs text-blush md:flex lg:right-16">
          <span className="block h-10 w-px origin-top animate-pulse bg-gold" aria-hidden /> Scroll to open the kit
        </div>
        {!staticMode && (
          <div className="absolute inset-x-[5%] bottom-4 z-30 h-px bg-ivory/10" aria-hidden>
            <div data-kit-bar className="h-px origin-left scale-x-0 bg-gold" />
          </div>
        )}
      </div>
      {staticMode && sheet}
    </section>
  );
}
