"use client";

import { forwardRef, useRef, useImperativeHandle } from "react";
import * as THREE from "three";
import { Brush } from "@/scenes/kit/brush";

/** Local point at the bristle tips (origin = ferrule mouth, +y = bristles). */
export const BRUSH_TIP = new THREE.Vector3(0, 0.39 + 0.6 * 0.88, 0);

export type MakeupBrush3DHandle = { root: THREE.Group | null; tuft: THREE.Group | null };

/** The intro's single hero object: the kit's instanced-bristle brush in a rose-gold finish,
 *  pivoting on its bristle tips so the stroke leads and the handle follows. */
export const MakeupBrush3D = forwardRef<MakeupBrush3DHandle, { detail: number; scale: number }>(function MakeupBrush3D({ detail, scale }, ref) {
  const root = useRef<THREE.Group>(null);
  const tuft = useRef<THREE.Group>(null);
  useImperativeHandle(ref, () => ({
    get root() {
      return root.current;
    },
    get tuft() {
      return tuft.current;
    },
  }));
  return (
    <group ref={root} scale={scale}>
      {/* pivot on the bristle tips: the tips lead the stroke and the handle follows */}
      <group position={[0, -BRUSH_TIP.y, 0]}>
        <Brush kind="rosegold" detail={detail} tuftRef={tuft} />
      </group>
    </group>
  );
});
