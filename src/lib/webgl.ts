let cached: boolean | null = null;
export function hasWebGL() {
  if (cached !== null) return cached;
  if (typeof window === "undefined") return false;
  try {
    const c = document.createElement("canvas");
    cached = !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    cached = false;
  }
  return cached;
}
