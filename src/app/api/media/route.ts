import { NextResponse } from "next/server";
import { serverApi } from "@/lib/api/server";
import { requireAuth } from "@/lib/api/guards";

export async function GET() {
  const { error } = await requireAuth();
  if (error) return error;

  try {
    const media = await serverApi.media.list();
    return NextResponse.json(media);
  } catch (err) {
    console.error("[media] GET", err);
    return NextResponse.json(
      { message: "Unable to retrieve media" },
      { status: 500 },
    );
  }
}
