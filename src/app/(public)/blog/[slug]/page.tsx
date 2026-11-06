import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CalendarDays } from "lucide-react";
import { SITE } from "@/lib/constants/site";
import { serverApi } from "@/lib/api/server";
import { JsonLd } from "@/components/shared/json-ld";
import { buildArticleJsonLd } from "@/lib/seo";
import { ServiceCta } from "@/components/public/sections/service-cta";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";

// Always render per-request so post edits show up immediately.
export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await serverApi.blog.bySlug(slug).catch(() => null);
  if (!post || !post.published) return { title: "Post Not Found" };

  const path = `/blog/${slug}`;
  const keywords = post.metaKeywords
    ? post.metaKeywords
        .split(",")
        .map((k) => k.trim())
        .filter(Boolean)
    : undefined;

  return {
    title: post.title,
    description: post.excerpt,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      locale: "en_US",
      siteName: SITE.name,
      title: post.title,
      description: post.excerpt,
      url: path,
      images: [{ url: post.coverImage || SITE.ogImage }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage || SITE.ogImage],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await serverApi.blog.bySlug(slug).catch(() => null);
  if (!post || !post.published) notFound();

  const publishedDate = post.publishedAt ?? post.createdAt;

  return (
    <>
      <JsonLd
        data={buildArticleJsonLd({
          title: post.title,
          description: post.excerpt,
          path: `/blog/${slug}`,
          image: post.coverImage,
          datePublished: publishedDate.toISOString(),
          dateModified: post.updatedAt.toISOString(),
          authorName: post.author || undefined,
        })}
      />
      <Breadcrumbs
        items={[
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${slug}` },
        ]}
      />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section
        aria-labelledby="post-hero-heading"
        className="on-dark bg-ink relative overflow-hidden pt-10 pb-16 lg:pt-14 lg:pb-20"
      >
        <div
          className="bg-primary absolute top-0 left-0 h-1.5 w-30"
          aria-hidden
        />
        <div className="relative mx-auto max-w-[860px] px-8">
          {post.category && (
            <span className="mb-5 inline-flex rounded-full bg-primary px-3 py-1 text-[10px] font-bold tracking-wide text-ink uppercase">
              {post.category}
            </span>
          )}

          <h1
            id="post-hero-heading"
            className="font-display text-paper text-[clamp(26px,7vw,34px)] sm:text-[clamp(32px,5.5vw,56px)] leading-[1.05] font-normal tracking-[-0.5px]"
          >
            {post.title}
          </h1>

          <div className="text-paper/60 mt-6 flex flex-wrap items-center gap-5 text-sm">
            <span className="inline-flex items-center gap-2">
              <CalendarDays className="h-4 w-4" aria-hidden />
              {formatDate(publishedDate)}
            </span>
            {post.author && <span>By {post.author}</span>}
          </div>
        </div>
      </section>

      {/* ── COVER IMAGE ──────────────────────────────────────────────────── */}
      {post.coverImage && (
        <div className="relative z-20 mx-auto -mt-10 max-w-[1000px] px-6">
          <div className="overflow-hidden rounded-[28px] shadow-[0_30px_60px_-30px_rgba(15,23,42,0.4)]">
            {/* eslint-disable-next-line @next/next/no-img-element -- external Cloudinary URL, not a local/optimizable asset */}
            <img
              src={post.coverImage}
              alt={post.title}
              className="h-full w-full object-cover"
              style={{ maxHeight: "520px" }}
            />
          </div>
        </div>
      )}

      {/* ── BODY ─────────────────────────────────────────────────────────── */}
      <section className="bg-paper py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[760px] px-6">
          <div
            className="prose prose-lg text-ink max-w-none"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <ServiceCta />
    </>
  );
}

function formatDate(date: Date) {
  return date.toLocaleDateString("en-AE", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
