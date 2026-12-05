/** Which first-visit intro the homepage plays. "film" is the original logo film, kept as an alternative. */
export const INTRO_STYLE: "brush" | "film" = "brush";

/** Fired once the intro hands over to the homepage (or at once when no intro plays). */
export const INTRO_DONE = "amna:intro-done";

/** Shared flag, read inside render loops (no React state): while true the intro covers the page,
 *  so other 3D scenes on the shared canvas stay hidden beneath it. */
export const introState = { covering: false };

/** Timeline beats in seconds (the whole intro is about 4 s). */
export const BEATS = {
  brushIn: 0.5,
  arcEnd: 2.2,
  logoIn: 1.8,
  textIn: 2.5,
  exit: 3.3,
  brushOut: 3.85,
  end: 4.0,
} as const;
