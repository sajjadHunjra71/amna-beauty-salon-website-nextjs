import { Hero } from "@/components/sections/hero";
import { Statement } from "@/components/sections/statement";
import { ServicesRing } from "@/components/sections/services-ring";
import { BridalStory } from "@/components/sections/bridal-story";
import { CraftFilm } from "@/components/sections/craft-film";
import { LookSwitcher } from "@/components/sections/look-switcher";
import { Packages } from "@/components/sections/packages";
import { GalleryRing } from "@/components/sections/gallery-ring";
import { Notes } from "@/components/sections/notes";
import { Booking } from "@/components/sections/booking";

export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <ServicesRing />
      <BridalStory />
      <CraftFilm />
      <LookSwitcher />
      <Packages />
      <GalleryRing />
      <Notes />
      <Booking />
    </>
  );
}
