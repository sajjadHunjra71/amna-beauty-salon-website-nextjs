"use client";

import { PerspectiveCamera } from "@react-three/drei";
import { useThree } from "@react-three/fiber";

/** Places a camera so a subject of the given size (at depth `focusZ`) fits the view on any aspect ratio. */
export function FitCamera({ width, height, focusZ = 0, fov = 30, y = 0, lookY = 0 }: { width: number; height: number; focusZ?: number; fov?: number; y?: number; lookY?: number }) {
  const { size } = useThree();
  const aspect = size.width / Math.max(1, size.height);
  const t = Math.tan(((fov / 2) * Math.PI) / 180);
  const d = Math.max(width / (2 * t * aspect), height / (2 * t));
  return (
    <PerspectiveCamera
      makeDefault
      fov={fov}
      position={[0, y, focusZ + d]}
      onUpdate={(c) => c.lookAt(0, lookY, focusZ)}
    />
  );
}
