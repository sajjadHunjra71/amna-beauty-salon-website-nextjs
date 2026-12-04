"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ServicesRingView } from "@/components/three/lazy-views";
import { useRingControl } from "@/components/three/use-ring-control";
import { services, formatPKR } from "@/lib/services";
import { hasWebGL } from "@/lib/webgl";
import { img } from "@/lib/images";
import { Reveal } from "@/components/ui/reveal";
import { Arrow } from "@/components/ui/arrow";

const R = 2.7;
const CW = 1.3;
const CH = 1.75;

export function ServicesRing() {
  const ref = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [gl, setGl] = useState(false);
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    setGl(hasWebGL());
    const mq = window.matchMedia("(max-width: 767px)");
    setMobile(mq.matches);
  }, []);
  const { rotation, velocity, activeRef, active, goTo } = useRingControl(stage, services.length);
  const items = useMemo(
    () => services.map((s) => {
      const p = img(s.image, "sm");
      return { src: p.srcSm, size: [p.width, p.height] as [number, number] };
    }),
    [],
  );
  const s = services[active];

  return (
    <section ref={ref} className="gl-section chapter-wine relative overflow-hidden" aria-labelledby="services-title">
      {gl && <ServicesRingView items={items} mobile={mobile} R={R} CW={CW} CH={CH} rotation={rotation} velocity={velocity} active={activeRef} />}

      <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[42%] bg-gradient-to-r from-wine via-wine/90 to-transparent md:block" />
      <div className="container-x relative grid min-h-[100svh] grid-rows-[auto_1fr_auto] gap-6 py-24 md:grid-cols-12 md:grid-rows-1 md:py-32">
        <div className="relative z-10 md:col-span-4 md:self-center">
          <p className="eyebrow text-gold">Services</p>
          <Reveal className="font-display mt-5 text-[clamp(2.6rem,5vw,4.8rem)] font-light leading-[0.98]">
            Eight crafts, <em>one</em> studio.
          </Reveal>
          <ul className="mt-10 hidden space-y-1 md:block" aria-label="Services">
            {services.map((sv, i) => (
              <li key={sv.slug}>
                <button
                  onClick={() => goTo(i)}
                  onMouseEnter={() => goTo(i)}
                  aria-current={i === active}
                  className={`group flex w-full items-baseline justify-between border-b border-ivory/10 py-3 text-left transition-colors ${i === active ? "text-ivory" : "text-ivory/45 hover:text-ivory/80"}`}
                >
                  <span className="font-display text-2xl">{sv.name}</span>
                  <span className="text-xs tabular-nums tracking-wider text-gold">{String(i + 1).padStart(2, "0")}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* drag stage: covers the ring area */}
        <div ref={stage} className="relative z-0 min-h-[52svh] cursor-grab touch-pan-y select-none active:cursor-grabbing md:col-span-8 md:min-h-0" aria-hidden>
          {!gl && (
            <div className="grid h-full grid-cols-2 gap-3 md:grid-cols-4">
              {services.slice(0, 4).map((sv) => {
                const p = img(sv.image, "sm");
                // eslint-disable-next-line @next/next/no-img-element
                return <img key={sv.slug} src={p.srcSm} alt="" className="h-full w-full rounded object-cover" loading="lazy" />;
              })}
            </div>
          )}
        </div>

        <div className="relative z-10 flex flex-col gap-5 md:absolute md:bottom-14 md:right-[clamp(1.25rem,4vw,3.5rem)] md:w-[min(560px,48vw)] md:flex-row md:items-end md:justify-between md:gap-10" aria-live="polite">
          <div className="flex items-center gap-3 text-xs text-blush md:hidden">
            <span className="h-px w-8 bg-gold" /> Drag the ring to explore
          </div>
          <div className="md:flex-1">
            <p className="eyebrow text-gold">{s.kicker}</p>
            <p className="font-display mt-2 text-4xl">{s.name}</p>
            <p className="mt-3 text-sm leading-relaxed text-blush">{s.summary}</p>
          </div>
          <div className="flex items-center justify-between border-t border-ivory/15 pt-4 md:min-w-[170px] md:flex-col md:items-start md:gap-3 md:border-l md:border-t-0 md:pl-6 md:pt-0">
            <span className="text-sm">
              <span className="text-blush">from </span>
              {formatPKR(s.from)}
            </span>
            <Link href={`/services/${s.slug}`} className="eyebrow flex items-center gap-2 text-gold hover:text-gold-soft">
              View <Arrow />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
