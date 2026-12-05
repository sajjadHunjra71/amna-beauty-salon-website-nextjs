"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, Lightformer, PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";
import { captureStep } from "@/scenes/kit/capture";
import { SHADES } from "./shades";

const { lerp, clamp } = THREE.MathUtils;

/** Lathe profile of a squat glass bottle (shoulder + neck); used for both the glass and the lacquer inside. */
function bottleGeo(inset: number) {
  const r = 0.36 - inset;
  const pts = [
    new THREE.Vector2(0.001, 0 + inset),
    new THREE.Vector2(r * 0.92, 0 + inset),
    new THREE.Vector2(r, 0.05 + inset),
    new THREE.Vector2(r, 0.62 - inset),
    new THREE.Vector2(r * 0.86, 0.74 - inset),
    new THREE.Vector2(0.14 - inset * 0.5, 0.82 - inset),
    new THREE.Vector2(0.12 - inset * 0.5, 0.9 - inset),
    new THREE.Vector2(0.001, 0.9 - inset),
  ];
  return new THREE.LatheGeometry(pts, 6); // six facets read as a cut-glass bottle
}

export type BottlesProps = { focus: React.RefObject<number>; reveal: React.RefObject<number>; mobile: boolean };

/** Five polish bottles in a row; the focused one steps forward and turns. No transmission (clearcoat + reflections only). */
export function BottlesScene({ focus, reveal, mobile }: BottlesProps) {
  const groups = useRef<(THREE.Group | null)[]>([]);
  const time = useRef(0);
  const geos = useMemo(() => ({ glass: bottleGeo(0), lacquer: bottleGeo(0.035) }), []);
  const mats = useMemo(
    () =>
      SHADES.map((s) => ({
        glass: new THREE.MeshPhysicalMaterial({ color: "#ffffff", roughness: 0.04, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.02, transparent: true, opacity: 0.28, depthWrite: false }),
        lacquer: new THREE.MeshPhysicalMaterial({ color: s.lacquer, roughness: s.metal ? 0.25 : 0.12, metalness: s.metal, clearcoat: 1, clearcoatRoughness: 0.05, sheen: s.metal ? 0 : 0.3 }),
        cap: new THREE.MeshPhysicalMaterial({ color: s.cap === "gold" ? "#d9b97a" : "#1a0b10", metalness: s.cap === "gold" ? 1 : 0.2, roughness: s.cap === "gold" ? 0.22 : 0.15, clearcoat: s.cap === "gold" ? 0 : 1 }),
      })),
    [],
  );
  useEffect(
    () => () => {
      geos.glass.dispose();
      geos.lacquer.dispose();
      mats.forEach((m) => Object.values(m).forEach((x) => x.dispose()));
    },
    [geos, mats],
  );

  const gap = mobile ? 0.7 : 0.54;
  useFrame((state, rawDt) => {
    const dt = captureStep(rawDt);
    time.current += dt;
    const t = time.current;
    const f = focus.current ?? 0;
    const r = clamp(reveal.current ?? 1, 0, 1);
    groups.current.forEach((g, i) => {
      if (!g) return;
      const d = i - f;
      const near = Math.max(0, 1 - Math.abs(d)); // 1 when focused
      // rise into the row with a short stagger
      const rise = clamp(r * 1.6 - i * 0.12, 0, 1);
      const e = 1 - Math.pow(1 - rise, 3);
      g.position.x = (i - (SHADES.length - 1) / 2) * gap - (mobile ? (f - 2) * gap * 0.8 : 0);
      g.position.y = lerp(-2.4, 0, e) + near * 0.18 + Math.sin(t * 0.8 + i) * 0.02;
      g.position.z = near * (mobile ? 0.8 : 1.1) - Math.abs(d) * 0.2;
      g.rotation.y = 0.45 + t * 0.15 * (0.3 + near) + near * 0.6;
      g.rotation.z = (1 - near) * Math.sign(d) * -0.06;
      const s = (mobile ? 0.8 : 0.82) * (1 + near * 0.14);
      g.scale.setScalar(s);
    });
    state.camera.position.x = lerp(state.camera.position.x, state.pointer.x * 0.25, Math.min(1, dt * 2));
    state.camera.lookAt(0, mobile ? 1.3 : 1.2, 0);
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 1.4, mobile ? 6.2 : 8.2]} fov={30} />
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={3} color="#fff1e6" position={[0, 4, 3]} scale={[8, 2, 1]} rotation-x={Math.PI / 2.4} />
        <Lightformer form="rect" intensity={2.5} color="#ffffff" position={[-4, 1, 2]} scale={[1, 5, 1]} rotation-y={Math.PI / 2.5} />
        <Lightformer form="rect" intensity={1.6} color="#f6d3c4" position={[4, 1, 2]} scale={[1, 5, 1]} rotation-y={-Math.PI / 2.5} />
        <Lightformer form="rect" intensity={0.8} color="#ecd6cc" position={[0, 0, 8]} scale={[12, 6, 1]} rotation-y={Math.PI} />
      </Environment>
      <ambientLight intensity={0.5} />
      <directionalLight position={[2, 5, 5]} intensity={1.8} color="#fff0e2" />
      {SHADES.map((s, i) => (
        <group key={s.name} ref={(g) => void (groups.current[i] = g)}>
          <mesh geometry={geos.lacquer} material={mats[i].lacquer} />
          <mesh geometry={geos.glass} material={mats[i].glass} renderOrder={2} />
          <mesh material={mats[i].cap} position={[0, 0.9 + 0.36, 0]}>
            <cylinderGeometry args={[0.1, 0.12, 0.72, 32]} />
          </mesh>
          <mesh material={mats[i].cap} position={[0, 0.9 + 0.02, 0]}>
            <cylinderGeometry args={[0.13, 0.13, 0.06, 32]} />
          </mesh>
        </group>
      ))}
    </>
  );
}
