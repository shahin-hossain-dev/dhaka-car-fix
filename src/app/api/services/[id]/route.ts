import { NextResponse } from "next/server";
import { serverApi } from "@/lib/api/server";
import { requireAuth } from "@/lib/api/guards";
import { updateServiceSchema } from "@/schemas/service";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { error } = await requireAuth();
  if (error) return error;

  const { id } = await params;

  try {
    const service = await serverApi.services.byId(id);
    if (!service) {
      return NextResponse.json({ message: "Service not found" }, { status: 404 });
    }
    return NextResponse.json(service);
  } catch (err) {
    console.error("[services/id] GET", err);
    return NextResponse.json(
      { message: "Unable to retrieve service" },
      { status: 500 },
    );
  }
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { error } = await requireAuth();
  if (error) return error;

  const { id } = await params;

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = updateServiceSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Validation failed", errors: parsed.error.flatten() },
      { status: 422 },
    );
  }

  try {
    const existing = await serverApi.services.byId(id);
    if (!existing) {
      return NextResponse.json({ message: "Service not found" }, { status: 404 });
    }

    // Verify slug uniqueness if slug changed
    if (parsed.data.slug !== existing.slug) {
      const slugDuplicate = await serverApi.services.bySlug(parsed.data.slug);
      if (slugDuplicate) {
        return NextResponse.json(
          { message: "A service with that slug already exists" },
          { status: 409 },
        );
      }
    }

    const service = await serverApi.services.update(id, parsed.data);
    return NextResponse.json(service);
  } catch (err) {
    console.error("[services/id] PUT", err);
    return NextResponse.json(
      { message: "Unable to update service" },
      { status: 500 },
    );
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { error } = await requireAuth();
  if (error) return error;

  const { id } = await params;

  try {
    const existing = await serverApi.services.byId(id);
    if (!existing) {
      return NextResponse.json({ message: "Service not found" }, { status: 404 });
    }

    await serverApi.services.remove(id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[services/id] DELETE", err);
    return NextResponse.json(
      { message: "Unable to delete service" },
      { status: 500 },
    );
  }
}
