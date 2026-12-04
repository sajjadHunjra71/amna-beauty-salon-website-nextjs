"use client";

import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { noiseGLSL } from "./shaders";

const vert = /* glsl */ `
uniform float uAngle; uniform float uRadius; uniform float uRot; uniform float uVel; uniform float uInside; uniform float uCardW;
varying vec2 vUv; varying float vFacing;
void main(){
  vUv = uv;
  vec3 p = position;
  float a = uAngle + uRot + p.x / uRadius;
  // velocity bends the card like paper
  p.y += sin(uv.x*3.14159) * uVel * 0.18;
  float r = uRadius + (uInside>0.5 ? 0.0 : 0.0);
  vec3 w = vec3(sin(a)*r, p.y, cos(a)*r);
  if (uInside>0.5) w.z = -w.z;
  vFacing = cos(a);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(w,1.0);
}
`;

const frag = /* glsl */ `
precision highp float;
uniform sampler2D uTex; uniform vec2 uImg; uniform vec2 uCard; uniform float uActive; uniform float uTime; uniform vec3 uFog;
varying vec2 vUv; varying float vFacing;
${noiseGLSL}
void main(){
  vec2 uv = coverUv(vUv, uCard, uImg);
  uv = (uv-0.5)*(1.0-0.06*uActive)+0.5;
  vec3 col = texture2D(uTex, uv).rgb;
  // depth: cards at the back sink into the background colour
  float f = smoothstep(-0.6, 0.95, vFacing);
  col = mix(uFog, col, 0.18 + 0.82*f);
  // thin antique-gold frame on the active card
  vec2 e = min(vUv, 1.0-vUv) * uCard / uCard.y;
  float frame = (1.0-smoothstep(0.0,0.006,min(e.x,e.y))) * uActive;
  col = mix(col, vec3(0.83,0.69,0.42), frame);
  gl_FragColor = vec4(col, 1.0);
}
`;

export type RingItem = { src: string; size: [number, number] };

type Props = {
  items: RingItem[];
  radius: number;
  cardW: number;
  cardH: number;
  inside?: boolean;
  fog: string;
  rotation: React.RefObject<number>; // current angle (radians), driven by the DOM controller
  velocity: React.RefObject<number>;
  active?: React.RefObject<number>;
};

function Card({ item, index, count, props }: { item: RingItem; index: number; count: number; props: Props }) {
  const tex = useTexture(item.src);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      uTex: { value: tex },
      uImg: { value: new THREE.Vector2(...item.size) },
      uCard: { value: new THREE.Vector2(props.cardW, props.cardH) },
      uAngle: { value: (index / count) * Math.PI * 2 },
      uRadius: { value: props.radius },
      uRot: { value: 0 },
      uVel: { value: 0 },
      uInside: { value: props.inside ? 1 : 0 },
      uCardW: { value: props.cardW },
      uActive: { value: 0 },
      uTime: { value: 0 },
      uFog: { value: new THREE.Color(props.fog) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [tex],
  );
  useFrame((_, dt) => {
    const u = mat.current?.uniforms;
    if (!u) return;
    u.uRot.value = props.inside ? -(props.rotation.current ?? 0) : props.rotation.current ?? 0;
    u.uVel.value = props.velocity.current ?? 0;
    u.uTime.value += dt;
    const isActive = props.active && props.active.current === index ? 1 : 0;
    u.uActive.value += (isActive - u.uActive.value) * 0.1;
  });
  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[props.cardW, props.cardH, 48, 8]} />
      <shaderMaterial ref={mat} vertexShader={vert} fragmentShader={frag} uniforms={uniforms} side={THREE.DoubleSide} />
    </mesh>
  );
}

export function PhotoRing(props: Props) {
  return (
    <group>
      {props.items.map((it, i) => (
        <Card key={it.src + i} item={it} index={i} count={props.items.length} props={props} />
      ))}
    </group>
  );
}
