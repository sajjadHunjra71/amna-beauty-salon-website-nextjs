"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, Lightformer, PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";
import { Brush, type BrushKind } from "./brush";
import { introState } from "@/scenes/intro/intro-config";
import { Palette, Compact, Sponge, Puff } from "./palette";
import { Particles } from "./particles";
import { Portrait } from "./portrait";
import { captureStep } from "./capture";

const { clamp, lerp, smoothstep } = THREE.MathUtils;
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeOutBack = (t: number) => 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2);
const seg = (v: number, a: number, b: number) => clamp((v - a) / (b - a), 0, 1);

type V3 = [number, number, number];
type Item = { key: string; rest: V3; rot: V3; from: V3; delay: number; out: V3 };

/** Rest pose, entry path and scatter direction (used when the camera pushes through) for each object. */
const ITEMS: Record<string, Item> = {
  palette: { key: "palette", rest: [0.4, 0.0, 0], rot: [0.95, -0.35, 0.06], from: [0.6, -3.4, -0.6], delay: 0.08, out: [0.5, -2.8, 0] },
  compact: { key: "compact", rest: [-1.05, -0.95, 0.4], rot: [0.95, 0.45, -0.12], from: [-2.4, -3.6, 0.4], delay: 0.16, out: [-3.2, -2.2, 0] },
  powder: { key: "powder", rest: [1.1, 1.15, 0.9], rot: [0.2, 0.15, 0.85], from: [4.6, 3.2, 0.9], delay: 0, out: [3.4, 2.6, 0] },
  blush: { key: "blush", rest: [0.25, -1.5, 0.7], rot: [0.3, 0.2, -1.35], from: [-4.2, -2.2, 0.7], delay: 0.06, out: [-1.5, -3.4, 0] },
  fan: { key: "fan", rest: [2.1, -0.4, 0.5], rot: [0.3, -0.2, -0.4], from: [4.8, -1.4, 0.5], delay: 0.12, out: [3.8, -1.2, 0] },
  sponge: { key: "sponge", rest: [-0.95, 0.75, -0.3], rot: [0.3, 0, 0.6], from: [-4.2, 1.6, -0.3], delay: 0.2, out: [-3.6, 2.2, 0] },
  puff: { key: "puff", rest: [1.5, -1.4, 1.0], rot: [0.75, 0, 0.1], from: [1.6, -3.9, 1.0], delay: 0.22, out: [1.6, -3.4, 0] },
};

export type KitSceneProps = {
  intro: React.RefObject<number>; // 0..1 opener (time based)
  progress: React.RefObject<number>; // 0..1 camera push-through (scroll)
  mobile: boolean;
  detail: number; // 1 high, 0.5 low
  portrait: { src: string; size: [number, number] };
  onReady?: () => void;
};

