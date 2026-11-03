import { NextResponse } from "next/server";
import { newsletterSchema } from "@/schemas/newsletter";
import { serverApi } from "@/lib/api/server";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = newsletterSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Validation failed", errors: parsed.error.flatten() },
      { status: 422 },
    );
  }

  try {
    await serverApi.newsletter.subscribe(parsed.data);
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error("[newsletter] DB unavailable, logging instead:", err);
    console.info("[newsletter] received:", parsed.data);
    return NextResponse.json({ ok: true }, { status: 200 });
  }
}
