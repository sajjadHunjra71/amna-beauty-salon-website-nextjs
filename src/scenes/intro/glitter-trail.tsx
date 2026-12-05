"use client";

import { useEffect, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const vert = /* glsl */ `
uniform float uTime; uniform float uPx; uniform float uPull; uniform vec3 uCenter;
attribute float aBirth; attribute float aSeed; attribute vec3 aVel;
varying float vA; varying float vTw; varying vec3 vColor;
void main(){
  float life = 0.9 + aSeed*0.9;
  float age = uTime - aBirth;
  float k = clamp(age/life, 0.0, 1.0);
  // drift a touch, settle under a whisper of gravity
  vec3 p = position + aVel*age + vec3(0.0, -0.09, 0.0)*age*age;
  // while the logo appears, the last of the trail draws in towards it
  p = mix(p, uCenter, uPull*smoothstep(0.0, 1.0, k)*0.45);
  vec4 mv = modelViewMatrix*vec4(p, 1.0);
  gl_Position = projectionMatrix*mv;
  float alive = step(0.0, age)*step(age, life);
  gl_PointSize = alive*(1.6 + aSeed*3.6)*uPx*(6.0/max(0.5, -mv.z))*(1.0 - 0.5*k);
  vTw = pow(max(0.0, sin(uTime*(5.0 + aSeed*7.0) + aSeed*60.0)), 8.0);
  vA = alive*pow(1.0 - k, 1.6);
  // rose gold, champagne and a little blush pink
  vColor = aSeed < 0.5 ? vec3(0.96, 0.70, 0.60) : aSeed < 0.85 ? vec3(0.98, 0.85, 0.62) : vec3(0.97, 0.72, 0.78);
}`;
const frag = /* glsl */ `
uniform float uFade; varying float vA; varying float vTw; varying vec3 vColor;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  float core = smoothstep(0.5, 0.0, d);
  float star = max(smoothstep(0.05,0.0,abs(c.x))*smoothstep(0.5,0.0,abs(c.y)), smoothstep(0.05,0.0,abs(c.y))*smoothstep(0.5,0.0,abs(c.x)));
  float a = core*core + star*0.7*vTw;
  gl_FragColor = vec4(vColor*(0.75 + vTw*0.9), a*vA*uFade);
  #include <colorspace_fragment>
}`;

const jitter = new THREE.Vector3();

export type TrailEmitter = {
  /** World position of the bristle tips this frame. */
  tip: THREE.Vector3;
  /** True while the brush is in flight and should leave glitter. */
  on: boolean;
};

type Props = {
  emitter: React.RefObject<TrailEmitter>;
  /** Intro clock in seconds; also the trail's time base so previews are deterministic. */
  time: React.RefObject<number>;
  capacity: number;
  center: [number, number, number];
  /** 0..1 pull towards the logo, 0..1 overall fade. Read every frame. */
  pull: React.RefObject<number>;
  fade: React.RefObject<number>;
};

/** Fine rose-gold glitter laid along the brush's real path: a ring buffer of points,
 *  emitted by distance travelled so the trail follows the stroke, faded in the shader. */
export function GlitterTrail({ emitter, time, capacity, center, pull, fade }: Props) {
  const dpr = useThree((s) => s.viewport.dpr);
  const { geo, mat, state } = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(capacity * 3);
    const birth = new Float32Array(capacity).fill(-100);
    const seed = new Float32Array(capacity);
    const vel = new Float32Array(capacity * 3);
    for (let i = 0; i < capacity; i++) seed[i] = Math.random();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute("aBirth", new THREE.BufferAttribute(birth, 1).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
    g.setAttribute("aVel", new THREE.BufferAttribute(vel, 3).setUsage(THREE.DynamicDrawUsage));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 50);
    const m = new THREE.ShaderMaterial({
      vertexShader: vert,
      fragmentShader: frag,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uTime: { value: 0 }, uPx: { value: 1 }, uPull: { value: 0 }, uCenter: { value: new THREE.Vector3() }, uFade: { value: 1 } },
    });
    return { geo: g, mat: m, state: { head: 0, carry: 0, last: new THREE.Vector3(), has: false } };
  }, [capacity]);

  useEffect(
    () => () => {
      geo.dispose();
      mat.dispose();
    },
    [geo, mat],
  );

  useFrame(() => {
    const t = time.current ?? 0;
    const e = emitter.current;
    mat.uniforms.uTime.value = t;
    mat.uniforms.uPx.value = dpr;
    mat.uniforms.uPull.value = pull.current ?? 0;
    mat.uniforms.uFade.value = fade.current ?? 1;
    (mat.uniforms.uCenter.value as THREE.Vector3).set(...center);
    if (!e) return;
    if (!e.on) {
      state.has = false;
      return;
    }
    if (!state.has) {
      state.last.copy(e.tip);
      state.has = true;
      return;
    }
    // emit by distance so density stays even whatever the frame rate or brush speed
    const dist = state.last.distanceTo(e.tip);
    state.carry += dist / 0.0035;
    const n = Math.min(90, Math.floor(state.carry));
    state.carry -= n;
    if (n > 0) {
      const pos = geo.attributes.position as THREE.BufferAttribute;
      const birth = geo.attributes.aBirth as THREE.BufferAttribute;
      const vel = geo.attributes.aVel as THREE.BufferAttribute;
      for (let k = 0; k < n; k++) {
        const i = state.head;
        state.head = (state.head + 1) % capacity;
        const f = (k + Math.random()) / n;
        // scattered in a soft ball around the tips, denser at the centre
        jitter.randomDirection().multiplyScalar(0.05 * Math.pow(Math.random(), 1.5));
        pos.setXYZ(
          i,
          THREE.MathUtils.lerp(state.last.x, e.tip.x, f) + jitter.x,
          THREE.MathUtils.lerp(state.last.y, e.tip.y, f) + jitter.y,
          THREE.MathUtils.lerp(state.last.z, e.tip.z, f) + jitter.z,
        );
        // born slightly staggered within the frame so the trail has no stepping
        birth.setX(i, t - (1 - f) * 0.016);
        vel.setXYZ(i, (Math.random() - 0.5) * 0.12, (Math.random() - 0.3) * 0.1, (Math.random() - 0.5) * 0.12);
      }
      pos.needsUpdate = birth.needsUpdate = vel.needsUpdate = true;
    }
    state.last.copy(e.tip);
  });

  return <points geometry={geo} material={mat} frustumCulled={false} />;
}
