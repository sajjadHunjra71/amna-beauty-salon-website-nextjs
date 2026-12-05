"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { softDotTexture } from "./materials";
import { captureStep } from "./capture";

const glitterVert = /* glsl */ `
uniform float uTime; uniform float uScroll; uniform float uIntro; uniform float uPx;
attribute float aSeed; attribute float aSize; attribute vec3 aColor;
varying vec3 vColor; varying float vTw; varying float vA;
void main(){
  vec3 p = position;
  float t = uTime*0.12 + aSeed*6.283;
  // slow curling drift, like glitter suspended in warm air
  p.x += sin(t*1.3 + p.y*0.8)*0.18;
  p.y += sin(t*0.9 + aSeed*12.0)*0.22 - uScroll*0.6*(0.5+aSeed);
  p.z += cos(t*1.1 + p.x*0.6)*0.16 + uScroll*4.5*(0.4+aSeed);
  vec4 mv = modelViewMatrix*vec4(p,1.0);
  gl_Position = projectionMatrix*mv;
  gl_PointSize = aSize*1.6*uPx*(6.0/max(0.4,-mv.z));
  // twinkle: each flake catches the light briefly
  vTw = pow(max(0.0, sin(uTime*(1.5+aSeed*3.0)+aSeed*40.0)), 10.0);
  vColor = aColor;
  vA = uIntro*smoothstep(0.2,1.2,-mv.z);
}`;
const glitterFrag = /* glsl */ `
varying vec3 vColor; varying float vTw; varying float vA;
void main(){
  vec2 c = gl_PointCoord-0.5;
  float d = length(c);
  float core = smoothstep(0.5,0.0,d);
  // 4-point star glint on twinkle
  float star = max(smoothstep(0.06,0.0,abs(c.x))*smoothstep(0.5,0.0,abs(c.y)), smoothstep(0.06,0.0,abs(c.y))*smoothstep(0.5,0.0,abs(c.x)));
  float a = core*0.55 + (core*0.9+star*0.9)*vTw;
  gl_FragColor = vec4(vColor*(0.6+vTw*1.6), a*vA);
}`;

const powderVert = /* glsl */ `
uniform float uBurst; uniform float uTime; uniform float uPx; uniform vec3 uOrigin;
attribute vec3 aDir; attribute float aSeed;
varying float vA;
void main(){
  float b = uBurst;
  vec3 p = uOrigin + aDir*(0.2 + b*(2.5+aSeed*4.0));
  p.y += sin(uTime*0.4+aSeed*20.0)*0.1*b;
  vec4 mv = modelViewMatrix*vec4(p,1.0);
  gl_Position = projectionMatrix*mv;
  gl_PointSize = (40.0+aSeed*90.0)*uPx*(1.0+b*2.0)*(4.0/max(0.3,-mv.z));
  vA = smoothstep(0.0,0.25,b)*(1.0-smoothstep(0.65,1.0,b))*0.4*smoothstep(0.15,0.8,-mv.z);
}`;
const powderFrag = /* glsl */ `
uniform sampler2D uTex; uniform vec3 uColor; varying float vA;
void main(){ float a = texture2D(uTex, gl_PointCoord).a; gl_FragColor = vec4(uColor, a*vA); }`;

/** Champagne glitter suspended in the light, plus a powder cloud that bursts from the puff on scroll. */
export function Particles({ count, powder, intro, progress, origin }: { count: number; powder: number; intro: React.RefObject<number>; progress: React.RefObject<number>; origin: [number, number, number] }) {
  const glitter = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const seed = new Float32Array(count);
    const size = new Float32Array(count);
    const col = new Float32Array(count * 3);
    const tints = ["#f3dca6", "#d9b97a", "#fff1d6", "#e8b9b0", "#c99a5b"].map((c) => new THREE.Color(c));
    for (let i = 0; i < count; i++) {
      pos.set([(Math.random() - 0.5) * 9, (Math.random() - 0.5) * 6, (Math.random() - 0.5) * 6 - 0.5], i * 3);
      seed[i] = Math.random();
      size[i] = 0.6 + Math.random() * Math.random() * 3.2;
      const t = tints[(Math.random() * tints.length) | 0];
      col.set([t.r, t.g, t.b], i * 3);
    }
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
    g.setAttribute("aSize", new THREE.BufferAttribute(size, 1));
    g.setAttribute("aColor", new THREE.BufferAttribute(col, 3));
    return g;
  }, [count]);
  const cloud = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(powder * 3);
    const dir = new Float32Array(powder * 3);
    const seed = new Float32Array(powder);
    const v = new THREE.Vector3();
    for (let i = 0; i < powder; i++) {
      v.randomDirection();
      v.z = Math.abs(v.z) * 1.4 + 0.2; // bias toward the camera
      v.y = v.y * 0.7 + 0.15;
      dir.set([v.x, v.y, v.z], i * 3);
      seed[i] = Math.random();
    }
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aDir", new THREE.BufferAttribute(dir, 3));
    g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
    return g;
  }, [powder]);
  const gMat = useMemo(
    () => new THREE.ShaderMaterial({ vertexShader: glitterVert, fragmentShader: glitterFrag, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uTime: { value: 0 }, uScroll: { value: 0 }, uIntro: { value: 0 }, uPx: { value: 1 } } }),
    [],
  );
  const pMat = useMemo(
    () => new THREE.ShaderMaterial({ vertexShader: powderVert, fragmentShader: powderFrag, transparent: true, depthWrite: false, uniforms: { uBurst: { value: 0 }, uTime: { value: 0 }, uPx: { value: 1 }, uOrigin: { value: new THREE.Vector3(...origin) }, uTex: { value: softDotTexture() }, uColor: { value: new THREE.Color("#f7e6d6") } } }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );
  useEffect(() => () => [glitter, cloud, gMat, pMat].forEach((o) => o.dispose()), [glitter, cloud, gMat, pMat]);
  const ref = useRef<THREE.Points>(null);
  useFrame((state, rawDt) => {
    const dt = captureStep(rawDt);
    const p = progress.current ?? 0;
    const px = state.viewport.dpr;
    gMat.uniforms.uTime.value += dt;
    gMat.uniforms.uScroll.value = p;
    gMat.uniforms.uIntro.value = (intro.current ?? 0) * (1 - THREE.MathUtils.smoothstep(p, 0.75, 1));
    gMat.uniforms.uPx.value = px;
    pMat.uniforms.uTime.value += dt;
    pMat.uniforms.uBurst.value = THREE.MathUtils.smoothstep(p, 0.12, 0.85);
    pMat.uniforms.uPx.value = px;
  });
  return (
    <>
      <points ref={ref} geometry={glitter} material={gMat} frustumCulled={false} />
      <points geometry={cloud} material={pMat} frustumCulled={false} renderOrder={5} />
    </>
  );
}
