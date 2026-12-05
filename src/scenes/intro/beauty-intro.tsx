"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { hasWebGL } from "@/lib/webgl";
import { detectQuality } from "@/lib/motion/quality";
import { glActivity } from "@/lib/motion/gl-activity";
import { BEATS, introState } from "./intro-config";
import { BrandLogoReveal } from "./brand-logo-reveal";
import { WelcomeText } from "./welcome-text";
import { logoToHeader } from "./intro-transition";

const IntroView = dynamic(() => import("./intro-view"), { ssr: false });

type Props = {
  /** Called as the curtain starts to lift: the homepage takes over from here. */
  onHandOver: () => void;
  /** Called once the overlay has fully gone. */
  onClose: () => void;
};

type CaptureWindow = Window & { __introSeek?: (t: number) => void };

/** "The Magic Brush & Glitter Glow": velvet opening, one rose-gold brush on one arc with a glitter trail,
 *  the AMNA mark revealed in gold, a quiet welcome, then a soft hand-off to the homepage. About 4 s.
 *  Draws its 3D on the site's shared canvas, which is lifted above the curtain only while the intro runs. */
export function BeautyIntro({ onHandOver, onClose }: Props) {
  const [webgl] = useState(() => hasWebGL());
  const [mobile] = useState(() => window.matchMedia("(max-width: 767px)").matches);
  const [detail] = useState(() => (detectQuality() === "high" ? 1 : 0.55));
  const [ready, setReady] = useState(!webgl);
  const curtain = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const logo = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLDivElement>(null);
  const skipBtn = useRef<HTMLButtonElement>(null);
  const time = useRef(0);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const handed = useRef(false);
  const closed = useRef(false);

  const handOver = useCallback(() => {
    if (handed.current) return;
    handed.current = true;
    introState.covering = false;
    onHandOver();
  }, [onHandOver]);

  const close = useCallback(() => {
    if (closed.current) return;
    closed.current = true;
    handOver();
    delete document.documentElement.dataset.intro;
    onClose();
  }, [handOver, onClose]);

  // lift the shared canvas above the curtain and keep it rendering while the intro runs
  useEffect(() => {
    const html = document.documentElement;
    html.dataset.intro = "1";
    delete html.dataset.introPending;
    introState.covering = webgl;
    const release = webgl ? glActivity.acquire() : null;
    return () => {
      release?.();
      introState.covering = false;
      delete html.dataset.intro;
    };
  }, [webgl]);

  // never wait on a slow GPU: start the DOM beats anyway after a moment
  useEffect(() => {
    if (ready) return;
    const id = window.setTimeout(() => setReady(true), 2500);
    return () => window.clearTimeout(id);
  }, [ready]);

  useEffect(() => {
    if (!ready) return;
    const q = (s: string) => content.current!.querySelector<HTMLElement>(s)!;
    const [glow, sweep, name, welcome] = [q("[data-intro-glow]"), q("[data-intro-sweep]"), q("[data-intro-name]"), q("[data-intro-welcome]")];
    const lg = logo.current!;
    // without WebGL there is no brush: the same reveal, a little sooner
    const o = webgl ? 0 : -1.2;
    const t = gsap.timeline();
    // measured before any transform is applied (header is fixed, so its mark does not move)
    const flip = logoToHeader(lg, 0.7);
    t.to(time, { current: BEATS.end, duration: BEATS.end, ease: "none" }, 0);
    t.fromTo(glow, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.9, ease: "power2.out" }, BEATS.logoIn - 0.1 + o);
    t.fromTo(lg, { opacity: 0, scale: 0.92, filter: "blur(8px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1, ease: "power3.out" }, BEATS.logoIn + o);
    t.to(sweep, { backgroundPosition: "0% 0", duration: 0.9, ease: "power2.inOut" }, BEATS.logoIn + 0.55 + o);
    t.fromTo(name, { opacity: 0, y: 6, letterSpacing: "0.9em", marginRight: "-0.9em" }, { opacity: 1, y: 0, letterSpacing: "0.62em", marginRight: "-0.62em", duration: 0.8, ease: "power3.out" }, BEATS.textIn + o);
    t.fromTo(welcome, { opacity: 0 }, { opacity: 1, duration: 0.55, ease: "power1.out" }, BEATS.textIn + 0.25 + o);
    // hand-off
    const ex = BEATS.exit + o;
    t.to([name, welcome], { opacity: 0, duration: 0.35, ease: "power1.in" }, ex);
    t.to(glow, { opacity: 0, duration: 0.5 }, ex);
    t.add(flip, ex);
    // the homepage takes over once the brush has nearly left; the curtain lifts as a slow dissolve
    t.call(handOver, [], ex + 0.35);
    t.to(curtain.current, { opacity: 0, duration: 0.6, ease: "power2.inOut" }, ex + 0.2);
    t.to(skipBtn.current, { opacity: 0, duration: 0.3 }, ex);
    t.call(close, [], BEATS.end + 0.15 + o);
    tl.current = t;

    if (new URLSearchParams(location.search).has("capture")) {
      t.pause();
      (window as CaptureWindow).__introSeek = (s) => void t.seek(s, false);
    }
    return () => {
      t.kill();
      delete (window as CaptureWindow).__introSeek;
    };
  }, [ready, webgl, handOver, close]);

  const skip = useCallback(() => {
    if (closed.current) return;
    tl.current?.kill();
    handOver();
    gsap.to([curtain.current, content.current], { opacity: 0, duration: 0.45, ease: "power2.out", onComplete: close });
  }, [handOver, close]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === "Escape" && skip();
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [skip]);

  return createPortal(
    <>
      {/* velvet curtain under the lifted canvas */}
      <div
        ref={curtain}
        className="fixed inset-0 z-[80]"
        style={{ background: "radial-gradient(90% 70% at 50% 44%, #5a1426 0%, #3d0b19 48%, #1d0510 100%)" }}
        aria-hidden
      >
        {webgl && <IntroView time={time} mobile={mobile} detail={detail} onReady={() => setReady(true)} />}
      </div>
      {/* logo, welcome and skip above the canvas */}
      <div ref={content} className="pointer-events-none fixed inset-0 z-[82] flex flex-col items-center justify-center pb-[12svh]" role="dialog" aria-label="Welcome to Amna Beauty Salon">
        <BrandLogoReveal ref={logo} />
        <WelcomeText ref={text} />
        <button
          ref={skipBtn}
          onClick={skip}
          className="eyebrow pointer-events-auto absolute bottom-6 right-5 rounded-full px-4 py-3 text-champagne/60 transition-colors hover:text-champagne focus-visible:text-champagne md:bottom-8 md:right-8"
        >
          Skip intro
        </button>
      </div>
    </>,
    document.body,
  );
}
