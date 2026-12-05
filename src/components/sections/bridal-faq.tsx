/** Questions Lahore brides ask before booking. Visible on the homepage and published as FAQPage data. */
export const bridalFaq: { q: string; a: string }[] = [
  { q: "How early should I book bridal makeup in Lahore?", a: "Two to three months ahead for the wedding season, October to March. Off-season dates can often be held with four to six weeks' notice." },
  { q: "When should I have my bridal trial?", a: "Four to six weeks before the wedding. That leaves time to adjust the look and to plan your skin prep around it." },
  { q: "Do you do makeup at the venue or at home?", a: "Yes, anywhere in Lahore for bridal bookings. A travel charge applies depending on the distance and timing." },
  { q: "When should I start pre-bridal facials?", a: "Six to eight weeks before the wedding, with the last session three to five days before, so the skin is calm on the day." },
  { q: "Can you style my hair around a heavy dupatta?", a: "Yes. A low bun or a side braid holds a heavy dupatta best; open curls suit lighter walima looks. We test it at your trial." },
  { q: "When should mehndi be applied?", a: "One to two days before the event. The colour deepens overnight and is darkest on the second day." },
  { q: "How do I confirm a bridal booking?", a: "Send a request and we reply on WhatsApp to confirm the date. Bridal dates are held with an advance, adjusted in the final bill." },
  { q: "How do you keep things hygienic?", a: "Brushes are cleaned after every client, metal tools are sterilised, and lashes, sponges, files and mascara wands are single-use." },
];

export function BridalFaq() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: bridalFaq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <section className="chapter-paper pb-24 pt-4 md:pb-32" aria-labelledby="faq-title">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div className="container-x grid gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="eyebrow text-wine">Before you book</p>
          <h2 id="faq-title" className="font-display mt-5 text-[clamp(2.2rem,4vw,3.8rem)] font-light leading-[1]">
            Questions brides <em>ask us.</em>
          </h2>
        </div>
        <div className="md:col-span-8">
          {bridalFaq.map((f) => (
            <details key={f.q} className="group border-t border-ink/10 py-5 last:border-b">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-[1.45rem] leading-snug text-ink [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden className="text-2xl text-wine transition-transform duration-300 group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 max-w-2xl leading-relaxed text-ink/70">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
