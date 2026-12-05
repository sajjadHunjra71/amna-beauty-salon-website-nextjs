"use client";

import { useEffect, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { noiseGLSL } from "@/components/three/shaders";
import { captureStep } from "./capture";

const vert = /* glsl */ `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.999,1.0); }`;
const frag = /* glsl */ `
precision highp float;
uniform sampler2D uTex; uniform vec2 uRes; uniform vec2 uImg; uniform float uReveal; uniform float uTime; uniform float uFocusY;
varying vec2 vUv;
${noiseGLSL}
void main(){
  vec2 uv = vUv;
  vec2 cuv = coverUv(uv, uRes, uImg);
  float spare = 1.0 - (coverUv(vec2(1.0), uRes, uImg).y - coverUv(vec2(0.0), uRes, uImg).y);
  cuv.y += spare*uFocusY;
  float zoom = 1.0 + (1.0-min(uReveal,1.0))*0.22;
  cuv = (cuv-0.5)/zoom + 0.5;
  vec3 col = texture2D(uTex, cuv).rgb;
  // powder dissolve: the portrait condenses out of the powder cloud from the centre
  vec2 asp = vec2(uRes.x/uRes.y, 1.0);
  float field = length((uv-0.5)*asp)*0.9 + fbm(uv*3.0 + uTime*0.05)*0.35;
  float fade = 1.0 - step(1.5, uReveal);
  float rv = min(uReveal, 1.0);
  float edge = rv*1.6 - 0.2;
  float m = 1.0 - smoothstep(edge-0.25, edge, field);
  float rim = (smoothstep(edge-0.25, edge-0.12, field) - smoothstep(edge-0.12, edge, field)) * (1.0-rv);
  col += vec3(0.95,0.85,0.7)*rim*0.35;
  gl_FragColor = vec4(col, m*fade);
  #include <colorspace_fragment>
}`;

/** Bridal portrait drawn full-view behind the kit; revealed through the powder as the camera moves in. */
export function Portrait({ src, imgSize, reveal }: { src: string; imgSize: [number, number]; reveal: React.RefObject<number> }) {
  const tex = useTexture(src);
  tex.colorSpace = THREE.SRGBColorSpace;
  const { size } = useThree();
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: vert,
        fragmentShader: frag,
        transparent: true,
        depthWrite: false,
        uniforms: { uTex: { value: tex }, uRes: { value: new THREE.Vector2(1, 1) }, uImg: { value: new THREE.Vector2(...imgSize) }, uReveal: { value: 0 }, uTime: { value: 0 }, uFocusY: { value: 0.25 } },
      }),
    [tex, imgSize],
  );
  useEffect(() => () => mat.dispose(), [mat]);
  useFrame((_, dt) => {
    mat.uniforms.uTime.value += captureStep(dt);
    mat.uniforms.uRes.value.set(size.width, size.height);
    mat.uniforms.uReveal.value = reveal.current ?? 0;
  });
  return (
    <mesh frustumCulled={false} renderOrder={-1} material={mat}>
      <planeGeometry args={[2, 2]} />
    </mesh>
  );
}
