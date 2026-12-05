"use client";

import { forwardRef } from "react";

/** The real AMNA mark (scissors-A with brush), with a glow behind it and a light sweep masked to its shape. */
export const BrandLogoReveal = forwardRef<HTMLDivElement>(function BrandLogoReveal(_, ref) {
  return (
    <div ref={ref} data-intro-logo className="relative h-[21svh] w-auto opacity-0 md:h-[30svh]" style={{ aspectRatio: "400 / 520" }}>
      <div
        data-intro-glow
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[230%] w-[260%] -translate-x-1/2 -translate-y-1/2 opacity-0"
        style={{ background: "radial-gradient(closest-side, rgba(242,205,150,.34), rgba(214,150,130,.12) 55%, transparent)" }}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/amna-mark.svg" alt="Amna Beauty Salon" className="relative h-full w-full" draggable={false} />
      <div
        data-intro-sweep
        aria-hidden
        className="pointer-events-none absolute inset-0 mix-blend-screen"
        style={{
          WebkitMaskImage: "url(/brand/amna-mark.svg)",
          maskImage: "url(/brand/amna-mark.svg)",
          WebkitMaskSize: "contain",
          maskSize: "contain",
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          WebkitMaskPosition: "center",
          maskPosition: "center",
          background: "linear-gradient(105deg, transparent 38%, rgba(255,246,222,.85) 50%, transparent 62%) no-repeat",
          backgroundSize: "300% 100%",
          backgroundPosition: "100% 0",
        }}
      />
    </div>
  );
});
