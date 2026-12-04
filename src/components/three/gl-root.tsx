"use client";

import { Canvas } from "@react-three/fiber";
import { View, Preload } from "@react-three/drei";
import { useEffect, useState } from "react";
import { hasWebGL } from "@/lib/webgl";

/** One shared WebGL canvas for the whole site. Sections draw into it through <View>. */
export default function GLRoot() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const has = hasWebGL();
    setOk(has);
    if (has) document.documentElement.dataset.gl = "1";
  }, []);
  if (!ok) return null;
  return (
    <Canvas
      className="!fixed inset-0 !pointer-events-none"
      style={{ position: "fixed", inset: 0, zIndex: 0 }}
      eventSource={typeof document !== "undefined" ? document.body : undefined}
      eventPrefix="client"
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 5], fov: 35 }}
      aria-hidden
    >
      <View.Port />
      <Preload all />
    </Canvas>
  );
}
