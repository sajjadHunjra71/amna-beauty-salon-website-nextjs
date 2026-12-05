"use client";

import { Suspense } from "react";
import { View } from "@react-three/drei";
import { BottlesScene, type BottlesProps } from "./bottles-scene";

export default function BottlesView(props: BottlesProps) {
  return (
    <View className="absolute inset-0">
      <Suspense fallback={null}>
        <BottlesScene {...props} />
      </Suspense>
    </View>
  );
}
