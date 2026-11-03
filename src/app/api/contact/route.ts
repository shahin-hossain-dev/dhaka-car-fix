import { NextResponse } from "next/server";
import { contactSchema } from "@/schemas/contact";
import { serverApi } from "@/lib/api/server";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Validation failed", errors: parsed.error.flatten() },
      { status: 422 },
    );
  }

  try {
    await serverApi.contact.create(parsed.data);
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error("[contact] DB unavailable, logging instead:", err);
    console.info("[contact] received:", parsed.data);
    return NextResponse.json({ ok: true }, { status: 200 });
  }
}
