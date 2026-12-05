import type { ImageKey } from "@/lib/images";

/** Scene 3 chapters. `pan` = palette pan the brush dips into, `pigment` = puff + wipe colour. */
export const LOOKS: { name: string; text: string; from: number; image: ImageKey; pan: number; glint: number[]; pigment: string }[] = [
  { name: "Soft nude", text: "Skin that still looks like skin, warm nude lids and a satin lip. For nikkah, engagements and day events.", from: 12000, image: "party2", pan: 1, glint: [1, 3, 0], pigment: "#d8bba5" },
  { name: "Bridal red", text: "Classic red and gold on a long-wear base built for flash, heat and a twelve-hour day.", from: 85000, image: "bridalRed", pan: 8, glint: [8, 3, 9], pigment: "#7a1f33" },
  { name: "Evening smoky", text: "Burgundy and bronze smoked out with a sharp liner, made for walima nights and evening events.", from: 12000, image: "party3", pan: 9, glint: [9, 4, 10], pigment: "#5a1426" },
];
