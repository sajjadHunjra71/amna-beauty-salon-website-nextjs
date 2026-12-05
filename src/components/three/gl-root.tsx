"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { View, Preload, PerformanceMonitor } from "@react-three/drei";
import { useEffect, useState } from "react";
import gsap from "gsap";
import { hasWebGL } from "@/lib/webgl";
import { glActivity } from "@/lib/motion/gl-activity";

/** Requests frames only while a 3D scene is near the viewport (frameloop="demand"). */
function Driver() {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    const tick = () => {
      if (glActivity.active) invalidate();
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, [invalidate]);
  return null;
}

/** One shared WebGL canvas for the whole site. Sections draw into it through <View>. */
export default function GLRoot() {
  const [ok, setOk] = useState(false);
  const [dpr, setDpr] = useState(1.5);
  useEffect(() => {
    const has = hasWebGL() && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setOk(has);
    if (has) document.documentElement.dataset.gl = "1";
    setDpr(window.innerWidth < 900 ? 1.25 : 1.75);
  }, []);
  if (!ok) return null;
  return (
    <Canvas
      className="gl-root !fixed inset-0 !pointer-events-none"
      style={{ position: "fixed", inset: 0, zIndex: 0 }}
      eventSource={typeof document !== "undefined" ? document.body : undefined}
      eventPrefix="client"
      frameloop="demand"
      dpr={dpr}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 5], fov: 35 }}
      aria-hidden
    >
      <PerformanceMonitor onDecline={() => setDpr((d) => Math.max(1, d - 0.25))} flipflops={3} />
      <Driver />
      <View.Port />
      <Preload all />
    </Canvas>
  );
}
