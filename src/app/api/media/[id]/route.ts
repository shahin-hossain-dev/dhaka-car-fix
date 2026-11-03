import { NextResponse } from "next/server";
import { serverApi } from "@/lib/api/server";
import { requireAuth } from "@/lib/api/guards";
import { deleteImageFromCloudinary, cloudinaryPublicIdFromUrl } from "@/lib/cloudinary";

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { error } = await requireAuth();
  if (error) return error;

  const { id } = await params;

  try {
    const existing = await serverApi.media.byId(id);
    if (!existing) {
      return NextResponse.json({ message: "Media not found" }, { status: 404 });
    }

    const publicId = existing.publicId ?? cloudinaryPublicIdFromUrl(existing.url);

    if (publicId) {
      await deleteImageFromCloudinary(publicId).catch((err) =>
        console.error("[media/id] Failed to delete Cloudinary asset:", err),
      );
    } else if (existing.url.startsWith("/uploads/")) {
      const fs = await import("node:fs/promises");
      const path = await import("node:path");
      const filePath = path.join(process.cwd(), "public", existing.url);
      await fs.unlink(filePath).catch((err) =>
        console.error("[media/id] Failed to delete local file:", err),
      );
    }

    await serverApi.media.remove(id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[media/id] DELETE", err);
    return NextResponse.json(
      { message: "Unable to delete media" },
      { status: 500 },
    );
  }
}
