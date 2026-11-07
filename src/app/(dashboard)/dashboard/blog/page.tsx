"use client";

import Link from "next/link";
import { toast } from "sonner";
import {
  Plus, Pencil, Trash2, Globe, CheckCircle2, XCircle, Newspaper,
} from "lucide-react";
import { useBlogPosts, useDeleteBlogPost } from "@/hooks/queries/use-blog";
import { useConfirmDialog } from "@/hooks/use-confirm-dialog";
import type { BlogPostRecord } from "@/schemas/blog";

export default function DashboardBlogPage() {
  const { data: posts, isLoading, error } = useBlogPosts();
  const deletePost = useDeleteBlogPost();
  const { confirm, ConfirmDialog } = useConfirmDialog();

  const handleDelete = async (post: BlogPostRecord) => {
    const confirmed = await confirm({
      title: `Delete "${post.title}"?`,
      description: "This cannot be undone.",
      confirmLabel: "Delete",
    });
    if (!confirmed) return;
    try {
      await deletePost.mutateAsync(post.id);
      toast.success("Post deleted");
    } catch {
      toast.error("Failed to delete post");
    }
  };

  return (
    <div className="mx-auto max-w-[1440px] px-6 py-10">
      {ConfirmDialog}
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-black tracking-tight text-ink">Blog</h1>
          <p className="mt-1 text-sm text-muted">
            Manage blog posts — cover image, content and publish status.
          </p>
        </div>
        <Link
          href="/dashboard/blog/new"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-xs font-black tracking-[0.06em] text-ink uppercase transition-colors hover:bg-primary-hover"
        >
          <Plus size={14} strokeWidth={2.5} />
          New Post
        </Link>
      </div>

      {/* State: loading */}
      {isLoading && (
        <div className="flex items-center justify-center py-24">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-line border-t-primary" />
        </div>
      )}

      {/* State: error */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center text-sm text-primary">
          Failed to load posts. Make sure the database is configured.
        </div>
      )}

      {/* State: empty */}
      {!isLoading && !error && posts?.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-line py-24 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-bone">
            <Newspaper size={28} className="text-muted" />
          </div>
          <h2 className="mb-2 font-display text-lg font-black text-ink">No posts yet</h2>
          <p className="mb-6 text-sm text-muted">Write your first blog post to get started.</p>
          <Link
            href="/dashboard/blog/new"
            className="inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-xs font-black tracking-[0.06em] text-paper uppercase hover:bg-primary hover:text-ink"
          >
            <Plus size={14} /> Create Post
          </Link>
        </div>
      )}

      {/* Posts table */}
      {!isLoading && !error && posts && posts.length > 0 && (
        <div className="overflow-x-auto rounded-2xl border border-line bg-paper shadow-sm">
          <table className="w-full min-w-[860px] text-sm">
            <thead>
              <tr className="border-b border-line bg-bone text-left">
                <th className="px-5 py-3.5 text-xs font-black tracking-[0.08em] text-muted uppercase">Post</th>
                <th className="px-5 py-3.5 text-xs font-black tracking-[0.08em] text-muted uppercase">Slug</th>
                <th className="px-5 py-3.5 text-xs font-black tracking-[0.08em] text-muted uppercase">Category</th>
                <th className="px-5 py-3.5 text-xs font-black tracking-[0.08em] text-muted uppercase">Status</th>
                <th className="px-5 py-3.5 text-xs font-black tracking-[0.08em] text-muted uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {posts.map((post) => (
                <tr key={post.id} className="group transition-colors hover:bg-bone/50">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-14 flex-shrink-0 overflow-hidden rounded-lg bg-bone">
                        {post.coverImage && (
                          // eslint-disable-next-line @next/next/no-img-element -- external Cloudinary URL
                          <img src={post.coverImage} alt="" className="h-full w-full object-cover" />
                        )}
                      </div>
                      <div>
                        <p className="font-bold text-ink">{post.title}</p>
                        <p className="line-clamp-1 text-xs text-muted">{post.excerpt}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <code className="rounded bg-bone px-1.5 py-0.5 text-xs text-muted">{post.slug}</code>
                  </td>
                  <td className="px-5 py-4">
                    {post.category ? (
                      <span className="rounded-full bg-bone px-2 py-0.5 text-xs text-muted">{post.category}</span>
                    ) : (
                      <span className="text-xs text-muted italic">—</span>
                    )}
                  </td>
                  <td className="px-5 py-4">
                    {post.published ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-green-600">
                        <CheckCircle2 size={13} /> Published
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-muted">
                        <XCircle size={13} /> Draft
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/dashboard/blog/${post.id}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-line px-2.5 py-1.5 text-xs font-bold text-ink transition-colors hover:border-primary hover:text-primary"
                      >
                        <Pencil size={11} /> Edit
                      </Link>
                      <Link
                        href={`/blog/${post.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-line px-2.5 py-1.5 text-xs font-bold text-muted transition-colors hover:border-ink hover:text-ink"
                      >
                        <Globe size={11} /> View
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleDelete(post)}
                        disabled={deletePost.isPending}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-line px-2.5 py-1.5 text-xs font-bold text-muted transition-colors hover:border-primary hover:text-primary disabled:opacity-40"
                      >
                        <Trash2 size={11} /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
