"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useLenis } from "@/components/providers/smooth-scroll";

export const INTRO_DONE = "amna:intro-done";

/** Approved logo film, first visit of a session only. Skippable; never shown with reduced motion. */
export function Intro() {
  const [show, setShow] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const lenis = useLenis();
  const done = useRef(false);

  useEffect(() => {
    const seen = sessionStorage.getItem("amna-intro");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) {
      (window as unknown as { __amnaIntroDone?: boolean }).__amnaIntroDone = true;
      window.dispatchEvent(new Event(INTRO_DONE));
      return;
    }
    sessionStorage.setItem("amna-intro", "1");
    setShow(true);
  }, []);

  useEffect(() => {
    if (show) lenis?.stop();
  }, [show, lenis]);

  const finish = () => {
    if (done.current) return;
    done.current = true;
    (window as unknown as { __amnaIntroDone?: boolean }).__amnaIntroDone = true;
    window.dispatchEvent(new Event(INTRO_DONE));
    lenis?.start();
    gsap.to(root.current, {
      clipPath: "inset(0 0 100% 0)",
      duration: 1.1,
      ease: "expo.inOut",
      onComplete: () => setShow(false),
    });
  };

  if (!show) return null;
  return (
    <div
      ref={root}
      className="fixed inset-0 z-[80] flex items-center justify-center"
      style={{ background: "radial-gradient(120% 80% at 50% 45%, #dba684 0%, #b67d60 70%, #8f5c45 100%)", clipPath: "inset(0 0 0% 0)" }}
      role="dialog"
      aria-label="Amna Beauty Salon intro"
    >
      <video
        ref={video}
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
