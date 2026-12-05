import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services, getService, formatPKR } from "@/lib/services";
import { img } from "@/lib/images";
import { site } from "@/lib/site";
import { PageHero } from "@/components/ui/page-hero";
import { Arrow } from "@/components/ui/arrow";
import { Booking } from "@/components/sections/booking";
import { LookSwitcher } from "@/components/sections/look-switcher";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return {
    title: `${s.name} in ${site.city}, from ${formatPKR(s.from)}`,
    description: `${s.summary} ${s.kicker}. From ${formatPKR(s.from)} in Gulberg, ${site.city}.`.slice(0, 158),
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: `${s.name} in ${site.city}`, description: s.summary, images: [{ url: img(s.image).srcLg, alt: img(s.image).alt }] },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const detail = img(s.detail);
  const related = services.filter((x) => x.slug !== s.slug).slice(0, 3);
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: s.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const crumbsLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services` },
      { "@type": "ListItem", position: 3, name: s.name, item: `${site.url}/services/${s.slug}` },
    ],
  };
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    serviceType: s.name,
    description: s.summary,
    provider: { "@type": "BeautySalon", "@id": `${site.url}/#salon`, name: site.name, url: site.url },
    areaServed: site.city,
    offers: s.menu.map((m) => ({ "@type": "Offer", name: m.name, price: m.price, priceCurrency: "PKR" })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([serviceLd, faqLd, crumbsLd]) }} />
      <PageHero eyebrow={s.kicker} title={s.name} intro={s.intro} image={s.image}>
        <div className="mt-10 flex flex-wrap gap-8 text-sm">
          <div>
            <p className="eyebrow text-gold">From</p>
            <p className="font-display mt-1 text-3xl">{formatPKR(s.from)}</p>
          </div>
          <div>
            <p className="eyebrow text-gold">Time</p>
            <p className="font-display mt-1 text-3xl">{s.duration}</p>
          </div>
        </div>
      </PageHero>

      <section className="chapter-light py-24 md:py-32">
        <div className="container-x grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow text-wine">How it works</p>
            <ol className="mt-8 space-y-8">
              {s.steps.map((st, i) => (
                <li key={st.title} className="grid grid-cols-[48px_1fr] gap-4 border-t border-ink/10 pt-6">
                  <span className="font-display text-3xl text-wine">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-display text-2xl">{st.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/65">{st.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image src={detail.srcLg} alt={detail.alt} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" placeholder="blur" blurDataURL={detail.blur} />
            </div>
            <h2 className="font-display mt-12 text-4xl">Price list</h2>
            <ul className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
              {s.menu.map((m) => (
                <li key={m.name} className="flex items-baseline justify-between gap-6 py-4">
                  <span>
                    {m.name}
                    {m.note && <span className="block text-xs text-ink/50">{m.note}</span>}
                  </span>
                  <span className="whitespace-nowrap text-sm text-wine">{formatPKR(m.price)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-ink/45">Sample prices for this concept site.</p>
            {s.slug === "bridal-makeup" && (
              <Link href="/bridal" className="eyebrow mt-8 inline-flex items-center gap-2 text-wine">
                See the bridal journey <Arrow />
              </Link>
            )}
          </div>
        </div>
      </section>

      <section className="chapter-paper py-24">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <h2 className="font-display text-4xl md:col-span-4">Questions</h2>
          <div className="md:col-span-8">
            {s.faq.map((f) => (
              <details key={f.q} className="group border-t border-ink/10 py-6" open>
                <summary className="font-display flex cursor-pointer list-none items-center justify-between text-2xl">
                  {f.q}
                  <span className="text-wine transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 max-w-2xl leading-relaxed text-ink/70">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="chapter-light pb-24">
        <div className="container-x">
          <p className="eyebrow text-wine">Also at Amna</p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((r) => {
              const p = img(r.image, "sm");
              return (
                <Link key={r.slug} href={`/services/${r.slug}`} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image src={p.srcSm} alt={p.alt} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105" />
                  </div>
                  <p className="font-display mt-4 text-2xl">{r.name}</p>
                  <p className="text-sm text-ink/55">from {formatPKR(r.from)}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      {s.slug === "party-makeup" && <LookSwitcher />}
      <Booking />
    </>
  );
}
