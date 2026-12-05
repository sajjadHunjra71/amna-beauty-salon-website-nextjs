"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";
import { BEATS } from "./intro-config";
import { brushPoint, flightU, pathFrame } from "./path";
import { MakeupBrush3D, type MakeupBrush3DHandle } from "./makeup-brush-3d";
import { GlitterTrail, type TrailEmitter } from "./glitter-trail";

export type IntroSceneProps = {
  /** Intro clock in seconds, advanced by the GSAP timeline in BeautyIntro. */
  time: React.RefObject<number>;
  mobile: boolean;
  detail: number;
  onReady?: () => void;
};

const FOV = 35;
const CAM_Z = 6;
const smooth = (x: number, a: number, b: number) => THREE.MathUtils.smoothstep(x, a, b);

const speckVert = /* glsl */ `
uniform float uTime; uniform float uPx; uniform float uA;
attribute float aSeed; varying float vA;
void main(){
  vec3 p = position;
  p.y += sin(uTime*0.35 + aSeed*30.0)*0.05 + uTime*0.03*(0.5+aSeed);
  p.x += cos(uTime*0.3 + aSeed*20.0)*0.04;
  vec4 mv = modelViewMatrix*vec4(p,1.0);
  gl_Position = projectionMatrix*mv;
  gl_PointSize = (1.0 + aSeed*1.6)*uPx*(6.0/max(0.5,-mv.z));
  vA = uA*(0.35 + 0.65*pow(max(0.0, sin(uTime*(0.8+aSeed*1.5) + aSeed*40.0)), 3.0));
}`;
const speckFrag = /* glsl */ `
varying float vA;
void main(){ float d = length(gl_PointCoord-0.5); gl_FragColor = vec4(vec3(0.95,0.82,0.58), smoothstep(0.5,0.0,d)*vA);
  #include <colorspace_fragment>
}`;

/** A few faint gold specks hanging in the velvet light. */
function Specks({ count, time, halfW, halfH }: { count: number; time: React.RefObject<number>; halfW: number; halfH: number }) {
  const dpr = useThree((s) => s.viewport.dpr);
  const { geo, mat } = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const seed = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos.set([(Math.random() * 2 - 1) * halfW * 1.1, (Math.random() * 2 - 1) * halfH * 1.05, -Math.random() * 2], i * 3);
      seed[i] = Math.random();
    }
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
    const m = new THREE.ShaderMaterial({ vertexShader: speckVert, fragmentShader: speckFrag, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uTime: { value: 0 }, uPx: { value: 1 }, uA: { value: 0 } } });
    return { geo: g, mat: m };
  }, [count, halfW, halfH]);
  useEffect(
    () => () => {
      geo.dispose();
      mat.dispose();
    },
    [geo, mat],
  );
  useFrame(() => {
    const t = time.current ?? 0;
    mat.uniforms.uTime.value = t;
    mat.uniforms.uPx.value = dpr;
    mat.uniforms.uA.value = smooth(t, 0.05, 0.5) * (1 - smooth(t, BEATS.exit, BEATS.end - 0.1)) * 0.8;
  });
  return <points geometry={geo} material={mat} frustumCulled={false} />;
}

const UP = new THREE.Vector3(0, 1, 0);
const TO_CAM = new THREE.Vector3(0, 0, 1);

