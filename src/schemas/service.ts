import { z } from "zod";

export const serviceSectionSchema = z.object({
  id: z.string(),
  order: z.number().default(0),
  title: z.string().optional().or(z.literal("")),
  subtitle: z.string().optional().or(z.literal("")),
  content: z.string().optional().or(z.literal("")),
  image: z.string().optional().or(z.literal("")),
  imagePosition: z.enum(["LEFT", "RIGHT"]).default("LEFT"),
});

export const serviceGridItemSchema = z.object({
  id: z.string(),
  icon: z.string().optional().or(z.literal("")),
  title: z.string().optional().or(z.literal("")),
  description: z.string().optional().or(z.literal("")),
});

export const serviceGridSchema = z.object({
  id: z.string(),
  order: z.number().default(0),
  title: z.string().optional().or(z.literal("")),
  subtitle: z.string().optional().or(z.literal("")),
  items: z.array(serviceGridItemSchema).default([]),
});

export const serviceFaqItemSchema = z.object({
  id: z.string(),
  question: z.string().min(1, "Question is required"),
  answer: z.string().min(1, "Answer is required"),
});

export const serviceFaqSchema = z.object({
  id: z.string(),
  title: z.string().optional().or(z.literal("")),
  subtitle: z.string().optional().or(z.literal("")),
  items: z.array(serviceFaqItemSchema).default([]),
});

export const createServiceSchema = z.object({
  title: z.string().min(2, "Please enter a title"),
  slug: z.string().min(2, "Please enter a slug").regex(/^[a-z0-9-]+$/, "Slug must be lowercase alphanumeric and hyphens only"),
  description: z.string().min(5, "Please enter a short description"),
  active: z.boolean().default(true),
  heroTitle: z.string().optional().or(z.literal("")),
  heroSubtitle: z.string().optional().or(z.literal("")),
  heroImage: z.string().optional().or(z.literal("")),
  metaKeywords: z.string().optional().or(z.literal("")),
  sections: z.array(serviceSectionSchema).default([]),
  grids: z.array(serviceGridSchema).default([]),
  faqs: z.array(serviceFaqSchema).default([]),
});

export const updateServiceSchema = createServiceSchema;

export type CreateServiceInput = z.infer<typeof createServiceSchema>;
export type UpdateServiceInput = z.infer<typeof updateServiceSchema>;
export type ServiceSection = z.infer<typeof serviceSectionSchema>;
export type ServiceGridItem = z.infer<typeof serviceGridItemSchema>;
export type ServiceGrid = z.infer<typeof serviceGridSchema>;
export type ServiceFaqItem = z.infer<typeof serviceFaqItemSchema>;
export type ServiceFaq = z.infer<typeof serviceFaqSchema>;

export type ServiceRecord = {
  id: string;
  title: string;
  slug: string;
  description: string;
  active: boolean;
  heroTitle: string | null;
  heroSubtitle: string | null;
  heroImage: string | null;
  metaKeywords: string | null;
  sections: any; // json array
  grids: any; // json array
  faqs: any; // json array
  createdAt: string;
  updatedAt: string;
};
