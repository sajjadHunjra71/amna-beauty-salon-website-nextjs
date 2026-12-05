import meta from "./images.generated.json";

/** Photo catalogue. Files are graded + resized by scripts/process-images.py into /public/images. */
export const imageSources = {
  hero: { file: "bridal-2", alt: "Bride in red and gold bridal dress holding a candle, warm evening light", unsplash: "photo-1707665231481-f0d3e1fceb0b" },
  bridal: { file: "bridal-0", alt: "Bride in a pastel embroidered lehenga with gold jewellery", unsplash: "photo-1721324807083-e9ddaa99310e" },
  bridal2: { file: "bridal-4", alt: "Bridal portrait with matha patti and statement necklace", unsplash: "photo-1736849544435-62169987e56c" },
  bridal3: { file: "bridal-9", alt: "Bride in a full red lehenga in a warmly lit room", unsplash: "photo-1629118477133-b8b1499f2b8a" },
  bridal4: { file: "bridal-5", alt: "Close portrait of a bride with nath and gold jewellery", unsplash: "photo-1669257965114-225af79f3455" },
  sari: { file: "bridal-sari", alt: "Bride in a red and gold sari with traditional jewellery", unsplash: "photo-1617633150878-7df1d12a9a57" },
  jewel: { file: "jewel-1", alt: "Gold bridal jewellery set on a dark background", unsplash: "photo-1721807644561-9efcabee5c42" },
  jewel2: { file: "jewel-2", alt: "Gold necklace detail in low light", unsplash: "photo-1727947074642-0bd47ef70b58" },
  party: { file: "party-1", alt: "Evening glam makeup with sharp winged liner", unsplash: "photo-1611826585949-b0ccabd2c1a4" },
  party2: { file: "party-2", alt: "Makeup artist applying soft pink eyeshadow", unsplash: "photo-1613966802194-d46a163af70d" },
  party3: { file: "party-6", alt: "Dramatic smoky evening makeup portrait", unsplash: "photo-1628153277991-7a185ac84511" },
  lashes: { file: "party-liner", alt: "Close-up of eyeliner being applied", unsplash: "photo-1709477542149-f4e0e21d590b" },
  facial: { file: "facial-2", alt: "Facial treatment with a mask applied by brush", unsplash: "photo-1570172619644-dfd03ed5d881" },
  facial2: { file: "facial-3", alt: "Relaxing facial massage in a spa room", unsplash: "photo-1761718209835-c8586b7dcac0" },
  facial3: { file: "facial-9", alt: "Therapist giving a facial treatment", unsplash: "photo-1731514771613-991a02407132" },
  skin: { file: "skin-3", alt: "Warm light falling across glowing skin", unsplash: "photo-1551184451-76b762941ad6" },
  skin2: { file: "skin-2", alt: "Portrait with luminous skin in soft shadow", unsplash: "photo-1764662028080-227b6ccc808f" },
  haircut: { file: "haircut-2", alt: "Stylist blow-drying long hair in the salon", unsplash: "photo-1580618672591-eb180b1a973f" },
  styling: { file: "haircut-4", alt: "Curling long brown hair with a styling iron", unsplash: "photo-1560869713-7d0a29430803" },
  styling2: { file: "styling-4", alt: "Soft glossy curls", unsplash: "photo-1619160213524-f497382f14b9" },
  haircolor: { file: "haircolor-6", alt: "Long hair with honey balayage", unsplash: "photo-1785456283212-338f5bc44d50" },
  haircolor2: { file: "haircolor-9", alt: "Woman touching long balayage hair", unsplash: "photo-1522337360788-8b13dee7a37e" },
  nails: { file: "nails-2", alt: "Nude gel manicure", unsplash: "photo-1610992015762-45dca7fa3a85" },
  nails2: { file: "nails-8", alt: "Nail art with fine details", unsplash: "photo-1777287216954-2b4b22bb6bf2" },
  mehndi: { file: "mehndi-1", alt: "Bridal mehndi hands with gold jewellery", unsplash: "photo-1629332791370-77208e6cbb67" },
  mehndi2: { file: "mehndi-8", alt: "Fine henna design on hands with bangles", unsplash: "photo-1716672042560-c59ebb0805e6" },
  interior: { file: "interior-3", alt: "Warmly lit salon interior with styling chairs and mirrors", unsplash: "photo-1773904215697-e6c21fc27ac2" },
  interior2: { file: "interior-5", alt: "Salon with arched mirrors", unsplash: "photo-1781450090585-1a511b7066d9" },
  tools: { file: "tools-4", alt: "Makeup brush with a cloud of powder on black", unsplash: "photo-1704621354138-e124277356f2" },
  products: { file: "products-5", alt: "Soft makeup brush close-up", unsplash: "photo-1666374793881-9a25b75013b9" },
  products2: { file: "products-8", alt: "Amber cosmetic bottles in low light", unsplash: "photo-1631730359585-38a4935cbec4" },
  lipstick: { file: "lipstick-5", alt: "Red lipsticks on a dark surface", unsplash: "photo-1760860992755-c432351d47e9" },
  lipstick2: { file: "lipstick-7", alt: "Portrait with a deep red lip", unsplash: "photo-1767732337868-335e85582d0b" },
  // Nail atelier (Unsplash licence, free): processed on the Mac from raw/nails into /public/images
  nailsBurgundy: { file: "nails-burgundy", alt: "Burgundy gloss manicure with gold detail and gold rings", unsplash: "photo-1586973762963-9c610b87803d" },
  nailsGel: { file: "nails-gel", alt: "Nude pink gel manicure resting on soft white fur", unsplash: "photo-1643648854897-7b5845b4c04c" },
  nailsChrome: { file: "nails-chrome", alt: "Champagne chrome almond nails holding a sprig of flowers", unsplash: "photo-1736434518489-0eb84070017f" },
  nailsArt: { file: "nails-art", alt: "Soft pink nail art with fine gold details", unsplash: "photo-1769687209448-025548dfca8b" },
  nailsLong: { file: "nails-long", alt: "Long red gel extensions with gold rings by the sea", unsplash: "photo-1756617109619-ae1d259ca452" },
  // Salon's own imagery (supplied by the salon, no third-party licence)
  bridalRed: { file: "bridal-red-1", alt: "Pakistani bride in deep red and gold with kundan jewellery, maang tikka and bridal mehndi", own: true },
  bridalRed2: { file: "bridal-red-2", alt: "Bride in a red embroidered dupatta with a pearl and ruby choker and red bangles", own: true },
  hairCurlsTikka: { file: "hair-curls-tikka", alt: "Soft bridal curls with a maang tikka and gold jhumkay", own: true },
  hairLowBun: { file: "hair-low-bun", alt: "Low bridal bun finished with fresh roses and baby's breath", own: true },
  hairBraidPearls: { file: "hair-braid-pearls", alt: "Loose side braid threaded with pearls", own: true },
  hairWavesPins: { file: "hair-waves-pins", alt: "Open wavy curls with gold hair pins", own: true },
  hairUpdo: { file: "hair-updo", alt: "Textured updo with pearl hair pins and soft face-framing strands", own: true },
  hairSideBraid: { file: "hair-side-braid", alt: "Voluminous side braid with gold leaf pins and pearls", own: true },
  manicure: { file: "manicure", alt: "Nail technician shaping a client's nails beside pink polishes", own: true },
  pedicure: { file: "pedicure", alt: "Pedicure with a rose-petal foot soak and pink nail lacquer", own: true },
} as const;

export type ImageKey = keyof typeof imageSources;

type Meta = { w: number; h: number; blur: string };
const m = meta as Record<string, Meta>;

export function img(key: ImageKey, size: "lg" | "sm" = "lg") {
  const s = imageSources[key];
  const info = m[s.file] ?? { w: 1600, h: 2000, blur: "" };
  return {
    src: `/images/${s.file}-${size === "lg" ? 1600 : 800}.webp`,
    srcSm: `/images/${s.file}-800.webp`,
    srcLg: `/images/${s.file}-1600.webp`,
    width: info.w,
    height: info.h,
    blur: info.blur,
    alt: s.alt,
  };
}
