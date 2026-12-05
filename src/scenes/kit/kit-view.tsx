"use client";

import { Suspense } from "react";
import { View } from "@react-three/drei";
import { KitScene, type KitSceneProps } from "./kit-scene";

export default function KitView(props: KitSceneProps) {
  return (
    <View className="absolute inset-0">
      <Suspense fallback={null}>
        <KitScene {...props} />
      </Suspense>
    </View>
  );
}
