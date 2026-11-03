import { NextResponse } from "next/server";
import { serverApi } from "@/lib/api/server";
import { requireAuth } from "@/lib/api/guards";
import { updateSiteSettingsSchema } from "@/schemas/settings";

export async function GET() {
  const { error } = await requireAuth();
  if (error) return error;

  try {
    const settings = await serverApi.settings.get();
    return NextResponse.json(settings);
  } catch (err) {
    console.error("[settings] GET", err);
    return NextResponse.json({ message: "Unable to retrieve settings" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  const { error } = await requireAuth();
  if (error) return error;

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = updateSiteSettingsSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Validation failed", errors: parsed.error.flatten() },
      { status: 422 },
    );
  }

  try {
    const settings = await serverApi.settings.update(parsed.data);
    return NextResponse.json(settings);
  } catch (err) {
    console.error("[settings] PUT", err);
    return NextResponse.json({ message: "Unable to update settings" }, { status: 500 });
  }
}
