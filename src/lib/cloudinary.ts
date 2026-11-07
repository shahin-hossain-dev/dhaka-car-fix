import "server-only";
import { v2 as cloudinary } from "cloudinary";
import { cloudinaryEnv } from "@/lib/env";

/**
 * Uploads images to Cloudinary and returns the public_id plus a publicly
 * viewable secure URL — that URL string is what gets persisted to the DB
 * (image fields are always `String?`, never binary/blob). The public_id is
 * also stored (`Media.publicId`) so it can be deleted later without having
 * to parse it back out of the URL.
 *
 * Required env vars:
 * - CLOUDINARY_CLOUD_NAME
 * - CLOUDINARY_API_KEY
 * - CLOUDINARY_API_SECRET
 * - CLOUDINARY_FOLDER   optional, defaults to "dubai-car-repairs"
 */
function getCloudinaryClient() {
  const { cloudName, apiKey, apiSecret } = cloudinaryEnv;
  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error(
      "Cloudinary is not configured (CLOUDINARY_CLOUD_NAME / CLOUDINARY_API_KEY / CLOUDINARY_API_SECRET missing)",
    );
  }

  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
    secure: true,
  });

  return cloudinary;
}

export type UploadedImage = {
  id: string; // Cloudinary public_id
  url: string;
};

/** Upload a single image buffer to the configured Cloudinary folder. */
export async function uploadImageToCloudinary(buffer: Buffer, filename: string): Promise<UploadedImage> {
  const client = getCloudinaryClient();

  return new Promise((resolve, reject) => {
    const stream = client.uploader.upload_stream(
      {
        folder: cloudinaryEnv.folder,
        resource_type: "image",
        use_filename: true,
        unique_filename: true,
        filename_override: filename,
      },
      (error, result) => {
        if (error || !result) {
          reject(error ?? new Error("Cloudinary upload did not return a result"));
          return;
        }
        resolve({ id: result.public_id, url: result.secure_url });
      },
    );
    stream.end(buffer);
  });
}

/** Delete a previously uploaded image by its Cloudinary public_id. */
export async function deleteImageFromCloudinary(publicId: string): Promise<void> {
  const client = getCloudinaryClient();
  await client.uploader.destroy(publicId);
}

/** Extract the Cloudinary public_id from a delivery URL, for records saved before `Media.publicId` existed. */
export function cloudinaryPublicIdFromUrl(url: string): string | null {
  const match = url.match(/\/upload\/(?:v\d+\/)?(.+)\.[a-zA-Z0-9]+$/);
  return match ? match[1] : null;
}
