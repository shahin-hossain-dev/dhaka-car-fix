import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CalendarDays, Newspaper } from "lucide-react";
import type { BlogPost } from "@prisma/client";
import { serverApi } from "@/lib/api/server";
import { BlogHero } from "@/components/blog/blog-hero";
import { buildPageSocial } from "@/lib/seo";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";

// Always render per-request so newly published posts show up immediately.
export const dynamic = "force-dynamic";

const TITLE = "Blog";
const DESCRIPTION =
  "Car care tips, maintenance guides and workshop news from Dhaka Car Fix.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...buildPageSocial({ title: TITLE, description: DESCRIPTION, path: "/blog" }),
  keywords: [
    "car battery tips",
    "car maintenance guide Dhaka",
    "how to jump start a car",
    "car battery life in Dhaka heat",
    "signs of a dead car battery",
  ],
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const posts = await serverApi.blog.list().catch(() => []);

  return (
    <>
      <Breadcrumbs items={[{ name: "Blog", path: "/blog" }]} />

      <BlogHero latest={posts[0]} total={posts.length} />

      {/* ── POST GRID ────────────────────────────────────────────────────── */}
      <section id="posts" className="bg-paper scroll-mt-24 py-10 sm:py-20 lg:py-28">
        <div className="mx-auto w-[90%] max-w-[1440px] sm:w-full sm:px-8">
          {posts.length === 0 ? (
            <div className="border-line flex flex-col items-center justify-center rounded-2xl border border-dashed py-24 text-center">
              <div className="bg-bone mb-4 flex h-16 w-16 items-center justify-center rounded-2xl">
                <Newspaper size={28} className="text-muted" />
              </div>
              <h2 className="font-display text-ink mb-2 text-lg font-black">
                No posts yet
              </h2>
              <p className="text-muted text-sm">
                Check back soon for car care tips and workshop news.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group border-line-soft bg-paper hover:border-tint-border flex flex-col overflow-hidden rounded-[20px] border shadow-[0_2px_8px_rgba(15,23,42,0.04)] transition-all duration-300 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-2 hover:shadow-[0_24px_44px_-22px_rgba(15,23,42,0.3)]"
    >
      <div className="bg-bone relative aspect-[16/10] overflow-hidden">
        {post.coverImage ? (
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            sizes="(min-width: 1024px) 460px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="text-line flex h-full items-center justify-center">
            <Newspaper className="h-10 w-10" strokeWidth={1.5} aria-hidden />
          </div>
        )}
        {post.category && (
          <span className="bg-primary text-ink absolute top-4 left-4 rounded-full px-3 py-1 text-[10px] font-bold tracking-wide uppercase">
            {post.category}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="text-muted mb-3 flex items-center gap-2 text-xs font-semibold tracking-[0.08em] uppercase">
          <CalendarDays className="h-3.5 w-3.5" aria-hidden />
          {formatDate(post.publishedAt ?? post.createdAt)}
        </div>
        <h2 className="font-display text-ink group-hover:text-primary text-xl leading-tight font-bold tracking-tight transition-colors">
          {post.title}
        </h2>
        <p className="text-muted mt-3 line-clamp-3 flex-1 text-sm leading-relaxed">
          {post.excerpt}
        </p>
        <span className="text-primary mt-5 inline-flex items-center gap-2 text-xs font-bold tracking-[0.1em] uppercase">
          Read More
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />
        </span>
      </div>
    </Link>
  );
}

function formatDate(date: Date) {
  return date.toLocaleDateString("en-AE", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
