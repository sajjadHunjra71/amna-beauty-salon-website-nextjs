"use client";

/** WebGL views, loaded lazily so three.js never blocks first paint. */
import { Suspense } from "react";
import { PerspectiveCamera, View } from "@react-three/drei";
import { HeroScene } from "./hero-scene";
import { PhotoRing, type RingItem } from "./photo-ring";
import { FitCamera } from "./fit-camera";

export function HeroView(props: { src: string; imgSize: [number, number]; progress: React.RefObject<number>; reveal: React.RefObject<number>; onReady: () => void }) {
  return (
    <View className="absolute inset-0">
      <Suspense fallback={null}>
        <HeroScene {...props} />
      </Suspense>
    </View>
  );
}

type RingRefs = { rotation: React.RefObject<number>; velocity: React.RefObject<number>; active?: React.RefObject<number> };

export function ServicesRingView({ items, mobile, R, CW, CH, ...refs }: RingRefs & { items: RingItem[]; mobile: boolean; R: number; CW: number; CH: number }) {
  return (
    <View className="absolute inset-0">
      <color attach="background" args={["#3b0a1f"]} />
      <FitCamera width={mobile ? CW * 1.7 : CW * 3.9} height={CH * 1.75} focusZ={R} fov={30} y={mobile ? 0.7 : 0.8} lookY={0.1} />
      <Suspense fallback={null}>
        <group position={[mobile ? 0 : 1.75, mobile ? 0.3 : 0.32, 0]}>
          <PhotoRing items={items} radius={R} cardW={CW} cardH={CH} fog="#3b0a1f" {...refs} />
        </group>
      </Suspense>
    </View>
  );
}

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
