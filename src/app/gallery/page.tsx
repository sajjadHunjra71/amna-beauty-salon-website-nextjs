import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { GalleryRing } from "@/components/sections/gallery-ring";
import { GalleryGrid } from "@/components/sections/gallery-grid";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Bridal, party makeup, hair colour, mehndi and nails: a lookbook of the styles we create at Amna Beauty Salon, Lahore.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero eyebrow="Lookbook" title={<>Looks we <em className="text-gold">love.</em></>} intro="Moods and references for your next appointment. Bring a favourite to your consultation." image="lipstick2" />
      <GalleryGrid />
      <GalleryRing />
    </>
  );
}
