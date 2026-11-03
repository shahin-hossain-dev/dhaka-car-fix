import { NextResponse } from "next/server";
import { serverApi } from "@/lib/api/server";
import { requireAuth } from "@/lib/api/guards";
import { createServiceSchema } from "@/schemas/service";

export async function GET() {
  try {
    // If user is authenticated, they are in the dashboard and need ALL services.
    const { session } = await requireAuth();
    if (session) {
      const allServices = await serverApi.services.listAll();
      return NextResponse.json(allServices);
    }
  } catch {
    // Session check failed, proceed to public active list
  }

  const services = await serverApi.services.listPublic();
  return NextResponse.json(services);
}

export async function POST(req: Request) {
  const { error } = await requireAuth();
  if (error) return error;

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = createServiceSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Validation failed", errors: parsed.error.flatten() },
      { status: 422 },
    );
  }

  try {
    const existing = await serverApi.services.bySlug(parsed.data.slug);
    if (existing) {
      return NextResponse.json(
        { message: "A service with that slug already exists" },
        { status: 409 },
      );
    }

    const service = await serverApi.services.create(parsed.data);
    return NextResponse.json(service, { status: 201 });
  } catch (err) {
    console.error("[services] POST", err);
    return NextResponse.json(
      { message: "Unable to create service (database not configured)" },
      { status: 503 },
    );
  }
}
