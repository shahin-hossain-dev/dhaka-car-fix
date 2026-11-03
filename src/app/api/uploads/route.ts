import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { uploadImageToCloudinary } from "@/lib/cloudinary";
import { serverApi } from "@/lib/api/server";
import { isCloudinaryConfigured } from "@/lib/env";

const MAX_SIZE_BYTES = 5 * 1024 * 1024; // 5MB
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

/**
 * Generic image upload endpoint — any signed-in dashboard user can use it.
 * Accepts multipart/form-data with a `file` field, uploads it to Cloudinary
 * (never written to disk in this project), and returns the resulting public
 * URL string. Callers persist that string on whichever model's `image` field;
 * this route knows nothing about that.
 */
export async function POST(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: "Unauthenticated" }, { status: 401 });
  }

  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json({ message: "Expected multipart/form-data" }, { status: 400 });
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ message: "No file provided" }, { status: 400 });
  }

  if (!ALLOWED_TYPES.includes(file.type)) {
    return NextResponse.json(
      { message: "Unsupported file type — use JPEG, PNG, WebP or GIF" },
      { status: 422 },
    );
  }

  if (file.size > MAX_SIZE_BYTES) {
    return NextResponse.json({ message: "File is too large — 5MB max" }, { status: 422 });
  }

  if (!isCloudinaryConfigured()) {
    return NextResponse.json(
      { message: "Cloudinary is not configured" },
      { status: 503 },
    );
  }

  try {
    const buffer = Buffer.from(await file.arrayBuffer());
    const uploaded = await uploadImageToCloudinary(buffer, file.name);

    try {
      await serverApi.media.create({ url: uploaded.url, filename: file.name, publicId: uploaded.id });
    } catch (err) {
      console.error("[uploads] Failed to record media entry:", err);
    }

    return NextResponse.json(uploaded, { status: 201 });
  } catch (err) {
    console.error("[uploads] Cloudinary upload failed:", err);
    return NextResponse.json(
      { message: "Image upload failed" },
      { status: 500 },
    );
  }
}
