import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { Booking } from "@/components/sections/booking";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: "About Our Gulberg Studio",
  description: "Inside Amna Beauty Salon: a private studio in Gulberg, Lahore, for bridal, makeup, hair and skin, built on hygiene, honesty and craft.",
  alternates: { canonical: "/about" },
};

const values = [
  { t: "Skin before makeup", d: "We treat and prep first, so less product does more and looks like skin." },
  { t: "Hygiene you can see", d: "Sterilised tools, single-use applicators and fresh linen for every client." },
  { t: "Honest advice", d: "If a look will not suit the light or the outfit, we will say so, kindly." },
  { t: "On time, calm", d: "Bridal schedules are planned to the minute, so the day never feels rushed." },
];

export default function AboutPage() {
  const a = img("interior");
  const b = img("products2");
  const c = img("tools");
  return (
    <>
      <PageHero eyebrow="The atelier" title={<>A quiet room for <em className="text-gold">big</em> days.</>} intro="Amna began as one makeup chair and a promise: every client leaves looking like the best version of herself. Today it is a private studio in Gulberg with specialist artists for bridal, hair, skin and nails." image="interior" />
      <section className="chapter-light py-24 md:py-36">
        <div className="container-x grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <Reveal className="font-display text-[clamp(2.4rem,4.4vw,4.2rem)] font-light leading-[1]">
              What we <em>stand for.</em>
            </Reveal>
          </div>
          <dl className="grid gap-x-10 gap-y-12 sm:grid-cols-2 md:col-span-7">
            {values.map((v, i) => (
              <div key={v.t} className="border-t border-ink/15 pt-6">
                <p className="text-xs tabular-nums text-wine">{String(i + 1).padStart(2, "0")}</p>
                <dt className="font-display mt-3 text-3xl">{v.t}</dt>
                <dd className="mt-3 text-sm leading-relaxed text-ink/65">{v.d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="chapter-ink py-24 md:py-32">
        <div className="container-x grid gap-6 md:grid-cols-12">
          <div className="relative aspect-[4/5] overflow-hidden md:col-span-5">
            <Image src={a.srcLg} alt={a.alt} fill sizes="(min-width:768px) 40vw, 100vw" className="object-cover" />
          </div>
          <div className="grid gap-6 md:col-span-7 md:grid-rows-[auto_1fr]">
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image src={b.srcLg} alt={b.alt} fill sizes="(min-width:768px) 55vw, 100vw" className="object-cover" />
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="relative aspect-square overflow-hidden">
                <Image src={c.srcSm} alt={c.alt} fill sizes="(min-width:768px) 27vw, 50vw" className="object-cover" />
              </div>
              <div className="flex flex-col justify-end border-t border-ivory/15 pt-6">
                <p className="font-display text-3xl leading-tight">Specialist artists, one standard.</p>
                <p className="mt-3 text-sm text-blush">Team profiles will be added with the salon&apos;s own photography.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Booking />
    </>
  );
}
