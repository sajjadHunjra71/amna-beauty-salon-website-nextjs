import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Images are pre-graded and pre-sized to WebP at build time (scripts/process-images.py).
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
