"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useLenis } from "@/components/providers/smooth-scroll";
import { BeautyIntro } from "@/scenes/intro/beauty-intro";
import { INTRO_DONE, INTRO_STYLE } from "@/scenes/intro/intro-config";

export { INTRO_DONE };

const markDone = () => {
  (window as unknown as { __amnaIntroDone?: boolean }).__amnaIntroDone = true;
  window.dispatchEvent(new Event(INTRO_DONE));
};

/** First-visit intro: once per browser session, never with reduced motion, skippable.
 *  Plays the brush intro by default; INTRO_STYLE = "film" switches back to the logo film. */
export function Intro() {
  const [show, setShow] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const force = new URLSearchParams(location.search).has("intro");
    const seen = sessionStorage.getItem("amna-intro");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if ((seen && !force) || reduce) {
      delete document.documentElement.dataset.introPending;
      markDone();
      return;
    }
    sessionStorage.setItem("amna-intro", "1");
    setShow(true);
  }, []);

  useEffect(() => {
    if (show) lenis?.stop();
  }, [show, lenis]);

  const handOver = useCallback(() => {
    markDone();
    lenis?.start();
  }, [lenis]);
  const close = useCallback(() => setShow(false), []);

  if (!show) return null;
  return INTRO_STYLE === "brush" ? <BeautyIntro onHandOver={handOver} onClose={close} /> : <FilmIntro onHandOver={handOver} onClose={close} />;
}

/** The original logo film, kept as an alternative intro. */
function FilmIntro({ onHandOver, onClose }: { onHandOver: () => void; onClose: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const done = useRef(false);

  useEffect(() => void delete document.documentElement.dataset.introPending, []);

  const finish = () => {
    if (done.current) return;
    done.current = true;
    onHandOver();
    gsap.to(root.current, { clipPath: "inset(0 0 100% 0)", duration: 1.1, ease: "expo.inOut", onComplete: onClose });
  };

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[80] flex items-center justify-center"
      style={{ background: "radial-gradient(120% 80% at 50% 45%, #dba684 0%, #b67d60 70%, #8f5c45 100%)", clipPath: "inset(0 0 0% 0)" }}
      role="dialog"
      aria-label="Amna Beauty Salon intro"
    >
      <video
        className="h-full w-full object-cover md:w-auto md:object-contain"
        src="/media/amna-splash.mp4"
        poster="/media/amna-splash-poster.jpg"
        muted
        playsInline
        autoPlay
        preload="auto"
        onTimeUpdate={(e) => e.currentTarget.currentTime > 6.1 && finish()}
        onEnded={finish}
        onError={finish}
      />
      <button onClick={finish} className="eyebrow absolute bottom-8 right-8 rounded-full border border-ink/30 px-5 py-3 text-ink/80 hover:bg-ink/10">
        Skip intro
      </button>
    </div>
  );
}
