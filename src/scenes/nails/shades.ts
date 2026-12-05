import type { ImageKey } from "@/lib/images";

/** Scene 5 chapters: one bottle per manicure. Lacquer colours match the photographs, never the other way round. */
export const SHADES: { name: string; note: string; lacquer: string; metal: number; cap: "gold" | "ink"; image: ImageKey }[] = [
  { name: "Burgundy & gold", note: "Deep burgundy gloss with a fine gold accent nail.", lacquer: "#5c1424", metal: 0, cap: "gold", image: "nailsBurgundy" },
  { name: "Gel manicure", note: "Nude pink gel, cured to a glass finish that lasts three weeks.", lacquer: "#dfb2a6", metal: 0, cap: "ink", image: "nailsGel" },
  { name: "Champagne chrome", note: "A sheer champagne base buffed with chrome powder.", lacquer: "#cdb08c", metal: 0.75, cap: "gold", image: "nailsChrome" },
  { name: "Nail art", note: "Hand-painted detail in blush and gold leaf, one accent or all ten.", lacquer: "#efc8c2", metal: 0.15, cap: "gold", image: "nailsArt" },
  { name: "Extensions", note: "Sculpted gel extensions in a classic red, shaped to your hands.", lacquer: "#8e1c2c", metal: 0, cap: "ink", image: "nailsLong" },
];
