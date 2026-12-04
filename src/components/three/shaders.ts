export const noiseGLSL = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec2 mod289(vec2 x){return x-floor(x*(1.0/289.0))*289.0;}
vec3 permute(vec3 x){return mod289(((x*34.0)+1.0)*x);}
float snoise(vec2 v){
  const vec4 C=vec4(0.211324865405187,0.366025403784439,-0.577350269189626,0.024390243902439);
  vec2 i=floor(v+dot(v,C.yy)); vec2 x0=v-i+dot(i,C.xx);
  vec2 i1=(x0.x>x0.y)?vec2(1.0,0.0):vec2(0.0,1.0);
  vec4 x12=x0.xyxy+C.xxzz; x12.xy-=i1; i=mod289(i);
  vec3 p=permute(permute(i.y+vec3(0.0,i1.y,1.0))+i.x+vec3(0.0,i1.x,1.0));
  vec3 m=max(0.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.0); m=m*m; m=m*m;
  vec3 x=2.0*fract(p*C.www)-1.0; vec3 h=abs(x)-0.5; vec3 ox=floor(x+0.5); vec3 a0=x-ox;
  m*=1.79284291400159-0.85373472095314*(a0*a0+h*h);
  vec3 g; g.x=a0.x*x0.x+h.x*x0.y; g.yz=a0.yz*x12.xz+h.yz*x12.yw; return 130.0*dot(m,g);
}
float fbm(vec2 p){float f=0.0;float a=0.5;for(int i=0;i<4;i++){f+=a*snoise(p);p*=2.02;a*=0.5;}return f;}
vec2 coverUv(vec2 uv, vec2 res, vec2 img){
  float rs=res.x/res.y; float ri=img.x/img.y;
  vec2 s = rs<ri ? vec2(rs/ri,1.0) : vec2(1.0,ri/rs);
  return (uv-0.5)*s+0.5;
}
`;

export const heroVert = /* glsl */ `
varying vec2 vUv;
void main(){ vUv=uv; gl_Position=vec4(position.xy,0.0,1.0); }
`;

/** Full-view photo: ink-wash reveal on load, liquid ripple that follows the cursor, slow push-in on scroll. */
export const heroFrag = /* glsl */ `
precision highp float;
uniform sampler2D uTex; uniform vec2 uRes; uniform vec2 uImg; uniform float uTime;
uniform vec2 uMouse; uniform float uHover; uniform float uScroll; uniform float uReveal; uniform float uFocusY; uniform vec2 uScrim;
varying vec2 vUv;
${noiseGLSL}
void main(){
  vec2 uv = vUv;
  vec2 cuv = coverUv(uv, uRes, uImg);
  // bias the crop toward the face
  float spare = 1.0 - (coverUv(vec2(1.0), uRes, uImg).y - coverUv(vec2(0.0), uRes, uImg).y);
  cuv.y += spare*uFocusY;
  float zoom = 1.0 + uScroll*0.12 + (1.0-uReveal)*0.08;
  cuv = (cuv-0.5)/zoom + 0.5;
  cuv.y += uScroll*0.04;

  // liquid flow near the cursor
  vec2 asp = vec2(uRes.x/uRes.y,1.0);
  float d = length((uv-uMouse)*asp);
  float infl = smoothstep(0.35,0.0,d)*uHover;
  float n = fbm(cuv*3.0 + uTime*0.08);
  vec2 flow = vec2(fbm(cuv*4.0+uTime*0.15), fbm(cuv*4.0-uTime*0.12+7.3));
  cuv += flow*0.018*infl + vec2(n)*0.003;

  // slight chromatic split only where the liquid moves
  float split = 0.004*infl;
  vec3 col;
  col.r = texture2D(uTex, cuv+vec2(split,0.0)).r;
  col.g = texture2D(uTex, cuv).g;
  col.b = texture2D(uTex, cuv-vec2(split,0.0)).b;

  // ink-wash reveal
  float edge = uReveal*1.5 - 0.25;
  float m = smoothstep(edge-0.18, edge, (1.0-uv.y)*0.6 + uv.x*0.25 + fbm(uv*3.5)*0.35);
  float mask = 1.0 - m;
  float rim = (1.0-smoothstep(0.0,0.06,abs(m-0.5))) * smoothstep(1.0,0.6,uReveal) * 0.6;
  vec3 ink = vec3(0.078,0.016,0.059);
  // left-side scrim for the headline + vignette + scroll fade to ink
  float scrim = smoothstep(0.75,0.0,uv.x)*uScrim.x + smoothstep(0.55,0.0,uv.y)*uScrim.y;
  float vig = smoothstep(1.15,0.35,length((uv-vec2(0.6,0.5))*asp*0.8));
  col = mix(col, ink, scrim);
  col *= mix(0.55,1.0,vig);
  col = mix(col, ink, uScroll*0.65);
  col = mix(ink, col, mask);
  col += vec3(0.83,0.69,0.42)*rim;
  gl_FragColor = vec4(col,1.0);
}
`;
