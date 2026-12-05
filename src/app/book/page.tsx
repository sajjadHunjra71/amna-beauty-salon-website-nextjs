import type { Metadata } from "next";
import { Booking } from "@/components/sections/booking";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book Bridal Makeup or a Salon Appointment",
  description: "Request a bridal trial, party makeup, hair, facial or nails appointment in Gulberg, Lahore. We confirm your time on WhatsApp.",
  alternates: { canonical: "/book" },
};

const faq = [
  { q: "Do I need to pay a deposit?", a: "Bridal bookings are confirmed with an advance. Regular appointments do not need one." },
  { q: "Can I reschedule?", a: "Yes, with 24 hours notice for regular appointments and two weeks for bridal bookings." },
  { q: "Where are you?", a: `In Gulberg III, ${site.city}. The exact pin is shared on WhatsApp when we confirm.` },
];

export default function BookPage() {
  return (
    <>
      <div className="chapter-wine pt-24" />
      <Booking headingLevel="h1" />
      <section className="chapter-paper py-24">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <h2 className="font-display text-4xl md:col-span-4">Before you visit</h2>
          <div className="md:col-span-8">
            {faq.map((f) => (
              <div key={f.q} className="border-t border-ink/10 py-6">
                <h3 className="font-display text-2xl">{f.q}</h3>
                <p className="mt-3 max-w-2xl leading-relaxed text-ink/70">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
