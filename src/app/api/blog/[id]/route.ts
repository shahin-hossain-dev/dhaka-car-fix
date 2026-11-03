import { NextResponse } from "next/server";
import { serverApi } from "@/lib/api/server";
import { requireAuth } from "@/lib/api/guards";
import { updateBlogPostSchema } from "@/schemas/blog";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { error } = await requireAuth();
  if (error) return error;

  const { id } = await params;

  try {
    const post = await serverApi.blog.byId(id);
    if (!post) {
      return NextResponse.json({ message: "Post not found" }, { status: 404 });
    }
    return NextResponse.json(post);
  } catch (err) {
    console.error("[blog/id] GET", err);
    return NextResponse.json(
      { message: "Unable to retrieve post" },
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

  const parsed = updateBlogPostSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Validation failed", errors: parsed.error.flatten() },
      { status: 422 },
    );
  }

  try {
    const existing = await serverApi.blog.byId(id);
    if (!existing) {
      return NextResponse.json({ message: "Post not found" }, { status: 404 });
    }

    // Verify slug uniqueness if slug changed
    if (parsed.data.slug !== existing.slug) {
      const slugDuplicate = await serverApi.blog.bySlug(parsed.data.slug);
      if (slugDuplicate) {
        return NextResponse.json(
          { message: "A post with that slug already exists" },
          { status: 409 },
        );
      }
    }

    const post = await serverApi.blog.update(id, parsed.data);
    return NextResponse.json(post);
  } catch (err) {
    console.error("[blog/id] PUT", err);
    return NextResponse.json(
      { message: "Unable to update post" },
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
    const existing = await serverApi.blog.byId(id);
    if (!existing) {
      return NextResponse.json({ message: "Post not found" }, { status: 404 });
    }

    await serverApi.blog.remove(id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[blog/id] DELETE", err);
    return NextResponse.json(
      { message: "Unable to delete post" },
      { status: 500 },
    );
  }
}
