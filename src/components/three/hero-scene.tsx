"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { heroFrag, heroVert } from "./shaders";

type Props = {
  src: string;
  imgSize: [number, number];
  progress: React.RefObject<number>; // 0 at top, 1 when hero scrolled out
  reveal: React.RefObject<number>; // 0..1 intro wash
  onReady?: () => void;
};

export function HeroScene({ src, imgSize, progress, reveal, onReady }: Props) {
  const tex = useTexture(src);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  const { size } = useThree();
  const frames = useRef(0);
  const mat = useRef<THREE.ShaderMaterial>(null);
  const mouse = useRef(new THREE.Vector2(0.7, 0.5));
  const hover = useRef(0);
  const lastMove = useRef(0);

  const uniforms = useMemo(
    () => ({
      uTex: { value: tex },
      uRes: { value: new THREE.Vector2(1, 1) },
      uImg: { value: new THREE.Vector2(...imgSize) },
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.7, 0.5) },
      uHover: { value: 0 },
      uScroll: { value: 0 },
      uReveal: { value: 0 },
      uFocusY: { value: 0.15 },
      uScrim: { value: new THREE.Vector2(0, 0) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [tex],
  );

  useFrame((state, dt) => {
    const u = mat.current?.uniforms;
    if (!u) return;
    u.uTime.value += dt;
    if (frames.current++ === 2) onReady?.();
    u.uRes.value.set(size.width, size.height);
    // pointer in view space (View sets state.pointer relative to its rect)
    const p = state.pointer;
    const target = new THREE.Vector2(p.x * 0.5 + 0.5, p.y * 0.5 + 0.5);
    if (target.distanceTo(mouse.current) > 0.002) lastMove.current = state.clock.elapsedTime;
    mouse.current.lerp(target, 0.08);
    const moving = state.clock.elapsedTime - lastMove.current < 0.6 ? 1 : 0;
    hover.current += (moving - hover.current) * 0.04;
    u.uMouse.value.copy(mouse.current);
    u.uHover.value = hover.current;
    u.uScroll.value = progress.current ?? 0;
    u.uReveal.value = reveal.current ?? 1;
    const wide = size.width > size.height;
    u.uScrim.value.set(wide ? 0.25 : 0, wide ? 0.15 : 0.85);
  });

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial ref={mat} vertexShader={heroVert} fragmentShader={heroFrag} uniforms={uniforms} depthTest={false} />
    </mesh>
  );
}
