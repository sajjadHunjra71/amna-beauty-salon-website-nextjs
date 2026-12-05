"use client";

import { useState } from "react";
import { services } from "@/lib/services";
import { site, whatsappLink } from "@/lib/site";
import { Reveal } from "@/components/ui/reveal";
import { Arrow } from "@/components/ui/arrow";

/** Booking request: builds a WhatsApp message (no backend, no stored data). */
export function Booking({ compact = false, headingLevel = "h2" }: { compact?: boolean; headingLevel?: "h1" | "h2" }) {
  const [form, setForm] = useState({ name: "", service: services[0].name, date: "", note: "" });
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hello Amna, I'd like to book.\nName: ${form.name}\nService: ${form.service}\nPreferred date: ${form.date || "flexible"}${form.note ? `\nNote: ${form.note}` : ""}`;
    window.open(whatsappLink(text), "_blank", "noopener");
  };
  const field = "w-full border-b border-ivory/25 bg-transparent py-3 text-lg text-ivory placeholder:text-ivory/35 focus:border-gold focus:outline-none";
  return (
    <section id="book" className="chapter-wine relative py-28 md:py-40" aria-labelledby="book-title">
      <div className="container-x grid gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="eyebrow text-gold">Appointments</p>
          <Reveal as={headingLevel} className="font-display mt-5 text-[clamp(2.6rem,5vw,4.8rem)] font-light leading-[0.98]">
            Reserve <em className="text-gold">your</em> chair.
          </Reveal>
          <p className="mt-6 max-w-sm leading-relaxed text-blush">
            Send a request and we reply on WhatsApp within working hours to confirm the time. Bridal dates fill early from October to March.
          </p>
          <dl className="mt-10 space-y-4 text-sm">
            {site.hours.map((h) => (
              <div key={h.days} className="flex justify-between border-b border-ivory/10 pb-3">
                <dt className="text-blush">{h.days}</dt>
                <dd>{h.time}</dd>
              </div>
            ))}
            <div className="flex justify-between border-b border-ivory/10 pb-3">
              <dt className="text-blush">Studio</dt>
              <dd>Gulberg III, Lahore</dd>
            </div>
          </dl>
        </div>
        <form onSubmit={submit} className="space-y-8 md:col-span-6 md:col-start-7">
          <label className="block">
            <span className="eyebrow text-gold">Your name</span>
            <input required autoComplete="given-name" className={field} placeholder="Ayesha" value={form.name} onChange={set("name")} />
          </label>
          <label className="block">
            <span className="eyebrow text-gold">Service</span>
            <select className={`${field} [&>option]:text-ink`} value={form.service} onChange={set("service")}>
              {services.map((s) => (
                <option key={s.slug}>{s.name}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="eyebrow text-gold">Preferred date</span>
            <input type="date" className={`${field} [color-scheme:dark]`} value={form.date} onChange={set("date")} />
          </label>
          <label className="block">
            <span className="eyebrow text-gold">Anything we should know</span>
            <textarea rows={2} className={field} placeholder="Event, outfit colour, references..." value={form.note} onChange={set("note")} />
          </label>
          <div className="flex flex-wrap items-center gap-6 pt-2">
            <button type="submit" className="btn btn-gold">
              Send on WhatsApp <Arrow />
            </button>
            <p className="text-xs text-blush/70">Demo number: messages will not reach a real salon.</p>
          </div>
        </form>
      </div>
    </section>
  );
}
