import { KitSection } from "@/scenes/kit/kit-section";
import { MakeupSection } from "@/scenes/makeup/makeup-section";
import { SkinHairSection } from "@/scenes/skin/skin-hair-section";
import { NailsSection } from "@/scenes/nails/nails-section";
import { BridalSection } from "@/scenes/bridal/bridal-section";
import { LookbookSection } from "@/scenes/lookbook/lookbook-section";
import { Notes } from "@/components/sections/notes";
import { BridalFaq } from "@/components/sections/bridal-faq";
import { Booking } from "@/components/sections/booking";
import { ColorJourney } from "@/components/ui/color-journey";
import { ChapterRail } from "@/components/ui/chapter-rail";

/** One continuous campaign: kit > makeup > skin & hair > nails > bridal > lookbook > book.
 *  Pins (short): kit + four crafts, makeup, lookbook. Everything else scrolls normally. */
export default function Home() {
  return (
    <>
      <ColorJourney />
      <ChapterRail />
      <KitSection />
      <MakeupSection />
      <SkinHairSection />
      <NailsSection />
      <BridalSection />
      <LookbookSection />
      <div aria-hidden className="h-[20vh]" style={{ background: "linear-gradient(#14040f, #fbf7f2)" }} />
      <Notes />
      <BridalFaq />
      <div data-chapter="book">
        <div aria-hidden className="h-[16vh]" style={{ background: "linear-gradient(#fbf7f2, #3b0a1f)" }} />
        <Booking />
      </div>
    </>
  );
}
