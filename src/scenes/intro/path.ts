import * as THREE from "three";
import { BEATS } from "./intro-config";

/** Frame of the brush flight, in world units on the z=0 plane (camera at z=6). */
export type PathFrame = { halfW: number; halfH: number; cx: number; cy: number; rx: number; ry: number };

export function pathFrame(halfH: number, aspect: number, mobile: boolean): PathFrame {
  const halfW = halfH * aspect;
  // the mark's centre sits at about 39% of the viewport height; the brush circles it
  const cy = 0.22 * halfH;
  return {
    halfW,
    halfH,
    cx: 0,
    cy,
    rx: Math.min(mobile ? 0.9 : 1.75, halfW * 0.62),
    ry: Math.min(mobile ? 1.05 : 0.98, halfH * (mobile ? 0.5 : 0.52)),
  };
}

const D2R = Math.PI / 180;
const A0 = 200 * D2R; // joins the circle low on the left, travelling right along the bottom
const A1 = 485 * D2R; // finishes high on the left after one controlled arc
const U_IN = 0.18;
const U_OUT = 0.86;

function ellipse(f: PathFrame, a: number, out: THREE.Vector3) {
  // slight depth: nearer the lens along the bottom of the arc, further away over the top
  return out.set(f.cx + Math.cos(a) * f.rx, f.cy + Math.sin(a) * f.ry, -Math.sin(a) * 0.35);
}
function ellipseTangent(f: PathFrame, a: number, out: THREE.Vector3) {
  return out.set(-Math.sin(a) * f.rx, Math.cos(a) * f.ry, -Math.cos(a) * 0.35).normalize();
}

const _a = new THREE.Vector3();
const _b = new THREE.Vector3();
const _c = new THREE.Vector3();
const _d = new THREE.Vector3();
const bez = (p0: THREE.Vector3, p1: THREE.Vector3, p2: THREE.Vector3, p3: THREE.Vector3, t: number, out: THREE.Vector3) => {
  const k = 1 - t;
  return out
    .copy(p0)
    .multiplyScalar(k * k * k)
    .addScaledVector(p1, 3 * k * k * t)
    .addScaledVector(p2, 3 * k * t * t)
    .addScaledVector(p3, t * t * t);
};

/** Point on the whole flight for u in [0, 1]: lead-in from the left, one arc, glide out to the left. */
export function brushPoint(f: PathFrame, u: number, out: THREE.Vector3) {
  if (u <= U_IN) {
    const t = Math.max(0, u / U_IN);
    _a.set(-f.halfW - 1.4, f.cy - f.ry * 0.95, 0.6);
    ellipse(f, A0, _d);
    ellipseTangent(f, A0, _c);
    _b.copy(_a);
    _b.x += 1.1;
    _c.multiplyScalar(-0.9).add(_d);
    return bez(_a, _b, _c, _d, t, out);
  }
  if (u <= U_OUT) return ellipse(f, A0 + ((u - U_IN) / (U_OUT - U_IN)) * (A1 - A0), out);
  const t = (u - U_OUT) / (1 - U_OUT);
  ellipse(f, A1, _a);
  ellipseTangent(f, A1, _b);
  _b.multiplyScalar(0.8).add(_a);
  _d.set(-f.halfW - 1.8, f.cy + f.ry * 0.9, 0.3);
  _c.copy(_d);
  _c.x += 1.4;
  _c.y -= 0.15;
  return bez(_a, _b, _c, _d, t, out);
}

// Fritsch–Carlson monotone cubic through the beats: smooth speed, no overshoot
const KT = [BEATS.brushIn, 0.95, BEATS.arcEnd, BEATS.exit, BEATS.brushOut];
const KU = [0, U_IN, 0.8, U_OUT, 1];
const M = (() => {
  const n = KT.length;
  const d = KT.slice(0, -1).map((t, i) => (KU[i + 1] - KU[i]) / (KT[i + 1] - t));
  const m = KT.map((_, i) => (i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2));
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) continue;
    const a = m[i] / d[i];
    const b = m[i + 1] / d[i];
    const h = a * a + b * b;
    if (h > 9) {
      const s = 3 / Math.sqrt(h);
      m[i] = s * a * d[i];
      m[i + 1] = s * b * d[i];
    }
  }
  return m;
})();
// ease the very start and end so the brush neither pops in nor stops dead
M[0] = 0;

/** Flight progress u for intro time t (seconds). */
export function flightU(t: number) {
  if (t <= KT[0]) return 0;
  if (t >= KT[KT.length - 1]) return 1;
  let i = 0;
  while (t > KT[i + 1]) i++;
  const h = KT[i + 1] - KT[i];
  const s = (t - KT[i]) / h;
  const s2 = s * s;
  const s3 = s2 * s;
  return (2 * s3 - 3 * s2 + 1) * KU[i] + (s3 - 2 * s2 + s) * h * M[i] + (-2 * s3 + 3 * s2) * KU[i + 1] + (s3 - s2) * h * M[i + 1];
}
