"use client";

/** WebGL views, loaded lazily so three.js never blocks first paint. */
import { Suspense } from "react";
import { PerspectiveCamera, View } from "@react-three/drei";
import { PhotoRing, type RingItem } from "./photo-ring";

type RingRefs = { rotation: React.RefObject<number>; velocity: React.RefObject<number>; active?: React.RefObject<number> };

export function GalleryRingView({ items, mobile, ...refs }: RingRefs & { items: RingItem[]; mobile: boolean }) {
  return (
    <View className="absolute inset-0">
      <color attach="background" args={["#14040f"]} />
      <PerspectiveCamera makeDefault position={[0, 0, mobile ? 1.2 : 0]} fov={mobile ? 62 : 48} />
      <Suspense fallback={null}>
        <PhotoRing items={items} radius={4.2} cardW={1.45} cardH={1.95} inside fog="#14040f" {...refs} />
      </Suspense>
    </View>
  );
}
