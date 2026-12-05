"use client";

import { Suspense } from "react";
import { View } from "@react-three/drei";
import { IntroScene, type IntroSceneProps } from "./intro-scene";

/** Full-screen view on the shared canvas for the brush intro (no second WebGL context). */
export default function IntroView(props: IntroSceneProps) {
  return (
    <View className="absolute inset-0">
      <Suspense fallback={null}>
        <IntroScene {...props} />
      </Suspense>
    </View>
  );
}
