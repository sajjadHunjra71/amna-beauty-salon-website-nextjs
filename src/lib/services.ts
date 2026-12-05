import type { ImageKey } from "./images";

export type Service = {
  slug: string;
  name: string;
  kicker: string;
  summary: string;
  from: number;
  duration: string;
  image: ImageKey;
  detail: ImageKey;
  intro: string;
  steps: { title: string; text: string }[];
  menu: { name: string; price: number; note?: string }[];
  faq: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "bridal-makeup",
    name: "Bridal Makeup",
    kicker: "Barat, walima, nikkah",
    summary: "Long-wear, camera-true bridal looks built around your outfit, jewellery and skin.",
    from: 85000,
    duration: "4 to 5 hours",
    image: "bridalRed",
    detail: "bridal2",
    intro:
      "Your bridal look starts weeks before the day. We meet for a consultation and a full trial, match tones to your joda and jewellery, and plan skin prep so the makeup sits like skin under every light, from the stage to the camera flash.",
    steps: [
      { title: "Consultation", text: "Outfit, jewellery, hairstyle and references, mapped to your face shape and skin tone." },
      { title: "Full trial", text: "A complete trial look with photos in daylight and flash, adjusted until it feels like you." },
      { title: "Skin prep", text: "A tailored facial plan in the weeks before, so the base stays thin and luminous." },
      { title: "The day", text: "Makeup, hair, dupatta setting and jewellery placement, with touch-up kit for the evening." },
    ],
    menu: [
      { name: "Signature Barat Look", price: 85000, note: "Trial, makeup, hair, dupatta setting" },
      { name: "Walima Soft Glam", price: 65000 },
      { name: "Nikkah Minimal", price: 45000 },
      { name: "Bridal Trial (adjusted on booking)", price: 15000 },
    ],
    faq: [
      { q: "How early should I book bridal makeup?", a: "Two to three months ahead for wedding season (October to March). Your trial is usually four to six weeks before the day." },
      { q: "Do you travel to the venue?", a: "Yes, within Lahore for bridal bookings, with a travel charge depending on the location." },
      { q: "Is the bridal trial included?", a: "The trial is booked separately and its price is adjusted against your bridal package when you confirm." },
    ],
  },
  {
    slug: "party-makeup",
    name: "Party Makeup",
    kicker: "Mehndi, mayun, dinners",
    summary: "Soft glam to full glam, sculpted and photo-ready, finished in about ninety minutes.",
    from: 12000,
    duration: "90 minutes",
    image: "party",
    detail: "lashes",
    intro:
      "From a soft dewy base to a sharp evening glam, party makeup at Amna is built to last the whole night and look right in photos, without feeling heavy.",
    steps: [
      { title: "Brief", text: "Event, outfit colour and the look you love." },
      { title: "Base", text: "Skin-matched, long-wear base with light sculpting." },
      { title: "Eyes and lips", text: "Lashes, liner and lip that balance the outfit." },
      { title: "Set", text: "Setting for heat and humidity, with a lip to take with you." },
    ],
    menu: [
      { name: "Soft Glam", price: 12000 },
      { name: "Full Glam with lashes", price: 16000 },
      { name: "Mehndi / Mayun Look", price: 18000 },
      { name: "Hair styling add-on", price: 5000 },
    ],
    faq: [{ q: "Can I bring my own lashes?", a: "Of course. Premium lashes are also included in Full Glam." }],
  },
  {
    slug: "hair-colour",
    name: "Hair Colour",
    kicker: "Balayage, highlights, gloss",
    summary: "Hand-painted balayage and dimensional colour that grows out softly.",
    from: 18000,
    duration: "3 to 5 hours",
    image: "haircolor",
    detail: "haircolor2",
    intro:
      "Dimensional colour designed for dark hair: hand-painted balayage, babylights and glossing, with bond protection in every service so the hair stays soft.",
    steps: [
      { title: "Colour consult", text: "Strand test, history and the tone that suits your skin." },
      { title: "Lightening", text: "Hand-painted with bond protection, never over-processed." },
      { title: "Tone and gloss", text: "Toned for warmth or cool, finished with a mirror gloss." },
      { title: "Aftercare", text: "Home routine and a free tone refresh within four weeks." },
    ],
    menu: [
      { name: "Balayage (long hair)", price: 28000 },
      { name: "Highlights / babylights", price: 22000 },
      { name: "Global colour", price: 18000 },
      { name: "Gloss and toner", price: 8000 },
    ],
    faq: [{ q: "Will balayage damage my hair?", a: "We use bond protection in every lightening service and lift in stages, so the hair stays strong and soft." }],
  },
  {
    slug: "hair-cut-styling",
    name: "Cut & Styling",
    kicker: "Precision cuts, blow-dry, curls",
    summary: "Precision cuts shaped to your face, and blow-dries that hold all evening.",
    from: 3500,
    duration: "45 to 90 minutes",
    image: "hairUpdo",
    detail: "hairSideBraid",
    intro:
      "Every cut starts with how you wear your hair day to day. We shape for movement and face, then finish with a blow-dry or curls that last.",
    steps: [
      { title: "Consult", text: "Face shape, texture and routine." },
      { title: "Wash and treat", text: "Wash with a treatment matched to your hair." },
      { title: "Cut", text: "Precision cutting for shape and movement." },
      { title: "Finish", text: "Blow-dry, waves or curls." },
    ],
    menu: [
      { name: "Bridal hairstyling (curls, bun or braid)", price: 15000, note: "With trial; maang tikka, flowers or pins set in" },
      { name: "Signature cut and blow-dry", price: 6500 },
      { name: "Trim", price: 3500 },
      { name: "Blow-dry", price: 4000 },
      { name: "Curls / waves", price: 5000 },
    ],
    faq: [
      { q: "Do you cut curly hair?", a: "Yes, curly hair is cut dry, curl by curl, to keep its shape." },
      { q: "Which bridal hairstyle suits a heavy dupatta?", a: "A low bun or a soft side braid holds a heavy dupatta best. Open curls suit lighter dupattas and walima looks. We decide at your trial." },
    ],
  },
  {
    slug: "facials-skin",
    name: "Facials & Skin",
    kicker: "Hydra, glow, pre-bridal",
    summary: "Results-led facials for glow, clarity and calm, with a pre-bridal programme.",
    from: 6500,
    duration: "60 to 90 minutes",
    image: "facial",
    detail: "skin",
    intro:
      "Facials that treat the skin first: deep cleansing, gentle exfoliation, hydration and calm, chosen after a skin consultation, never a one-size menu.",
    steps: [
      { title: "Skin reading", text: "Skin type, concerns and what your routine does." },
      { title: "Cleanse", text: "Double cleanse and gentle exfoliation." },
      { title: "Treat", text: "Extraction, serums and masks matched to the skin." },
      { title: "Protect", text: "Hydration, SPF and a simple home plan." },
    ],
    menu: [
      { name: "Signature Glow Facial", price: 6500 },
      { name: "Hydra Facial", price: 12000 },
      { name: "Pre-bridal programme (4 sessions)", price: 38000 },
      { name: "Brightening peel", price: 9000 },
    ],
    faq: [{ q: "When should a bride start facials?", a: "Six to eight weeks before the wedding, with the last session three to five days before." }],
  },
  {
    slug: "mehndi",
    name: "Mehndi",
    kicker: "Bridal and guest henna",
    summary: "Fine bridal mehndi with deep, even stain, from minimal to full arms.",
    from: 4000,
    duration: "1 to 4 hours",
    image: "mehndi",
    detail: "mehndi2",
    intro:
      "Hand-mixed organic henna for a deep, even stain, applied in fine traditional and modern designs, from a single motif to full bridal arms and feet.",
    steps: [
      { title: "Design", text: "Choose from our book or bring a reference." },
      { title: "Prep", text: "Clean, oil-free skin for the deepest stain." },
      { title: "Apply", text: "Fine cone work, traditional or modern." },
      { title: "Aftercare", text: "Sealing and care tips for a rich colour." },
    ],
    menu: [
      { name: "Bridal hands and feet", price: 25000 },
      { name: "Bridal hands", price: 15000 },
      { name: "Guest both hands", price: 4000 },
    ],
    faq: [{ q: "How long does the stain last?", a: "About one to two weeks, deepest on the second day." }],
  },
  {
    slug: "nails",
    name: "Nails",
    kicker: "Manicure, pedicure, gel, nail art",
    summary: "Gel manicures, spa pedicures, extensions and nail art in a calm, hygienic studio.",
    from: 3000,
    duration: "45 to 120 minutes",
    image: "manicure",
    detail: "pedicure",
    intro:
      "Hygienic, unhurried nail care: sterilised tools, careful cuticle work and gel colour that lasts, with extensions and fine nail art for events.",
    steps: [
      { title: "Shape", text: "File and shape to suit your hands." },
      { title: "Care", text: "Gentle cuticle care with sterilised tools." },
      { title: "Colour", text: "Gel or classic polish, or art." },
      { title: "Finish", text: "Oil and hand massage." },
    ],
    menu: [
      { name: "Gel manicure", price: 4500 },
      { name: "Classic manicure", price: 3000 },
      { name: "Spa pedicure with rose soak", price: 4500 },
      { name: "Extensions", price: 9000 },
      { name: "Nail art (per set)", price: 2500 },
    ],
    faq: [
      { q: "How long does gel last?", a: "Two to three weeks with normal wear." },
      { q: "Are your tools sterilised?", a: "Yes. Metal tools are sterilised after every client and files and buffers are single-use." },
    ],
  },
  {
    slug: "lashes-brows",
    name: "Lashes & Brows",
    kicker: "Lifts, tints, threading",
    summary: "Brow shaping, lash lifts and tints that frame the face without makeup.",
    from: 1500,
    duration: "20 to 60 minutes",
    image: "lashes",
    detail: "party",
    intro:
      "The details that change a face: brow mapping and threading, lash lifts and tints that make mornings simple.",
    steps: [
      { title: "Map", text: "Brow mapping to your features." },
      { title: "Shape", text: "Threading or wax." },
      { title: "Lift", text: "Lash lift for natural curl." },
      { title: "Tint", text: "Tint for definition." },
    ],
    menu: [
      { name: "Brow shaping", price: 1500 },
      { name: "Lash lift and tint", price: 7000 },
      { name: "Brow lamination", price: 6000 },
    ],
    faq: [{ q: "How long does a lash lift last?", a: "Six to eight weeks." }],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const formatPKR = (n: number) => `PKR ${n.toLocaleString("en-PK")}`;
