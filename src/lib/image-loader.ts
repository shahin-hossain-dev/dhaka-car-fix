"use client";

import type { ImageLoaderProps } from "next/image";

/**
 * Custom next/image loader — replaces Vercel's image optimizer, whose
 * transformation quota the deployment had exhausted (every /_next/image request
 * returned 402 OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED).
 *
 * Cloudinary-hosted images are resized by Cloudinary itself; every other source
 * (local /public files, Google Drive, Unsplash) is passed through untouched.
 */

/** `https://res.cloudinary.com/<cloud>/image/upload/` — group 1 is everything after it. */
const CLOUDINARY_UPLOAD =
  /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(.+)$/;

export default function imageLoader({
  src,
  width,
  quality,
}: ImageLoaderProps): string {
  const match = CLOUDINARY_UPLOAD.exec(src);
  if (!match) return src;

  const [, base, rest] = match;

  // Already carries a transformation we'd duplicate — leave it alone.
  if (/(^|\/)(f_auto|q_auto|w_\d+|c_[a-z]+)(,|\/)/.test(rest)) return src;

  // c_limit never upscales past the original, so the wide srcset entries
  // (up to 3840w) cost nothing extra for a smaller source file.
  const transforms = [
    "f_auto",
    quality ? `q_${quality}` : "q_auto:good",
    `w_${width}`,
    "c_limit",
  ].join(",");

  return `${base}${transforms}/${rest}`;
}
