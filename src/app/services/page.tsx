import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { services, formatPKR } from "@/lib/services";
import { img } from "@/lib/images";
import { PageHero } from "@/components/ui/page-hero";
import { Arrow } from "@/components/ui/arrow";
import { Booking } from "@/components/sections/booking";

export const metadata: Metadata = {
  title: "Salon Services & Prices in Lahore",
  description: "Bridal and party makeup, bridal hairstyling, balayage, pre-bridal facials, mehndi, manicure, pedicure and lashes in Gulberg, Lahore. Prices in PKR.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Services & prices" title={<>Every detail, <em className="text-gold">considered.</em></>} intro="Eight specialist services under one roof. Prices start from the figures below and are confirmed at consultation." image="interior" />
      <section className="chapter-light py-24 md:py-32">
        <div className="container-x">
          <ul className="divide-y divide-ink/10 border-y border-ink/10">
            {services.map((s, i) => {
              const p = img(s.image, "sm");
              return (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="group grid grid-cols-[auto_1fr_auto] items-center gap-5 py-7 md:grid-cols-[80px_1fr_1.2fr_auto] md:gap-10">
                    <span className="text-xs tabular-nums text-wine">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h2 className="font-display text-[clamp(1.9rem,3.4vw,3rem)] leading-none transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-3">{s.name}</h2>
                      <p className="mt-2 text-xs uppercase tracking-[0.16em] text-ink/50">{s.kicker}</p>
                    </div>
                    <p className="hidden text-sm leading-relaxed text-ink/65 md:block">{s.summary}</p>
                    <div className="flex items-center gap-5">
                      <span className="hidden whitespace-nowrap text-sm md:inline">from {formatPKR(s.from)}</span>
                      <span className="relative hidden h-20 w-16 overflow-hidden md:block">
                        <Image src={p.srcSm} alt="" fill sizes="64px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                      </span>
                      <Arrow className="text-wine" />
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <Booking />
    </>
  );
}
