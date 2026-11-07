"use client";

import { useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createBlogPostSchema, type CreateBlogPostInput } from "@/schemas/blog";
import { RichTextEditor } from "./rich-text-editor";
import { ImageUpload } from "@/components/shared/image-upload";

// ─── Shared field components (mirrors service-form.tsx) ─────────────────────
function Label({
  htmlFor,
  children,
}: {
  htmlFor?: string;
  children: React.ReactNode;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="text-ink mb-1.5 block text-xs font-bold tracking-[0.06em] uppercase"
    >
      {children}
    </label>
  );
}

function Field({
  label,
  htmlFor,
  children,
  error,
}: {
  label: string;
  htmlFor?: string;
  children: React.ReactNode;
  error?: string;
}) {
  return (
    <div>
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
      {error && <p className="text-primary mt-1 text-xs">{error}</p>}
    </div>
  );
}

function Input({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`border-line bg-paper text-ink placeholder:text-muted focus:border-primary focus:ring-primary block w-full rounded-lg border px-3 py-2.5 text-sm focus:ring-1 focus:outline-none ${className ?? ""}`}
    />
  );
}

function Textarea({
  className,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      rows={3}
      className={`border-line bg-paper text-ink placeholder:text-muted focus:border-primary focus:ring-primary block w-full resize-none rounded-lg border px-3 py-2.5 text-sm focus:ring-1 focus:outline-none ${className ?? ""}`}
    />
  );
}

// ─── Main form ────────────────────────────────────────────────────────────────
interface BlogFormProps {
  defaultValues?: Partial<CreateBlogPostInput>;
  onSubmit: (data: CreateBlogPostInput) => void;
  isLoading?: boolean;
  submitLabel?: string;
}

export function BlogForm({
  defaultValues,
  onSubmit,
  isLoading,
  submitLabel = "Save Post",
}: BlogFormProps) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<any>({
    resolver: zodResolver(createBlogPostSchema) as any,
    defaultValues: {
      title: "",
      slug: "",
      excerpt: "",
      content: "",
      coverImage: "",
      category: "",
      author: "",
      published: true,
      metaKeywords: "",
      ...defaultValues,
    },
  });

  // Auto-slug from title on blur
  const title = watch("title");
  const autoSlug = useCallback(() => {
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    setValue("slug", slug);
  }, [title, setValue]);

  return (
    <form
      onSubmit={handleSubmit((data) => onSubmit(data as CreateBlogPostInput))}
      className="space-y-8"
    >
      {/* ── 1. Post details ──────────────────────────────────────────────── */}
      <section className="border-line bg-paper rounded-2xl border p-6 shadow-sm">
        <h2 className="font-display text-ink mb-5 text-sm font-black tracking-[0.08em] uppercase">
          Post Details
        </h2>
        <div className="space-y-4">
          <Field
            label="Title"
            error={errors.title?.message as string | undefined}
          >
            <Input
              {...register("title")}
              onBlur={autoSlug}
              placeholder="e.g. 5 Signs Your Car Battery Is Dying"
            />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field
              label="Slug (URL)"
              error={errors.slug?.message as string | undefined}
            >
              <Input
                {...register("slug")}
                placeholder="5-signs-car-battery-dying"
              />
            </Field>
            <Field label="Status">
              <label className="border-line bg-bone flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2.5">
                <input
                  type="checkbox"
                  {...register("published")}
                  className="accent-primary h-4 w-4"
                />
                <span className="text-ink text-sm font-medium">
                  Published (visible on site)
                </span>
              </label>
            </Field>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Category">
              <Input
                {...register("category")}
                placeholder="e.g. Maintenance Tips"
              />
            </Field>
            <Field label="Author">
              <Input
                {...register("author")}
                placeholder="e.g. Dhaka Car Fix Team"
              />
            </Field>
          </div>
          <Field
            label="Excerpt"
            error={errors.excerpt?.message as string | undefined}
          >
            <Textarea
              {...register("excerpt")}
              placeholder="Short summary shown on the blog list and in search results…"
            />
          </Field>
          <Field label="Meta Keywords">
            <Input
              {...register("metaKeywords")}
              placeholder="e.g. car battery dhaka, battery replacement, car maintenance"
            />
          </Field>
        </div>
      </section>

      {/* ── 2. Cover image ───────────────────────────────────────────────── */}
      <section className="border-line bg-paper rounded-2xl border p-6 shadow-sm">
        <h2 className="font-display text-ink mb-5 text-sm font-black tracking-[0.08em] uppercase">
          Cover Image
        </h2>
        <ImageUpload
          value={watch("coverImage") ?? ""}
          onChange={(url) => setValue("coverImage", url)}
          label="Cover Image"
        />
      </section>

      {/* ── 3. Content ───────────────────────────────────────────────────── */}
      <section className="border-line bg-paper rounded-2xl border p-6 shadow-sm">
        <h2 className="font-display text-ink mb-5 text-sm font-black tracking-[0.08em] uppercase">
          Content
        </h2>
        <RichTextEditor
          value={watch("content") ?? ""}
          onChange={(html) => setValue("content", html)}
          placeholder="Write the post content here…"
        />
        {errors.content?.message && (
          <p className="text-primary mt-1 text-xs">
            {errors.content.message as string}
          </p>
        )}
      </section>

      {/* ── Submit ───────────────────────────────────────────────────────── */}
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isLoading}
          className="bg-primary text-ink hover:bg-primary-hover rounded-lg px-6 py-3 text-sm font-black tracking-[0.06em] uppercase transition-colors disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? "Saving…" : submitLabel}
        </button>
      </div>
    </form>
  );
}
