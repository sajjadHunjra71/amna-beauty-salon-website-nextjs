"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, Lightformer, PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";
import { Palette } from "@/scenes/kit/palette";
import { Brush } from "@/scenes/kit/brush";
import { softDotTexture } from "@/scenes/kit/materials";
import { captureStep } from "@/scenes/kit/capture";
import { LOOKS } from "./looks";

const { clamp, lerp, smoothstep } = THREE.MathUtils;

/** Pan centre in palette-local space (matches Palette's 4x3 grid). */
const panPos = (i: number) => new THREE.Vector3(((i % 4) - 1.5) * 0.34, 0.07, (Math.floor(i / 4) - 1) * 0.32 + 0.04);

const puffVert = /* glsl */ `
uniform float uBurst; uniform float uPx; uniform vec3 uOrigin;
attribute vec3 aDir; attribute float aSeed; varying float vA;
void main(){
  vec3 p = uOrigin + aDir*(0.02 + uBurst*(0.25+aSeed*0.45));
  p.y += uBurst*uBurst*0.25*aSeed;
  vec4 mv = modelViewMatrix*vec4(p,1.0);
  gl_Position = projectionMatrix*mv;
  gl_PointSize = (14.0+aSeed*30.0)*uPx*(1.0+uBurst)*(3.0/max(0.3,-mv.z));
  vA = sin(clamp(uBurst,0.0,1.0)*3.14159)*0.55;
}`;
const puffFrag = /* glsl */ `uniform sampler2D uTex; uniform vec3 uColor; varying float vA;
void main(){ gl_FragColor = vec4(uColor, texture2D(uTex, gl_PointCoord).a*vA); }`;

export type MakeupSceneProps = { progress: React.RefObject<number>; mobile: boolean; detail: number };

/** Open palette seen from above; an eyeshadow brush travels to each look's pan, dips, and lifts a puff of pigment. */
export function MakeupScene({ progress, mobile, detail }: MakeupSceneProps) {
  const lid = useRef<THREE.Group>(null);
  const brush = useRef<THREE.Group>(null);
  const pans = useRef<THREE.MeshPhysicalMaterial[]>([]);
  const palette = useRef<THREE.Group>(null);
  const tip = useRef(new THREE.Vector3());
  const time = useRef(0);
  const count = Math.round(160 * detail);
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const dir = new Float32Array(count * 3);
    const seed = new Float32Array(count);
    const v = new THREE.Vector3();
    for (let i = 0; i < count; i++) {
      v.randomDirection();
      v.y = Math.abs(v.y) + 0.3;
      dir.set([v.x, v.y, v.z], i * 3);
      seed[i] = Math.random();
    }
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    g.setAttribute("aDir", new THREE.BufferAttribute(dir, 3));
    g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
    return g;
  }, [count]);
  const mat = useMemo(
    () => new THREE.ShaderMaterial({ vertexShader: puffVert, fragmentShader: puffFrag, transparent: true, depthWrite: false, uniforms: { uBurst: { value: 0 }, uPx: { value: 1 }, uOrigin: { value: new THREE.Vector3() }, uTex: { value: softDotTexture() }, uColor: { value: new THREE.Color() } } }),
    [],
  );
  useEffect(() => () => {
    geo.dispose();
    mat.dispose();
  }, [geo, mat]);

  const place = mobile ? { x: -0.15, y: 0, z: 0.05, s: 0.4 } : { x: -0.2, y: 0, z: 0.1, s: 0.58 };

  useFrame((state, rawDt) => {
    const dt = captureStep(rawDt);
    time.current += dt;
    const t = time.current;
    const p = clamp(progress.current ?? 0, 0, 0.9999) * LOOKS.length; // 0..3
    const i = Math.floor(p);
    const f = p - i;
    const look = LOOKS[i];
    if (lid.current) lid.current.rotation.x = -1.95;
    if (palette.current) palette.current.rotation.y = Math.sin(t * 0.25) * 0.04 + state.pointer.x * 0.06;

    // brush path: glide to the pan (0..0.35), dip (0.35..0.55), lift and hover (0.55..1)
    const pan = panPos(look.pan).multiplyScalar(place.s).add(new THREE.Vector3(place.x, place.y, place.z));
    const prev = i > 0 ? panPos(LOOKS[i - 1].pan).multiplyScalar(place.s).add(new THREE.Vector3(place.x, place.y, place.z)) : new THREE.Vector3(place.x + 0.9, 0, place.z + 0.6);
    const glide = smoothstep(f, 0.0, 0.35);
    const dip = smoothstep(f, 0.3, 0.42) * (1 - smoothstep(f, 0.48, 0.62));
    const tx = lerp(prev.x, pan.x, glide);
    const tz = lerp(prev.z, pan.z, glide);
    const hover = 0.55 + Math.sin(t * 1.4) * 0.025;
    const ty = pan.y + lerp(hover * place.s * 1.4, 0.04, dip) + Math.sin(glide * Math.PI) * 0.25;
    tip.current.set(tx, ty, tz);
    if (brush.current) {
      brush.current.position.copy(tip.current);
      brush.current.rotation.set(Math.PI - 0.55 - dip * 0.1, 0.5, 0.25 + Math.sin(t * 0.8) * 0.03 + dip * 0.15);
    }
    // pigment lifts as the brush leaves the pan
    const burst = smoothstep(f, 0.42, 0.95);
    mat.uniforms.uBurst.value = burst;
    mat.uniforms.uOrigin.value.copy(pan);
    mat.uniforms.uColor.value.set(look.pigment).lerp(new THREE.Color("#ffffff"), 0.12);
    mat.uniforms.uPx.value = state.viewport.dpr;
    pans.current.forEach((m, k) => {
      const on = look.glint.includes(k) ? 1 : 0;
      m.emissiveIntensity = lerp(m.emissiveIntensity, on * (0.6 + 0.3 * Math.sin(t * 2 + k)), Math.min(1, dt * 4));
      if (!m.emissiveMap) m.emissive.set(on ? look.pigment : "#000000").multiplyScalar(on ? 0.25 : 0);
    });
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={mobile ? [0, 3.6, 2.4] : [0, 3.7, 3.3]} fov={mobile ? 40 : 32} onUpdate={(c) => c.lookAt(0, 0, mobile ? -0.2 : 0)} />
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={3} color="#ffe2c4" position={[0, 5, 2]} scale={[8, 4, 1]} rotation-x={Math.PI / 2.2} />
        <Lightformer form="rect" intensity={1.8} color="#ffb7a8" position={[-5, 1, 0]} scale={[2, 6, 1]} rotation-y={Math.PI / 2} />
        <Lightformer form="rect" intensity={1.2} color="#f3d39a" position={[5, 1, 0]} scale={[2, 6, 1]} rotation-y={-Math.PI / 2} />
        <Lightformer form="rect" intensity={0.7} color="#f6d9c6" position={[0, 1, 7]} scale={[12, 6, 1]} rotation-y={Math.PI} />
      </Environment>
      <ambientLight intensity={0.35} />
      <directionalLight position={[2, 6, 4]} intensity={2.2} color="#ffe6cc" />
      <group ref={palette} position={[place.x, place.y, place.z]} scale={place.s}>
        <Palette ref={lid} onPans={(m) => (pans.current = m)} />
      </group>
      <group ref={brush}>
        <group position={[0, -0.02, 0]} scale={0.6 * place.s}>
          <Brush kind="blush" detail={detail * 0.6} />
        </group>
      </group>
      <points geometry={geo} material={mat} frustumCulled={false} />
    </>
  );
}
