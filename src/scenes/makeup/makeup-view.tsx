"use client";

import { Suspense } from "react";
import { View } from "@react-three/drei";
import { MakeupScene, type MakeupSceneProps } from "./makeup-scene";

export default function MakeupView(props: MakeupSceneProps) {
  return (
    <View className="absolute inset-0">
      <Suspense fallback={null}>
        <MakeupScene {...props} />
      </Suspense>
    </View>
  );
}
