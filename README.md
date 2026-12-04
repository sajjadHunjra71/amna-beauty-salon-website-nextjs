# Amna Beauty Salon: a cinematic salon website

A premium, motion-led website for a bridal and beauty atelier in Lahore. Real photography lives inside WebGL, the services turn on a 3D ring you can drag, and the bridal story travels through depth as you scroll, while the site stays fast, readable and search-friendly.

**Live:** _coming with the first deploy_ · Built with Next.js 15, React Three Fiber, GSAP and Lenis.

![Hero](docs/media/hero.jpg)

## Highlights

| | |
|---|---|
| ![3D services ring](docs/media/services-ring.gif) | ![3D gallery room](docs/media/gallery-room.gif) |
| **Services ring.** Eight service photos on a curved 3D ring. Drag it, or pick from the list; cards bend with velocity, back cards sink into the background, and the active service shows its price and link. | **Gallery room.** You stand inside a slowly turning ring of portraits. Drag to turn the room. |

- **Logo film intro.** The approved Amna logo animation plays once per session (skippable, never with reduced motion), then wipes away to reveal the page.
- **WebGL hero.** The bridal portrait is drawn in a custom shader: an ink-wash reveal on load, a liquid ripple that follows the cursor and a slow push-in as you scroll. The same photo is server-rendered underneath, so first paint and SEO never wait for WebGL.
- **Bridal journey.** A short sticky chapter where three frames (including film) fly through depth as the steps change.
- **"Skin first."** Film seen through the letters, then the type opens until the film fills the screen.
- **Look switcher, packages, client notes and WhatsApp booking.** The booking form builds a prefilled WhatsApp message: no backend, no stored data.
- **Full site.** Services index, eight service pages with price lists and FAQs, bridal, gallery (filterable with GSAP Flip + lightbox), atelier and booking pages.

![Skin first](docs/media/skin-first.jpg)

| | |
|---|---|
| ![Packages](docs/media/packages.jpg) | ![Bridal page](docs/media/bridal-page.jpg) |

![Mobile](docs/media/mobile.jpg)

## Design decisions

- **Research-led motion.** Motion follows usability research on scroll animation: headlines reveal once and fast, body text is never hidden behind an animation, there is no scroll-jacking (Lenis only smooths native scroll), pins are short, and everything respects `prefers-reduced-motion`.
- **Photography first, one grade.** Stock photos are colour-graded together by a script (lifted plum shadows, warm highlights) so they read as one shoot.
- **Palette and type.** Ink plum, wine, ivory, blush and antique gold from the Amna brand, with dark and light chapters alternating for rhythm. Cormorant Garamond for display, Manrope for UI.
- **One canvas.** All WebGL moments render into a single shared canvas through drei `View`, so the page never holds more than one GL context. three.js is lazy-loaded after first paint (home first-load JS about 188 kB).

## SEO and accessibility

Static generation for every page, per-page metadata and canonical URLs, Open Graph image, `BeautySalon`, `Service` and `FAQPage` JSON-LD, sitemap and robots, semantic landmarks, skip link, real alt text, keyboard-reachable controls, and DOM fallbacks for every WebGL section.

## Stack

Next.js 15 (App Router) · TypeScript · Tailwind CSS 4 · React Three Fiber + drei · custom GLSL · GSAP (ScrollTrigger, SplitText, Flip) · Lenis · Vercel

## Run locally

```bash
npm install
npm run dev
```

`scripts/process-images.py` grades and resizes source photos into `public/images` (Python + Pillow).

## Credits

Photography from [Unsplash](https://unsplash.com) (Unsplash License) and film from [Mixkit](https://mixkit.co) (Mixkit Free License); see the site's Credits page. Logo and logo film are original. Contact details, prices, figures and testimonials are placeholders for this concept.

---

Designed and built end to end by **Sajjad Khalid**: art direction, motion design, WebGL, front-end and SEO.
