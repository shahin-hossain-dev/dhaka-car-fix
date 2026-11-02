import "server-only";

/** Centralized server-side env var access — import from here instead of reading process.env directly. */

export const cloudinaryEnv = {
  cloudName: process.env.CLOUDINARY_CLOUD_NAME,
  apiKey: process.env.CLOUDINARY_API_KEY,
  apiSecret: process.env.CLOUDINARY_API_SECRET,
  folder: process.env.CLOUDINARY_FOLDER || "dubai-car-repairs",
};

/** True once real Cloudinary credentials are set. */
export function isCloudinaryConfigured(): boolean {
  return Boolean(cloudinaryEnv.cloudName && cloudinaryEnv.apiKey && cloudinaryEnv.apiSecret);
}
