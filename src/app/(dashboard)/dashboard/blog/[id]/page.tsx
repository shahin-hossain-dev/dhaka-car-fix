"use client";

import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { ArrowLeft } from "lucide-react";
import { BlogForm } from "@/components/dashboard/blog-form";
import { useBlogPost, useCreateBlogPost, useUpdateBlogPost } from "@/hooks/queries/use-blog";
import type { CreateBlogPostInput } from "@/schemas/blog";

export default function BlogEditorPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const id = params?.id;
  const isNew = id === "new";

  const { data: post, isLoading } = useBlogPost(isNew ? "" : (id ?? ""));
  const createPost = useCreateBlogPost();
  const updatePost = useUpdateBlogPost();

  const handleSubmit = async (data: CreateBlogPostInput) => {
    try {
      if (isNew) {
        const created = await createPost.mutateAsync(data);
        toast.success("Post created!");
        router.push(`/dashboard/blog/${created.id}`);
      } else {
        await updatePost.mutateAsync({ id: id!, data });
        toast.success("Post saved!");
      }
    } catch (err: any) {
      toast.error(err?.message ?? "Failed to save post");
    }
  };

  const isPending = createPost.isPending || updatePost.isPending;

  // Loading state for edit mode
  if (!isNew && isLoading) {
    return (
      <div className="flex items-center justify-center py-32">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-line border-t-primary" />
      </div>
    );
  }

  // 404 for edit mode when post not found
  if (!isNew && !isLoading && !post) {
    return (
      <div className="mx-auto max-w-[1440px] px-6 py-10 text-center">
        <h1 className="font-display text-2xl font-black text-ink">Post not found</h1>
        <Link href="/dashboard/blog" className="mt-4 inline-block text-sm text-primary underline">
          Back to Blog
        </Link>
      </div>
    );
  }

  // Build defaultValues from existing record when editing
  const defaultValues = post
    ? {
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        content: post.content,
        coverImage: post.coverImage ?? "",
        category: post.category ?? "",
        author: post.author ?? "",
        published: post.published,
        metaKeywords: post.metaKeywords ?? "",
      }
    : undefined;

  return (
    <div className="mx-auto max-w-[1000px] px-6 py-10">
      {/* Header */}
      <div className="mb-8">
        <Link
          href="/dashboard/blog"
          className="mb-4 inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.06em] text-muted uppercase transition-colors hover:text-ink"
        >
          <ArrowLeft size={13} /> Back to Blog
        </Link>
        <h1 className="font-display text-3xl font-black tracking-tight text-ink">
          {isNew ? "New Post" : `Edit: ${post?.title}`}
        </h1>
        {!isNew && post && (
          <p className="mt-1 text-xs text-muted">
            Public URL:{" "}
            <a
              href={`/blog/${post.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline-offset-2 hover:underline"
            >
              /blog/{post.slug}
            </a>
          </p>
        )}
      </div>

      <BlogForm
        key={post?.id ?? "new"}
        defaultValues={defaultValues}
        onSubmit={handleSubmit}
        isLoading={isPending}
        submitLabel={isNew ? "Create Post" : "Save Changes"}
      />
    </div>
  );
}
