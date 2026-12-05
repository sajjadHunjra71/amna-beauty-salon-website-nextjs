import gsap from "gsap";

/** Hand-off: the intro mark glides into the header logo's place and dissolves into it.
 *  Falls back to a gentle scale-down if the header mark is not on screen. */
export function logoToHeader(logo: HTMLElement, duration = 0.7): gsap.core.Timeline {
  const tl = gsap.timeline();
  const target = document.querySelector<HTMLElement>("header [data-brand-mark]");
  const from = logo.getBoundingClientRect();
  const to = target?.getBoundingClientRect();
  if (!to || to.height === 0 || from.height === 0) {
    tl.to(logo, { scale: 0.8, opacity: 0, duration, ease: "power2.inOut" });
    return tl;
  }
  // the header raster has a little padding around the mark; match by height
  const s = (to.height * 0.92) / from.height;
  const dx = to.left + to.width / 2 - (from.left + from.width / 2);
  const dy = to.top + to.height / 2 - (from.top + from.height / 2);
  tl.to(logo, { x: dx, y: dy, scale: s, duration, ease: "power3.inOut" });
  tl.to(logo, { opacity: 0, duration: 0.2, ease: "power1.out" }, duration - 0.12);
  return tl;
}
