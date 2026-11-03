import { NextResponse } from "next/server";
import { serverApi } from "@/lib/api/server";
import { requireAuth } from "@/lib/api/guards";
import { createBlogPostSchema } from "@/schemas/blog";

export async function GET() {
  try {
    // If user is authenticated, they are in the dashboard and need ALL posts.
    const { session } = await requireAuth();
    if (session) {
      const allPosts = await serverApi.blog.listAll();
      return NextResponse.json(allPosts);
    }
  } catch {
    // Session check failed, proceed to public published list
  }

  try {
    const posts = await serverApi.blog.list();
    return NextResponse.json(posts);
  } catch (err) {
    console.error("[blog] GET", err);
    return NextResponse.json(
      { message: "Unable to load posts (database not configured)" },
      { status: 503 },
    );
  }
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

  const parsed = createBlogPostSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Validation failed", errors: parsed.error.flatten() },
      { status: 422 },
    );
  }

  try {
    const existing = await serverApi.blog.bySlug(parsed.data.slug);
    if (existing) {
      return NextResponse.json(
        { message: "A post with that slug already exists" },
        { status: 409 },
      );
    }

    const post = await serverApi.blog.create(parsed.data);
    return NextResponse.json(post, { status: 201 });
  } catch (err) {
    console.error("[blog] POST", err);
    return NextResponse.json(
      { message: "Unable to create post (database not configured)" },
      { status: 503 },
    );
  }
}
