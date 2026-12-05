import { KitSection } from "@/scenes/kit/kit-section";
import { BridalStory } from "@/components/sections/bridal-story";
import { CraftFilm } from "@/components/sections/craft-film";
import { LookSwitcher } from "@/components/sections/look-switcher";
import { Packages } from "@/components/sections/packages";
import { GalleryRing } from "@/components/sections/gallery-ring";
import { Notes } from "@/components/sections/notes";
import { Booking } from "@/components/sections/booking";
import { ColorJourney } from "@/components/ui/color-journey";
import { ChapterRail } from "@/components/ui/chapter-rail";

export default function Home() {
  return (
    <>
      <ColorJourney />
      <ChapterRail />
      <KitSection />
      <div className="chapter-ink">
        <CraftFilm />
        <LookSwitcher />
        <BridalStory />
        <Packages />
        <GalleryRing />
        <Notes />
        <Booking />
      </div>
    </>
  );
}
