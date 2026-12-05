/** Deterministic frame step for recording previews (?capture=1). Normal visits use real frame time. */
export const isCapture = () => typeof window !== "undefined" && (window as unknown as { __capture?: boolean }).__capture === true;
export const captureStep = (dt: number) => (isCapture() ? 1 / 30 : dt);
