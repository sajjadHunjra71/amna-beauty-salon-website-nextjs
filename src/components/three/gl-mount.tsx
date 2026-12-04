"use client";
import dynamic from "next/dynamic";
const GLRoot = dynamic(() => import("./gl-root"), { ssr: false });
export function GLMount() {
  return <GLRoot />;
}
