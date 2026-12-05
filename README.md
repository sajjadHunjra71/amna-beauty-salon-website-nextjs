# Amna Beauty Salon: a cinematic beauty campaign website

A premium, motion-led website for a bridal and beauty atelier in Lahore. The homepage plays like one continuous luxury beauty campaign: it opens on a real-time 3D makeup kit, the camera pushes through the brushes into a bridal portrait, and scrolling carries you through makeup, skin and hair, a nail atelier, the bridal journey and a lookbook, straight to booking. It stays fast, readable and search-friendly, with no scroll-jacking.

**Live:** [amna-beauty-salon-website-nextjs.vercel.app](https://amna-beauty-salon-website-nextjs.vercel.app) · Built with Next.js 15, React Three Fiber, GSAP and Lenis.

![The makeup kit opening](docs/media/kit-opening.gif)

## The welcome

![The brush intro](docs/media/brush-intro.gif)

On the first visit of a session, one rose-gold brush with thousands of soft instanced bristles glides in and draws a single arc around the centre, leaving a fine glitter trail along its real path (a GPU ring buffer of points, emitted by distance travelled). The trail gathers into a warm glow, the AMNA mark settles in gold with one light sweep, a quiet welcome appears, and the mark glides into the header as the page dissolves in. About four seconds, skippable (button or Esc), never shown with reduced motion, and a light logo-only version when WebGL is unavailable. It draws on the site's single shared WebGL canvas, so it adds no second context.

## The campaign, scene by scene

| | |
|---|---|
| ![Makeup kit](docs/media/hero.jpg) | ![Four crafts](docs/media/four-crafts.jpg) |
| **1. The kit.** Brushes with thousands of real instanced bristles and gold ferrules, an eyeshadow palette and a blush compact whose mirrored lids hinge open, a sponge and a powder puff, all built in code and lit by soft studio light. Champagne glitter drifts through the scene. | **2. Four crafts.** On scroll the camera pushes through the kit, the bride condenses out of a powder cloud (custom shader), and her portrait shrinks into an editorial contact sheet of Makeup, Hair, Nails and Skin. Each frame jumps to its chapter. |
| ![Makeup artistry](docs/media/makeup-artistry.gif) | ![Nail atelier](docs/media/nail-atelier.gif) |
| **3. Makeup artistry.** Scroll picks one of three looks; the brush glides to the matching pan, dips and lifts a puff of pigment while the photograph wipes in, led by a band of that colour. | **4. Nail atelier.** Its own blush identity: five glossy 3D polish bottles rise into a row and the bottle that matches the manicure in view steps forward. On phones the manicures are a native swipe row. |
| ![Bridal journey](docs/media/bridal.jpg) | ![Lookbook](docs/media/lookbook.gif) |
| **5. Bridal journey.** Full-bleed frames with parallax inside each image, a gold thread that draws as you read, and the bridal packages as an editorial price list. | **6. Lookbook.** Vertical scroll drives a horizontal strip of bridal and beauty photography on three depth layers, each frame revealed as it enters. |

Between them sit a "Skin first" film seen through the letters, a quiet ivory hair chapter, client notes and a WhatsApp booking form (no backend, no stored data).

![Mobile](docs/media/mobile.jpg)

## How it is built

- **Scroll tells the story, the visitor stays in control.** Only three short pins (opening, makeup, lookbook); everything else scrolls normally. Lenis only smooths native scroll, there is no wheel hijacking, snapping or `normalizeScroll`, and touch scrolling is native.
- **Skip anything.** A floating burgundy header keeps the logo and the Book button visible at all times, and a slim chapter rail (in the menu on phones) jumps straight to any scene and moves keyboard focus there.
- **One WebGL context.** Every 3D scene renders into one shared canvas through drei `View`. Scenes mount only near the viewport, the canvas renders on demand (nothing is drawn during text-only chapters), quality drops automatically on weaker devices, and geometries, materials and textures are disposed with their scene.
- **One colour journey.** Ink plum, burgundy, warm ivory, champagne gold, soft blush and nude beige flow from chapter to chapter instead of hard section cuts.
- **Never waits on WebGL.** Every 3D scene has a still rendered from the scene itself, used as the first paint, for reduced motion and when WebGL is unavailable; with `prefers-reduced-motion` every pin turns off and scenes show their final state.
- **Lean.** three.js loads after first paint (home first-load JS about 191 kB), videos load only near the viewport, photos are pre-graded WebP.

## Design decisions

- **Research-led motion.** Headlines are readable on first paint, body text is never hidden behind an animation, and each scene has one signature moment instead of repeated effects.
- **Photography first, one grade.** Stock photos are colour-graded together by a script (lifted plum shadows, warm highlights) so they read as one shoot.
- **Type.** Cormorant Garamond for display, Manrope for UI.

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

Photography from [Unsplash](https://unsplash.com) (Unsplash License) and film from [Mixkit](https://mixkit.co) (Mixkit Free License); see the site's Credits page. Logo, logo film and all 3D models are original. Contact details, prices, figures and testimonials are placeholders for this concept.

---

Designed and built end to end by **Sajjad Khalid**: art direction, motion design, WebGL, front-end and SEO.