export function KitScene({ intro, progress, mobile, detail, portrait, onReady }: KitSceneProps) {
  const groups = useRef<Record<string, THREE.Group | null>>({});
  const paletteLid = useRef<THREE.Group>(null);
  const compactLid = useRef<THREE.Group>(null);
  const rig = useRef<THREE.Group>(null);
  const root = useRef<THREE.Group>(null);
  const cam = useRef<THREE.PerspectiveCamera>(null);
  const pans = useRef<THREE.MeshPhysicalMaterial[]>([]);
  const reveal = useRef(0);
  const frames = useRef(0);
  const look = useRef(new THREE.Vector2());
  const base = useMemo(() => (mobile ? { x: -0.2, y: 1.45, s: 0.43 } : { x: 1.55, y: 0.05, s: 0.7 }), [mobile]);
  const puffWorld: V3 = [base.x + ITEMS.puff.rest[0] * base.s, base.y + ITEMS.puff.rest[1] * base.s, ITEMS.puff.rest[2] * base.s];

  const clock = useRef(0);
  useFrame((state, rawDt) => {
    if (frames.current++ === 2) onReady?.();
    const dt = captureStep(rawDt);
    clock.current += dt;
    // hidden while the brush intro covers the page (the canvas is raised above it then)
    if (root.current) root.current.visible = !introState.covering;
    const e = intro.current ?? 0;
    const p = progress.current ?? 0;
    const t = clock.current;
    const push = easeOut(seg(p, 0.0, 0.95));
    // portrait condenses out of the powder while the kit is still passing the lens; p > 1 hands over to the DOM
    reveal.current = p > 1 ? 2 : smoothstep(p, 0.12, 0.82);

    // pointer parallax (desktop) / idle sway (touch)
    const tx = mobile ? Math.sin(t * 0.3) * 0.15 : state.pointer.x;
    const ty = mobile ? Math.cos(t * 0.25) * 0.1 : state.pointer.y;
    look.current.lerp({ x: tx, y: ty } as THREE.Vector2, Math.min(1, dt * 2.5));
    if (rig.current) {
      rig.current.rotation.y = look.current.x * 0.12;
      rig.current.rotation.x = -look.current.y * 0.07;
    }
    if (cam.current) {
      cam.current.position.z = lerp(mobile ? 7.2 : 6, 0.6, push);
      cam.current.position.y = lerp(0.15, 0.05, push);
      cam.current.position.x = lerp(0, base.x * 0.6, push);
    }

    for (const it of Object.values(ITEMS)) {
      const g = groups.current[it.key];
      if (!g) continue;
      const k = easeOutBack(seg(e, it.delay, it.delay + 0.7));
      const f = Math.sin(t * 0.6 + it.delay * 30) * 0.04 * (1 - push);
      // scatter outward past the lens as the camera pushes through
      const sc = push * push;
      g.position.set(
        lerp(it.from[0], it.rest[0], k) + it.out[0] * sc,
        lerp(it.from[1], it.rest[1], k) + f + it.out[1] * sc,
        lerp(it.from[2], it.rest[2], k) + 1.2 * sc,
      );
      g.rotation.set(it.rot[0] + sc * 0.6, it.rot[1] + Math.sin(t * 0.4 + it.delay * 9) * 0.05 + sc * 0.8, it.rot[2] + (1 - k) * 0.9);
      g.visible = sc < 0.995;
    }
    const lid = easeOutBack(seg(e, 0.35, 1));
    if (paletteLid.current) paletteLid.current.rotation.x = -1.95 * lid;
    if (compactLid.current) compactLid.current.rotation.x = -1.75 * easeOutBack(seg(e, 0.45, 1));
    // pressed shimmer glints as the light moves
    pans.current.forEach((m, i) => {
      if (m.emissiveMap) m.emissiveIntensity = 0.25 + 0.35 * Math.max(0, Math.sin(t * 1.2 + i * 1.7 + look.current.x * 3));
      m.emissiveMap?.offset.set(Math.sin(t * 0.05 + i) * 0.2, 0);
    });
  });

  const set = (k: string) => (g: THREE.Group | null) => void (groups.current[k] = g);
  const brush = (k: BrushKind) => (
    <group ref={set(k)} key={k}>
      <group scale={k === "powder" ? 1 : 0.95}>
        <Brush kind={k} detail={detail} />
      </group>
    </group>
  );

  return (
    <>
      <PerspectiveCamera ref={cam} makeDefault position={[0, 0.15, 6]} fov={mobile ? 40 : 32} near={0.1} far={40} />
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={3} color="#ffe2c4" position={[0, 4, 3]} scale={[8, 3, 1]} rotation-x={Math.PI / 2.4} />
        <Lightformer form="rect" intensity={2.2} color="#ffb7a8" position={[-5, 0.5, 1]} scale={[2, 6, 1]} rotation-y={Math.PI / 2} />
        <Lightformer form="rect" intensity={1.6} color="#f3d39a" position={[5, 1, -1]} scale={[2, 6, 1]} rotation-y={-Math.PI / 2} />
        <Lightformer form="ring" intensity={1.2} color="#ffffff" position={[0, 0, 6]} scale={2} />
        <Lightformer form="rect" intensity={0.7} color="#f6d9c6" position={[0, 1, 8]} scale={[12, 6, 1]} rotation-y={Math.PI} />
      </Environment>
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 5, 6]} intensity={2.4} color="#ffe6cc" />
      <pointLight position={[-3, 1.5, 2.5]} intensity={8} color="#ff9fae" distance={9} />

      <group ref={root}>
      <Portrait src={portrait.src} imgSize={portrait.size} reveal={reveal} />

      <group ref={rig}>
        <group position={[base.x, base.y, 0]} scale={base.s}>
          <group ref={set("palette")}>
            <Palette ref={paletteLid} onPans={(m) => (pans.current = m)} />
          </group>
          <group ref={set("compact")} scale={0.95}>
            <Compact ref={compactLid} />
          </group>
          {(["powder", "blush", "fan"] as BrushKind[]).map(brush)}
          <group ref={set("sponge")}>
            <Sponge />
          </group>
          <group ref={set("puff")}>
            <Puff />
          </group>
        </group>
      </group>
      <Particles count={Math.round(5200 * detail)} powder={Math.round(260 * detail)} intro={intro} progress={progress} origin={puffWorld} />
      </group>
    </>
  );
}
