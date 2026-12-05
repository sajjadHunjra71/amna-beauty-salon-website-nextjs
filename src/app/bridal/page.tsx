import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { BridalStory } from "@/components/sections/bridal-story";
import { Booking } from "@/components/sections/booking";
import { Arrow } from "@/components/ui/arrow";
import { getService, formatPKR } from "@/lib/services";
import { img, type ImageKey } from "@/lib/images";

export const metadata: Metadata = {
  title: { absolute: "Bridal Makeup in Lahore | Barat, Walima & Nikkah" },
  description: "Bridal makeup in Lahore with a consultation, full trial, pre-bridal skin plan, bridal hairstyling and dupatta setting. Long-wear looks built for flash.",
  alternates: { canonical: "/bridal" },
};

const events: { name: string; mood: string; image: ImageKey }[] = [
  { name: "Mehndi", mood: "Playful colour, fresh skin, flowers in the hair.", image: "mehndi" },
  { name: "Barat", mood: "Deep reds, gold, a sculpted face that holds all night.", image: "bridalRed" },
  { name: "Walima", mood: "Soft glam, luminous skin, pastels and pearls.", image: "bridal" },
  { name: "Nikkah", mood: "Minimal and radiant, made for daylight.", image: "sari" },
];

export default function BridalPage() {
  const s = getService("bridal-makeup")!;
  return (
    <>
      <PageHero eyebrow="Bridal" title={<>Your day, <em className="text-gold">your</em> face.</>} intro="A bridal service built over weeks, not hours: consultation, trial, skin preparation and a calm, punctual wedding day." image="bridal4">
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/book" className="btn btn-gold">
            Check your date <Arrow />
          </Link>
          <Link href="/services/bridal-makeup" className="btn btn-ghost">
            Bridal prices
          </Link>
        </div>
      </PageHero>
      <BridalStory />
      <section className="chapter-light py-24 md:py-32">
        <div className="container-x">
          <p className="eyebrow text-wine">Every event, its own look</p>
          <h2 className="font-display mt-5 max-w-3xl text-[clamp(2.4rem,4.4vw,4.2rem)] font-light leading-[1]">Four days of celebrations, planned as one story.</h2>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {events.map((e, i) => {
              const p = img(e.image, "sm");
              return (
                <article key={e.name} className={`group ${i % 2 ? "lg:mt-16" : ""}`}>
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <Image src={p.srcSm} alt={p.alt} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105" />
                  </div>
                  <h3 className="font-display mt-5 text-3xl">{e.name}</h3>
                  <p className="mt-2 text-sm text-ink/60">{e.mood}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="chapter-paper py-24">
        <div className="container-x grid gap-10 md:grid-cols-12">
          <h2 className="font-display text-4xl md:col-span-4">Bridal menu</h2>
          <ul className="divide-y divide-ink/10 border-y border-ink/10 md:col-span-8">
            {s.menu.map((m) => (
              <li key={m.name} className="flex items-baseline justify-between gap-6 py-5">
                <span className="font-display text-2xl">
                  {m.name}
                  {m.note && <span className="block font-sans text-xs text-ink/50">{m.note}</span>}
                </span>
                <span className="whitespace-nowrap text-sm text-wine">{formatPKR(m.price)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Booking />
    </>
  );
}