/** Velvet opening, one rose-gold brush on one arc, and its glitter trail. Everything is driven by `time`. */
export function IntroScene({ time, mobile, detail, onReady }: IntroSceneProps) {
  const size = useThree((s) => s.size);
  const halfH = Math.tan((FOV / 2) * THREE.MathUtils.DEG2RAD) * CAM_Z;
  const frame = useMemo(() => pathFrame(halfH, size.width / Math.max(1, size.height), mobile), [halfH, size.width, size.height, mobile]);
  const brush = useRef<MakeupBrush3DHandle>(null);
  const emitter = useRef<TrailEmitter>({ tip: new THREE.Vector3(), on: false });
  const pull = useRef(0);
  const fade = useRef(1);
  const frames = useRef(0);
  const tmp = useMemo(() => ({ a: new THREE.Vector3(), b: new THREE.Vector3(), axis: new THREE.Vector3(), inward: new THREE.Vector3(), q: new THREE.Quaternion(), roll: new THREE.Quaternion(), started: false }), []);

  useFrame((_, dt) => {
    if (frames.current++ === 2) onReady?.();
    const t = time.current ?? 0;
    const g = brush.current?.root;
    if (!g) return;
    const u = flightU(t);
    brushPoint(frame, u, g.position);
    // heading from a short look-ahead along the path (no flips at the joins)
    brushPoint(frame, Math.min(1, u + 0.012), tmp.a);
    brushPoint(frame, Math.max(0, u - 0.012), tmp.b);
    tmp.a.sub(tmp.b);
    if (tmp.a.lengthSq() > 1e-8) {
      tmp.a.normalize();
      tmp.inward.set(frame.cx - g.position.x, frame.cy - g.position.y, 0).normalize();
      // tips lead the stroke, angled a little toward the lens so the bristles read
      tmp.axis.copy(tmp.a).multiplyScalar(0.85).addScaledVector(TO_CAM, 0.42).addScaledVector(tmp.inward, 0.12).normalize();
      tmp.q.setFromUnitVectors(UP, tmp.axis);
      tmp.roll.setFromAxisAngle(UP, t * 0.6);
      tmp.q.multiply(tmp.roll);
      if (!tmp.started) g.quaternion.copy(tmp.q);
      else g.quaternion.slerp(tmp.q, Math.min(1, dt * 7));
      tmp.started = true;
    }
    // soft bristles: the tuft lags a hair behind turns and breathes slightly
    const tuft = brush.current?.tuft;
    if (tuft) {
      tuft.rotation.x = Math.sin(t * 2.2) * 0.025;
      tuft.rotation.z = Math.cos(t * 1.7) * 0.02;
    }
    g.visible = u > 0 && u < 1;
    emitter.current.tip.copy(g.position);
    emitter.current.on = u > 0.02 && u < 0.995;
    pull.current = smooth(t, BEATS.logoIn - 0.1, BEATS.logoIn + 0.5) * (1 - smooth(t, BEATS.exit - 0.3, BEATS.exit));
    fade.current = 1 - smooth(t, BEATS.exit, BEATS.brushOut);
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, CAM_Z]} fov={FOV} near={0.1} far={30} />
      <Environment resolution={64} frames={1}>
        <Lightformer form="rect" intensity={4.5} color="#ffe3c8" position={[0, 4, 3]} scale={[8, 3, 1]} rotation-x={Math.PI / 2.4} />
        <Lightformer form="rect" intensity={2.4} color="#ffb3a6" position={[-5, 0.5, 1]} scale={[2, 6, 1]} rotation-y={Math.PI / 2} />
        <Lightformer form="rect" intensity={1.8} color="#f3d39a" position={[5, 1, -1]} scale={[2, 6, 1]} rotation-y={-Math.PI / 2} />
        <Lightformer form="ring" intensity={2} color="#ffffff" position={[0, 0, 6]} scale={2} />
        <Lightformer form="rect" intensity={1.2} color="#f6d9c6" position={[0, 1, 8]} scale={[12, 6, 1]} rotation-y={Math.PI} />
      </Environment>
      <ambientLight intensity={0.3} />
      <directionalLight position={[2.5, 4, 6]} intensity={2.6} color="#ffe6cc" />
      <directionalLight position={[-1, 2, -4]} intensity={1.6} color="#ffc9b8" />
      <pointLight position={[-2.5, 1.2, 2.5]} intensity={6} color="#ff9fae" distance={9} />

      <Specks count={mobile ? 22 : 36} time={time} halfW={frame.halfW} halfH={frame.halfH} />
      <MakeupBrush3D ref={brush} detail={detail} scale={mobile ? 0.36 : 0.74} />
      <GlitterTrail emitter={emitter} time={time} capacity={Math.round((mobile ? 1100 : 2200) * Math.max(0.5, detail))} center={[frame.cx, frame.cy, 0]} pull={pull} fade={fade} />
    </>
  );
}
