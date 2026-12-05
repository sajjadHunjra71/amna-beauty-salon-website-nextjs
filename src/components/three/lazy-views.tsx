"use client";
import dynamic from "next/dynamic";
export const GalleryRingView = dynamic(() => import("./views").then((m) => m.GalleryRingView), { ssr: false });
