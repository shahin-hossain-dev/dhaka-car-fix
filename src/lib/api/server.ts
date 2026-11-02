import "server-only";
import { prisma } from "@/lib/db";
import { SERVICES } from "@/lib/constants/services";
import type { BookingInput } from "@/schemas/booking";
import type { ContactInput } from "@/schemas/contact";
import type { NewsletterInput } from "@/schemas/newsletter";

import type { CreateServiceInput, UpdateServiceInput } from "@/schemas/service";
import type { CreateBlogPostInput, UpdateBlogPostInput } from "@/schemas/blog";
import type { UpdateSiteSettingsInput } from "@/schemas/settings";

/**
 * SERVER api client — used in Server Components & Route Handlers ONLY.
 * Talks to Prisma directly. Never import this from a Client Component.
 */
export const serverApi = {
  services: {
    list: async () => prisma.service.findMany({ where: { active: true } }),
    listAll: async () => prisma.service.findMany({ orderBy: { createdAt: "desc" } }),
    /** Active services for public pages, falling back to the static catalog if the DB is empty/unavailable. */
    listPublic: async () => {
      try {
        const services = await prisma.service.findMany({
          where: { active: true },
          orderBy: { createdAt: "asc" },
        });
        if (services.length > 0) {
          return services.map(({ slug, title, description, active, heroImage }) => ({
            slug,
            title,
            description,
            active,
            heroImage,
          }));
        }
      } catch (err) {
        console.error("[services] DB unavailable, falling back to catalog:", err);
      }
      return SERVICES.map(({ slug, title, description }) => ({
        slug,
        title,
        description,
        active: true,
        heroImage: null as string | null,
      }));
    },
    bySlug: async (slug: string) =>
      prisma.service.findUnique({ where: { slug } }),
    byId: async (id: string) =>
      prisma.service.findUnique({ where: { id } }),
    create: async (data: CreateServiceInput) =>
      prisma.service.create({
        data: {
          title: data.title,
          slug: data.slug,
          description: data.description,
          active: data.active,
          heroTitle: data.heroTitle || null,
          heroSubtitle: data.heroSubtitle || null,
          heroImage: data.heroImage || null,
          metaKeywords: data.metaKeywords || null,
          sections: data.sections ? (data.sections as any) : [],
          grids: data.grids ? (data.grids as any) : [],
          faqs: data.faqs ? (data.faqs as any) : [],
        },
      }),
    update: async (id: string, data: UpdateServiceInput) =>
      prisma.service.update({
        where: { id },
        data: {
          title: data.title,
          slug: data.slug,
          description: data.description,
          active: data.active,
          heroTitle: data.heroTitle || null,
          heroSubtitle: data.heroSubtitle || null,
          heroImage: data.heroImage || null,
          metaKeywords: data.metaKeywords || null,
          sections: data.sections ? (data.sections as any) : [],
          grids: data.grids ? (data.grids as any) : [],
          faqs: data.faqs ? (data.faqs as any) : [],
        },
      }),
    remove: async (id: string) =>
      prisma.service.delete({
        where: { id },
      }),
  },

  blog: {
    list: async () =>
      prisma.blogPost.findMany({ where: { published: true }, orderBy: { publishedAt: "desc" } }),
    listAll: async () => prisma.blogPost.findMany({ orderBy: { createdAt: "desc" } }),
    bySlug: async (slug: string) => prisma.blogPost.findUnique({ where: { slug } }),
    byId: async (id: string) => prisma.blogPost.findUnique({ where: { id } }),
    create: async (data: CreateBlogPostInput) =>
      prisma.blogPost.create({
        data: {
          title: data.title,
          slug: data.slug,
          excerpt: data.excerpt,
          content: data.content,
          coverImage: data.coverImage || null,
          category: data.category || null,
          author: data.author || null,
          published: data.published,
          metaKeywords: data.metaKeywords || null,
          publishedAt: data.published ? new Date() : null,
        },
      }),
    update: async (id: string, data: UpdateBlogPostInput) => {
      // Preserve the original publishedAt when re-saving an already-published
      // post, instead of bumping its date on every edit.
      const existing = await prisma.blogPost.findUnique({ where: { id } });
      return prisma.blogPost.update({
        where: { id },
        data: {
          title: data.title,
          slug: data.slug,
          excerpt: data.excerpt,
          content: data.content,
          coverImage: data.coverImage || null,
          category: data.category || null,
          author: data.author || null,
          published: data.published,
          metaKeywords: data.metaKeywords || null,
          publishedAt: data.published ? (existing?.publishedAt ?? new Date()) : null,
        },
      });
    },
    remove: async (id: string) => prisma.blogPost.delete({ where: { id } }),
  },

  bookings: {
    create: async (data: BookingInput) =>
      prisma.booking.create({
        data: {
          name: data.name,
          phone: data.phone,
          email: data.email,
          carMakeModel: data.carMakeModel,
          serviceName: data.service,
          preferredDate: data.preferredDate,
          message: data.message || null,
        },
      }),
    list: async () =>
      prisma.booking.findMany({ orderBy: { createdAt: "desc" } }),
  },

  contact: {
    create: async (data: ContactInput) =>
      prisma.contactMessage.create({
        data: {
          name: data.name,
          email: data.email,
          phone: data.phone || null,
          message: data.message,
        },
      }),
  },

  newsletter: {
    subscribe: async (data: NewsletterInput) =>
      prisma.newsletterSubscriber.upsert({
        where: { email: data.email },
        update: {},
        create: { email: data.email },
      }),
  },

  media: {
    list: async () => prisma.media.findMany({ orderBy: { createdAt: "desc" } }),
    create: async (data: { url: string; filename?: string | null; publicId?: string | null }) =>
      prisma.media.create({
        data: { url: data.url, filename: data.filename ?? null, publicId: data.publicId ?? null },
      }),
    byId: async (id: string) => prisma.media.findUnique({ where: { id } }),
    remove: async (id: string) => prisma.media.delete({ where: { id } }),
  },

  settings: {
    /** Custom head/body/footer code for the public site. Never throws — falls back to empty on DB errors. */
    get: async () => {
      try {
        const settings = await prisma.siteSettings.findUnique({ where: { id: "main" } });
        if (settings) return settings;
      } catch (err) {
        console.error("[settings] DB unavailable:", err);
      }
      return { id: "main", headCode: null, bodyCode: null, footerCode: null, updatedAt: new Date() };
    },
    update: async (data: UpdateSiteSettingsInput) =>
      prisma.siteSettings.upsert({
        where: { id: "main" },
        update: {
          headCode: data.headCode || null,
          bodyCode: data.bodyCode || null,
          footerCode: data.footerCode || null,
        },
        create: {
          id: "main",
          headCode: data.headCode || null,
          bodyCode: data.bodyCode || null,
          footerCode: data.footerCode || null,
        },
      }),
  },
};
