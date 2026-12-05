"use client";

import { forwardRef } from "react";

/** "AMNA BEAUTY SALON / WELCOME" in restrained gold with wide tracking. */
export const WelcomeText = forwardRef<HTMLDivElement>(function WelcomeText(_, ref) {
  return (
    <div ref={ref} className="mt-[4.5svh] text-center" aria-hidden>
      <p data-intro-name className="font-display whitespace-nowrap text-[1.05rem] uppercase text-champagne opacity-0 md:text-[1.45rem]" style={{ letterSpacing: "0.62em", marginRight: "-0.62em" }}>
        Amna Beauty Salon
      </p>
      <p data-intro-welcome className="mt-4 text-[0.62rem] font-medium uppercase text-champagne/75 opacity-0 md:text-[0.7rem]" style={{ letterSpacing: "0.9em", marginRight: "-0.9em" }}>
        Welcome
      </p>
    </div>
  );
});
