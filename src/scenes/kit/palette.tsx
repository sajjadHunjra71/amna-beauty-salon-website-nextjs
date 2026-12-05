"use client";

import { forwardRef, useEffect, useMemo } from "react";
import * as THREE from "three";
import { RoundedBox } from "@react-three/drei";
import { KIT, sparkleTexture } from "./materials";

/** Pressed-powder shades: nude, champagne, bronze, wine, burgundy, blush. */
export const PALETTE_SHADES = [
  "#e9d2bf", "#d8bba5", "#c99a78", "#e6c48a",
  "#b98a5e", "#8a4b3a", "#d9a49a", "#c9707a",
  "#7a1f33", "#5a1426", "#3a1a1e", "#f1e2c8",
];
/** Pans that shimmer (champagne, gold, bronze, ivory highlight). */
const SHIMMER = new Set([3, 4, 1, 11, 7]);

export type PaletteHandles = { lid: THREE.Group | null; pans: THREE.MeshPhysicalMaterial[] };

/** Eyeshadow palette: burgundy lacquer case, gold lip, mirror lid on a back hinge, 3x4 pressed pans.
 *  The forwarded ref is the lid group (rotate .x to open). */
export const Palette = forwardRef<THREE.Group, { onPans?: (m: THREE.MeshPhysicalMaterial[]) => void }>(function Palette({ onPans }, lidRef) {
  const W = 1.5, D = 1.1, H = 0.12;
  const mats = useMemo(
    () =>
      PALETTE_SHADES.map((c, i) => {
        const sh = SHIMMER.has(i);
        const tex = sparkleTexture();
        return new THREE.MeshPhysicalMaterial({
          color: c,
          roughness: sh ? 0.42 : 0.85,
          metalness: sh ? 0.35 : 0,
          sheen: 0.6,
          sheenColor: new THREE.Color(c).lerp(new THREE.Color("#ffffff"), 0.4),
          emissive: new THREE.Color(sh ? "#ffe3b0" : "#000000"),
          emissiveMap: sh ? tex : null,
          emissiveIntensity: sh ? 0.5 : 0,
        });
      }),
    [],
  );
  const panGeo = useMemo(() => new THREE.CylinderGeometry(0.15, 0.15, 0.03, 40), []);
  useEffect(() => {
    onPans?.(mats);
  }, [mats, onPans]);
  useEffect(
    () => () => {
      mats.forEach((m) => m.dispose());
      panGeo.dispose();
    },
    [mats, panGeo],
  );
  const cols = 4, rows = 3, gx = 0.34, gz = 0.32;
  return (
    <group>
      {/* gold lip under the case */}
      <RoundedBox args={[W + 0.04, H * 0.5, D + 0.04]} radius={0.05} smoothness={4} position={[0, -H * 0.28, 0]}>
        <meshStandardMaterial color={KIT.gold} metalness={1} roughness={0.25} />
      </RoundedBox>
      <RoundedBox args={[W, H, D]} radius={0.05} smoothness={4}>
        <meshPhysicalMaterial color={KIT.burgundy} roughness={0.25} clearcoat={1} clearcoatRoughness={0.06} />
      </RoundedBox>
      {mats.map((m, i) => {
        const c = i % cols, r = Math.floor(i / cols);
        return <mesh key={i} geometry={panGeo} material={m} position={[(c - (cols - 1) / 2) * gx, H / 2 + 0.002, (r - (rows - 1) / 2) * gz + 0.04]} />;
      })}
      {/* lid hinged on the back edge: rotation.x = 0 closed, about -1.9 open */}
      <group ref={lidRef} position={[0, H / 2, -D / 2]}>
        <group position={[0, 0.04, D / 2]}>
          <RoundedBox args={[W, 0.07, D]} radius={0.035} smoothness={4}>
            <meshPhysicalMaterial color={KIT.burgundy} roughness={0.22} clearcoat={1} clearcoatRoughness={0.05} />
          </RoundedBox>
          <mesh position={[0, -0.0365, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <planeGeometry args={[W * 0.9, D * 0.86]} />
            <meshStandardMaterial color="#eadfd8" metalness={0.85} roughness={0.22} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0, 0.036, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.16, 0.175, 64]} />
            <meshStandardMaterial color={KIT.gold} metalness={1} roughness={0.25} />
          </mesh>
        </group>
      </group>
    </group>
  );
});

/** Round blush compact: gold case, blush pan with shimmer, mirror lid hinged at the back. */
export const Compact = forwardRef<THREE.Group, { color?: string }>(function Compact({ color = "#d98f8a" }, lidRef) {
  const R = 0.42;
  const pan = useMemo(
    () => new THREE.MeshPhysicalMaterial({ color, roughness: 0.6, sheen: 0.7, sheenColor: new THREE.Color("#ffe9e0"), emissive: new THREE.Color("#ffe0cc"), emissiveMap: sparkleTexture(), emissiveIntensity: 0.35 }),
    [color],
  );
  useEffect(() => () => pan.dispose(), [pan]);
  return (
    <group>
      <mesh>
        <cylinderGeometry args={[R, R * 0.97, 0.12, 64]} />
        <meshStandardMaterial color={KIT.gold} metalness={1} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.061, 0]} material={pan}>
        <cylinderGeometry args={[R * 0.82, R * 0.82, 0.01, 64]} />
      </mesh>
      <group ref={lidRef} position={[0, 0.06, -R]}>
        <group position={[0, 0.035, R]}>
          <mesh>
            <cylinderGeometry args={[R, R, 0.06, 64]} />
            <meshStandardMaterial color={KIT.gold} metalness={1} roughness={0.18} />
          </mesh>
          <mesh position={[0, -0.031, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <circleGeometry args={[R * 0.86, 64]} />
            <meshStandardMaterial color="#efe4dd" metalness={0.85} roughness={0.2} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0, 0.031, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[R * 0.6, R * 0.64, 64]} />
            <meshStandardMaterial color={KIT.burgundy} roughness={0.3} />
          </mesh>
        </group>
      </group>
    </group>
  );
});

/** Teardrop beauty sponge (matte) and a velour powder puff with a satin band. */
export function Sponge() {
  const geo = useMemo(() => {
    const pts: THREE.Vector2[] = [];
    for (let i = 0; i <= 32; i++) {
      const t = i / 32;
      const y = t * 0.9;
      // teardrop: round bottom, pointed top
      const r = 0.26 * Math.sin(Math.PI * Math.pow(t, 0.75)) * (1 - 0.35 * t);
      pts.push(new THREE.Vector2(Math.max(0.001, r), y));
    }
    return new THREE.LatheGeometry(pts, 48);
  }, []);
  useEffect(() => () => geo.dispose(), [geo]);
  return (
    <mesh geometry={geo}>
      <meshPhysicalMaterial color="#e5a39b" roughness={1} sheen={1} sheenRoughness={0.8} sheenColor="#ffd9d0" />
    </mesh>
  );
}

export function Puff() {
  return (
    <group>
      <mesh scale={[1, 0.32, 1]}>
        <sphereGeometry args={[0.36, 48, 24]} />
        <meshPhysicalMaterial color={KIT.nude} roughness={1} sheen={1} sheenRoughness={0.5} sheenColor="#fff3e6" />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.1, 0]}>
        <torusGeometry args={[0.2, 0.018, 12, 48]} />
        <meshPhysicalMaterial color={KIT.wine} roughness={0.3} sheen={1} sheenColor="#ffb5c0" />
      </mesh>
    </group>
  );
}
