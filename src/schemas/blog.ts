import { z } from "zod";

export const createBlogPostSchema = z.object({
  title: z.string().min(2, "Please enter a title"),
  slug: z.string().min(2, "Please enter a slug").regex(/^[a-z0-9-]+$/, "Slug must be lowercase alphanumeric and hyphens only"),
  excerpt: z.string().min(5, "Please enter a short excerpt"),
  content: z.string().min(1, "Please write the post content"),
  coverImage: z.string().optional().or(z.literal("")),
  category: z.string().optional().or(z.literal("")),
  author: z.string().optional().or(z.literal("")),
  published: z.boolean().default(true),
  metaKeywords: z.string().optional().or(z.literal("")),
});

export const updateBlogPostSchema = createBlogPostSchema;

export type CreateBlogPostInput = z.infer<typeof createBlogPostSchema>;
export type UpdateBlogPostInput = z.infer<typeof updateBlogPostSchema>;

export type BlogPostRecord = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string | null;
  category: string | null;
  author: string | null;
  published: boolean;
  metaKeywords: string | null;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
};
