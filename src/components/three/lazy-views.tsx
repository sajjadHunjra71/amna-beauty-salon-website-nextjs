"use client";
import dynamic from "next/dynamic";
export const HeroView = dynamic(() => import("./views").then((m) => m.HeroView), { ssr: false });
export const ServicesRingView = dynamic(() => import("./views").then((m) => m.ServicesRingView), { ssr: false });
export const GalleryRingView = dynamic(() => import("./views").then((m) => m.GalleryRingView), { ssr: false });
