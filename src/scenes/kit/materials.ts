import * as THREE from "three";

/** Shared palette for the kit. */
export const KIT = {
  burgundy: "#4a0e1e",
  wine: "#7a1f33",
  gold: "#d9b97a",
  goldDeep: "#b8904a",
  ivory: "#f4eee6",
  blush: "#e8cfc6",
  nude: "#d8bba5",
};

let sparkle: THREE.CanvasTexture | null = null;
/** Tiny random glints used as an emissive map on pressed powders (shimmer). Created once per page. */
export function sparkleTexture() {
  if (sparkle) return sparkle;
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  g.fillStyle = "#000";
  g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i++) {
    const a = Math.random();
    g.fillStyle = `rgba(255,${230 + Math.random() * 25},${190 + Math.random() * 50},${a * a})`;
    const s = Math.random() < 0.08 ? 2 : 1;
    g.fillRect(Math.random() * 256, Math.random() * 256, s, s);
  }
  sparkle = new THREE.CanvasTexture(c);
  sparkle.colorSpace = THREE.SRGBColorSpace;
  sparkle.wrapS = sparkle.wrapT = THREE.RepeatWrapping;
  return sparkle;
}

let soft: THREE.CanvasTexture | null = null;
/** Radial soft dot for powder sprites. */
export function softDotTexture() {
  if (soft) return soft;
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, "rgba(255,255,255,1)");
  grd.addColorStop(0.4, "rgba(255,255,255,0.35)");
  grd.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  soft = new THREE.CanvasTexture(c);
  return soft;
}

/** Page-lifetime textures are disposed only when the shared canvas goes away. */
export function disposeKitTextures() {
  sparkle?.dispose();
  soft?.dispose();
  sparkle = soft = null;
}
