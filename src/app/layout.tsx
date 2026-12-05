import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { Header } from "@/components/ui/header";
import { Footer } from "@/components/ui/footer";
import { GLMount } from "@/components/three/gl-mount";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `Bridal Makeup & Beauty Salon in ${site.city} | ${site.name}`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  keywords: ["bridal makeup Lahore", "bridal makeup artist Lahore", "beauty salon Gulberg", "beauty salon Lahore", "party makeup Lahore", "mehndi makeup", "walima makeup", "nikkah makeup", "bridal hairstyles", "balayage Lahore", "pre-bridal facial Lahore", "mehndi artist Lahore", "gel nails Lahore", "pedicure Lahore", "Amna Beauty Salon"],
  openGraph: { type: "website", siteName: site.name, locale: "en_PK", url: "/", title: `Bridal Makeup & Beauty Salon in ${site.city}`, description: site.description, images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Amna Beauty Salon, bridal makeup in Lahore" }] },
  twitter: { card: "summary_large_image", title: `Bridal Makeup & Beauty Salon in ${site.city} | ${site.name}`, description: site.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  category: "beauty",
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#14040f", width: "device-width", initialScale: 1 };

function JsonLd() {
  // Built only from config; placeholder street address and phone are deliberately left out.
  const data = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    "@id": `${site.url}/#salon`,
    name: site.name,
    logo: `${site.url}/brand/logo-600.webp`,
    slogan: "The art of your most beautiful day.",
    url: site.url,
    description: site.description,
    image: `${site.url}/og.jpg`,
    priceRange: "PKR 1,500 to 85,000",
    areaServed: { "@type": "City", name: site.city },
    address: { "@type": "PostalAddress", addressLocality: site.city, addressRegion: site.address.region, addressCountry: "PK" },
    currenciesAccepted: "PKR",
    knowsAbout: ["Bridal makeup", "Party makeup", "Bridal hairstyling", "Balayage", "Pre-bridal facials", "Mehndi", "Manicure and pedicure"],
    openingHoursSpecification: site.hours
      .filter((h) => h.spec.length)
      .map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.spec, opens: h.opens, closes: h.closes })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        priceCurrency: "PKR",
        price: s.from,
        itemOffered: { "@type": "Service", name: s.name, url: `${site.url}/services/${s.slug}` },
      })),
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

const INTRO_PENDING = `try{if(location.pathname==="/"&&!sessionStorage.getItem("amna-intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){var d=document.documentElement;d.dataset.introPending="1";setTimeout(function(){delete d.dataset.introPending},5000)}}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head>
        {/* covers the homepage from first paint on a first visit, until the intro takes over (clears itself) */}
        <script dangerouslySetInnerHTML={{ __html: INTRO_PENDING }} />
      </head>
      <body>
        <JsonLd />
        <SmoothScroll>
          <GLMount />
          <Header />
          <main id="main" className="relative z-[1]">
            {children}
          </main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
