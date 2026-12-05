"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { GalleryRingView } from "@/components/three/lazy-views";
import { useRingControl } from "@/components/three/use-ring-control";
import { hasWebGL } from "@/lib/webgl";
import { useGLActive } from "@/lib/motion/use-gl-active";
import { img, type ImageKey } from "@/lib/images";
import { Reveal } from "@/components/ui/reveal";
import { Arrow } from "@/components/ui/arrow";

export const galleryKeys: ImageKey[] = ["bridal", "lipstick2", "haircolor", "mehndi2", "party3", "interior", "sari", "skin2", "nails2", "jewel2", "styling2", "bridal3", "tools", "lashes"];

/** You stand inside a slowly turning ring of portraits. Drag to turn it. */
export function GalleryRing() {
  const stage = useRef<HTMLElement>(null);
  const [gl, setGl] = useState(false);
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    setGl(hasWebGL());
    setMobile(window.matchMedia("(max-width: 767px)").matches);
  }, []);
  useGLActive(stage, gl);
  const { rotation, velocity } = useRingControl(stage, galleryKeys.length, { snap: false, drift: 0.06, sensitivity: 0.004 });
  const items = useMemo(
    () => galleryKeys.map((k) => {
      const p = img(k, "sm");
      return { src: p.srcSm, size: [p.width, p.height] as [number, number] };
    }),
    [],
  );
  return (
    <section ref={stage} className="gl-section chapter-ink relative h-[100svh] min-h-[620px] cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing" aria-labelledby="gallery-title">
      {gl && <GalleryRingView items={items} mobile={mobile} rotation={rotation} velocity={velocity} />}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(20,4,15,.85)_100%)]" />
      <div className="container-x pointer-events-none relative z-10 flex h-full flex-col justify-between py-20">
        <div className="max-w-xl">
          <p className="eyebrow text-gold">Gallery</p>
          <Reveal className="font-display mt-5 text-[clamp(2.4rem,4.4vw,4.2rem)] font-light leading-[1]">
            Step <em>inside</em> the lookbook.
          </Reveal>
        </div>
        <div className="flex items-end justify-between">
          <p className="text-sm text-blush">Drag to turn the room</p>
          <Link href="/gallery" className="btn btn-ghost pointer-events-auto">
            Open gallery <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
