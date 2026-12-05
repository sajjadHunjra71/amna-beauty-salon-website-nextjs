"use client";

import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { KIT } from "./materials";

export type BrushKind = "powder" | "blush" | "fan" | "rosegold";

type Spec = { handleLen: number; handleR: number; ferruleLen: number; ferruleR: number; tuft: number; fibres: number; base: string; tip: string; handle: string; metal?: boolean; ferrule?: string };

const SPECS: Record<BrushKind, Spec> = {
  powder: { handleLen: 1.55, handleR: 0.055, ferruleLen: 0.38, ferruleR: 0.085, tuft: 0.62, fibres: 2600, base: "#2a1612", tip: "#efe1d3", handle: KIT.wine },
  blush: { handleLen: 1.45, handleR: 0.048, ferruleLen: 0.34, ferruleR: 0.07, tuft: 0.48, fibres: 1800, base: "#3a201a", tip: "#e7c4b4", handle: KIT.gold },
  // intro hero brush: polished rose-gold handle, champagne ferrule, soft blush-tipped bristles
  rosegold: { handleLen: 1.45, handleR: 0.066, ferruleLen: 0.42, ferruleR: 0.1, tuft: 0.6, fibres: 4200, base: "#6b3a33", tip: "#f6dccd", handle: "#e8b4a2", metal: true, ferrule: "#ecd09a" },
  fan: { handleLen: 1.35, handleR: 0.04, ferruleLen: 0.3, ferruleR: 0.06, tuft: 0.5, fibres: 1100, base: "#1c0f0d", tip: "#d9c2ad", handle: KIT.wine },
};

/** Lathe profile for a tapered lacquered handle (local y up, tip end at y=0 joins the ferrule). */
function handleGeo(len: number, r: number) {
  const pts: THREE.Vector2[] = [];
  const n = 24;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    // slim waist near the ferrule, fuller belly, rounded end
    const prof = r * (0.82 + 0.35 * Math.sin(Math.PI * Math.min(1, t * 1.25)) - 0.25 * t * t);
    pts.push(new THREE.Vector2(Math.max(0.004, t > 0.97 ? prof * Math.sqrt((1 - t) / 0.03) : prof), -t * len));
  }
  return new THREE.LatheGeometry(pts, 40);
}

function ferruleGeo(len: number, r: number, rTop: number) {
  const pts = [
    new THREE.Vector2(r * 0.7, 0),
    new THREE.Vector2(r, 0.02),
    new THREE.Vector2(r * 1.02, len * 0.3),
    new THREE.Vector2(rTop, len),
    new THREE.Vector2(rTop * 0.92, len + 0.008),
  ];
  return new THREE.LatheGeometry(pts, 48);
}

/** One tapered fibre, vertex-coloured dark base to light tip; instanced thousands of times. */
function fibreGeo(base: string, tip: string) {
  const g = new THREE.CylinderGeometry(0.0016, 0.0042, 1, 3, 4, true);
  g.translate(0, 0.5, 0);
  const c0 = new THREE.Color(base);
  const c1 = new THREE.Color(tip);
  const pos = g.attributes.position;
  const col = new Float32Array(pos.count * 3);
  const c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    c.copy(c0).lerp(c1, THREE.MathUtils.smoothstep(y, 0.25, 0.8));
    col.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  return g;
}

/** Brush with real instanced bristles, gold ferrule and lacquered handle. Origin = ferrule mouth, +y = bristles. */
export function Brush({ kind, detail = 1, tuftRef }: { kind: BrushKind; detail?: number; tuftRef?: React.Ref<THREE.Group> }) {
  const s = SPECS[kind];
  const fibres = Math.round(s.fibres * detail);
  const inst = useRef<THREE.InstancedMesh>(null);
  const geos = useMemo(() => {
    const top = kind === "fan" ? s.ferruleR * 0.55 : s.ferruleR * 0.92;
    return { handle: handleGeo(s.handleLen, s.handleR), ferrule: ferruleGeo(s.ferruleLen, s.handleR * 1.05, top), fibre: fibreGeo(s.base, s.tip), top };
  }, [kind, s]);

  useEffect(() => () => Object.values(geos).forEach((g) => typeof g === "object" && g.dispose()), [geos]);

  useLayoutEffect(() => {
    const m = inst.current;
    if (!m) return;
    const o = new THREE.Object3D();
    const dir = new THREE.Vector3();
    const up = new THREE.Vector3(0, 1, 0);
    const col = new THREE.Color();
    const r0 = geos.top;
    for (let i = 0; i < fibres; i++) {
      let x: number, z: number, d: number;
      if (kind === "fan") {
        // flat fan: fibres in a thin line that splays into an arc
        x = (Math.random() * 2 - 1) * r0 * 1.6;
        z = (Math.random() * 2 - 1) * r0 * 0.12;
        d = Math.abs(x) / (r0 * 1.6);
        dir.set(x * 2.4, 1, z * 0.4).normalize();
      } else {
        const a = Math.random() * Math.PI * 2;
        const rr = Math.sqrt(Math.random());
        x = Math.cos(a) * rr * r0;
        z = Math.sin(a) * rr * r0;
        d = rr;
        const splay = kind === "blush" ? 0.6 : 0.75;
        dir.set(x / r0 * splay * rr, 1, z / r0 * splay * rr).normalize();
      }
      dir.x += (Math.random() - 0.5) * 0.06;
      dir.z += (Math.random() - 0.5) * 0.06;
      dir.normalize();
      // domed tuft: centre fibres longest; blush brush is angled
      let len = s.tuft * (1 - d * d * (kind === "fan" ? 0.15 : 0.42)) * (0.92 + Math.random() * 0.1);
      if (kind === "blush") len *= 1 - 0.28 * (x / r0 + 1) * 0.5;
      o.position.set(x * 0.92, 0, z * 0.92);
      o.quaternion.setFromUnitVectors(up, dir);
      o.scale.set(1, len, 1);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
      col.setScalar(0.85 + Math.random() * 0.3);
      m.setColorAt(i, col);
    }
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [fibres, geos, kind, s.tuft]);

  return (
    <group>
      <mesh geometry={geos.handle} position={[0, 0, 0]}>
        <meshPhysicalMaterial color={s.handle} metalness={s.metal || s.handle === KIT.gold ? 1 : 0.1} roughness={s.metal ? 0.2 : s.handle === KIT.gold ? 0.22 : 0.18} clearcoat={1} clearcoatRoughness={0.08} />
      </mesh>
      <mesh geometry={geos.ferrule} position={[0, -0.02, 0]}>
        <meshStandardMaterial color={s.ferrule ?? KIT.gold} metalness={1} roughness={0.2} />
      </mesh>
      <group ref={tuftRef} position={[0, s.ferruleLen - 0.03, 0]}>
        <instancedMesh ref={inst} args={[geos.fibre, undefined, fibres]} frustumCulled={false}>
          <meshStandardMaterial vertexColors roughness={0.62} metalness={0} />
        </instancedMesh>
      </group>
    </group>
  );
}
