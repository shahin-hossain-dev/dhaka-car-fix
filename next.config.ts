import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Inline the (small, Tailwind) CSS into the HTML so stylesheets stop
    // being render-blocking requests (Lighthouse "Render-blocking requests").
    inlineCss: true,
  },
  images: {
    // Image Optimization is off entirely — every <Image> is served as-is from
    // its src, with no srcset, resizing, or format conversion.
    unoptimized: true,
    // Kept for when optimization is switched back on: Vercel's optimizer is out
    // of transformation quota (402 on every /_next/image request), so Cloudinary
    // does the resizing instead. Inert while `unoptimized` is true.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;
