import type { BookingInput } from "@/schemas/booking";
import type { ContactInput } from "@/schemas/contact";
import type { NewsletterInput } from "@/schemas/newsletter";
import type { LoginInput } from "@/schemas/auth";
import type { CreateUserInput, UpdateUserInput, UserRecord } from "@/schemas/user";
import type { CreateServiceInput, UpdateServiceInput, ServiceRecord } from "@/schemas/service";
import type { CreateBlogPostInput, UpdateBlogPostInput, BlogPostRecord } from "@/schemas/blog";
import type { MediaRecord } from "@/schemas/media";
import type { UpdateSiteSettingsInput, SiteSettingsRecord } from "@/schemas/settings";
import { convertToWebP } from "@/lib/convert-to-webp";

/** Normalized HTTP error thrown by the client API. */
export class HttpError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
    this.name = "HttpError";
  }
}

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let message = res.statusText;
    try {
      const body = await res.json();
      message = body?.message ?? body?.error ?? message;
    } catch {
      // non-JSON body — keep statusText
    }
    throw new HttpError(res.status, message);
  }

  // Some endpoints return 204 / empty bodies.
  const text = await res.text();
  return (text ? JSON.parse(text) : null) as T;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    credentials: "include",
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
  });
  return handleResponse<T>(res);
}

/** For file uploads — body is FormData, so no Content-Type (browser sets the multipart boundary). */
async function requestForm<T>(path: string, formData: FormData): Promise<T> {
  const res = await fetch(path, {
    method: "POST",
    credentials: "include",
    body: formData,
  });
  return handleResponse<T>(res);
}

/**
 * CLIENT api client — used in Client Components & TanStack Query hooks.
 * Calls our own /api/* route handlers. Never imports Prisma or server-only code.
 */
export const clientApi = {
  bookings: {
    create: (body: BookingInput) =>
      request<{ ok: true; id: string }>("/api/bookings", {
        method: "POST",
        body: JSON.stringify(body),
      }),
  },

  contact: {
    submit: (body: ContactInput) =>
      request<{ ok: true }>("/api/contact", {
        method: "POST",
        body: JSON.stringify(body),
      }),
  },

  newsletter: {
    subscribe: (body: NewsletterInput) =>
      request<{ ok: true }>("/api/newsletter", {
        method: "POST",
        body: JSON.stringify(body),
      }),
  },

  auth: {
    login: (body: LoginInput) =>
      request<{ id: string; email: string; name: string | null; role: string }>(
        "/api/auth/login",
        { method: "POST", body: JSON.stringify(body) },
      ),
    logout: () => request<{ ok: true }>("/api/auth/logout", { method: "POST" }),
    me: () => request<{ id: string; email: string; role: string }>("/api/auth/me"),
  },

  users: {
    list: () => request<UserRecord[]>("/api/users"),
    create: (body: CreateUserInput) =>
      request<UserRecord>("/api/users", { method: "POST", body: JSON.stringify(body) }),
    update: (id: string, body: UpdateUserInput) =>
      request<UserRecord>(`/api/users/${id}`, { method: "PATCH", body: JSON.stringify(body) }),
    remove: (id: string) => request<{ ok: true }>(`/api/users/${id}`, { method: "DELETE" }),
  },

  uploads: {
    /** Downscales + re-encodes the image as WebP, uploads it to Cloudinary, and resolves to its public URL string. */
    image: async (file: File) => {
      const formData = new FormData();
      try {
        const blob = await convertToWebP(file);
        const filename = file.name.replace(/\.[^.]+$/, "") + ".webp";
        formData.append("file", blob, filename);
      } catch {
        formData.append("file", file); // conversion failed — upload the original as-is
      }
      return requestForm<{ id: string; url: string }>("/api/uploads", formData);
    },
  },

  services: {
    list: () => request<ServiceRecord[]>("/api/services"),
    get: (id: string) => request<ServiceRecord>(`/api/services/${id}`),
    create: (body: CreateServiceInput) =>
      request<ServiceRecord>("/api/services", { method: "POST", body: JSON.stringify(body) }),
    update: (id: string, body: UpdateServiceInput) =>
      request<ServiceRecord>(`/api/services/${id}`, { method: "PUT", body: JSON.stringify(body) }),
    remove: (id: string) => request<{ ok: true }>(`/api/services/${id}`, { method: "DELETE" }),
  },

  blog: {
    list: () => request<BlogPostRecord[]>("/api/blog"),
    get: (id: string) => request<BlogPostRecord>(`/api/blog/${id}`),
    create: (body: CreateBlogPostInput) =>
      request<BlogPostRecord>("/api/blog", { method: "POST", body: JSON.stringify(body) }),
    update: (id: string, body: UpdateBlogPostInput) =>
      request<BlogPostRecord>(`/api/blog/${id}`, { method: "PUT", body: JSON.stringify(body) }),
    remove: (id: string) => request<{ ok: true }>(`/api/blog/${id}`, { method: "DELETE" }),
  },

  media: {
    list: () => request<MediaRecord[]>("/api/media"),
    remove: (id: string) => request<{ ok: true }>(`/api/media/${id}`, { method: "DELETE" }),
  },

  settings: {
    get: () => request<SiteSettingsRecord>("/api/settings"),
    update: (body: UpdateSiteSettingsInput) =>
      request<SiteSettingsRecord>("/api/settings", { method: "PUT", body: JSON.stringify(body) }),
  },
};
