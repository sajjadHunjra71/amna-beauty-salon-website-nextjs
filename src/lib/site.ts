export const site = {
  name: "Amna Beauty Salon",
  short: "Amna",
  tagline: "Bridal, makeup, hair and skin atelier",
  description:
    "Bridal makeup in Gulberg, Lahore: barat, walima and nikkah looks with a full trial, plus party makeup, bridal hair, facials, mehndi and nails.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://amna-beauty-salon-website-nextjs.vercel.app",
  city: "Lahore",
  // Placeholder contact details: replace with the salon's real ones.
  address: {
    street: "12-C, Main Boulevard, Gulberg III",
    city: "Lahore",
    region: "Punjab",
    postal: "54660",
    country: "PK",
  },
  phoneDisplay: "+92 300 0000000",
  whatsapp: "923000000000",
  email: "hello@amnabeauty.example",
  instagram: "https://instagram.com/",
  hours: [
    { days: "Monday to Saturday", time: "11:00 to 21:00", spec: ["Mo", "Tu", "We", "Th", "Fr", "Sa"], opens: "11:00", closes: "21:00" },
    { days: "Sunday", time: "By bridal appointment", spec: [], opens: "", closes: "" },
  ],
};

export function whatsappLink(text: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/bridal", label: "Bridal" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "Atelier" },
  { href: "/book", label: "Book" },
];
