const notes = [
  { q: "I looked like myself, only calmer and brighter. The makeup did not move from the nikkah to the rukhsati.", who: "Hira, bride" },
  { q: "They listened. The trial changed three times until it was exactly right, and nobody rushed me.", who: "Mahnoor, bride" },
  { q: "Best balayage I have had on dark hair. Warm, soft and it grew out beautifully.", who: "Sana, colour client" },
  { q: "The pre-bridal facials were worth every rupee. My skin was the thing people asked about.", who: "Areeba, bride" },
];

/** Text-only client notes (placeholder copy for this concept site: no photos, no rating markup). */
export function Notes() {
  return (
    <section className="chapter-paper overflow-hidden py-28 md:py-36" aria-labelledby="notes-title">
      <div className="container-x">
        <p className="eyebrow text-wine">Client notes</p>
        <h2 id="notes-title" className="font-display mt-5 text-[clamp(2.2rem,4vw,3.8rem)] font-light leading-[1]">
          In their <em>words.</em>
        </h2>
      </div>
      <div className="no-scrollbar mt-14 flex snap-x snap-mandatory scroll-px-[clamp(1.25rem,4vw,3.5rem)] gap-6 overflow-x-auto px-[clamp(1.25rem,4vw,3.5rem)] pb-4">
        {notes.map((n) => (
          <figure key={n.who} className="flex min-w-[82%] snap-start flex-col justify-between border-t border-ink/15 pt-8 md:min-w-[32%]">
            <blockquote className="font-display text-[1.75rem] leading-[1.2] text-ink">“{n.q}”</blockquote>
            <figcaption className="eyebrow mt-8 text-ink/50">{n.who}</figcaption>
          </figure>
        ))}
      </div>
      <p className="container-x mt-6 text-[0.7rem] text-ink/40">Sample testimonials for this concept site.</p>
    </section>
  );
}
