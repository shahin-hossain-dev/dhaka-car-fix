# Car Battery Fixing Dubai

Production-grade car-repair website for the Dubai market. Full-stack Next.js app:
SEO-optimized server-rendered marketing pages, a client-side admin dashboard
(stubbed for a follow-up turn), and the backend API — all in one project.

**This first deliverable is the Homepage.** The rest of the structure (Services,
Blog, About, Contact, Dashboard) is scaffolded with placeholders so adding each
page is a fill-in-the-blanks exercise.

## Tech stack

| Concern              | Library                                                        |
| -------------------- | -------------------------------------------------------------- |
| Framework            | Next.js 16 (App Router, TypeScript, Turbopack)                 |
| Styling              | Tailwind CSS v4 (`@theme` tokens in `src/styles/globals.css`)  |
| Component primitives | shadcn/ui (Radix) — added on demand into `components/ui`       |
| Icons                | lucide-react                                                   |
| Forms                | react-hook-form + zod resolver                                 |
| Client state         | zustand (with `persist` for the booking draft)                 |
| Server state         | @tanstack/react-query v5                                       |
| ORM / DB             | Prisma + PostgreSQL                                            |
| Auth (dashboard)     | Custom JWT (jose) in an httpOnly cookie + bcrypt               |
| Animation            | framer-motion (available; homepage uses CSS where it suffices) |
| Fonts                | next/font — Archivo (display) + Inter (body)                   |

## Getting started

```bash
npm install            # dependencies
cp .env.example .env   # then fill in the values
npm run db:generate    # generate the Prisma client
npm run dev            # http://localhost:3000
```

> The homepage renders entirely from static constants and needs **no database**.
> The booking / newsletter / contact API routes persist to Postgres when
> `DATABASE_URL` is configured, and otherwise log the payload and still return
> success — so the forms work end-to-end in development without a live DB.

## Environment variables

See `.env.example`:

- `NEXT_PUBLIC_SITE_URL` — canonical URL for SEO, sitemap and OpenGraph.
- `DATABASE_URL` — PostgreSQL connection string (Prisma).
- `JWT_SECRET` — secret for signing session JWTs (`openssl rand -base64 32`).
- `JWT_EXPIRES_IN` — token lifetime (default `7d`).

## Scripts

| Script                                          | Does                                   |
| ----------------------------------------------- | -------------------------------------- |
| `npm run dev`                                   | Dev server (Turbopack)                 |
| `npm run build`                                 | Production build                       |
| `npm run start`                                 | Serve the production build             |
| `npm run lint`                                  | ESLint                                 |
| `npm run format`                                | Prettier (with Tailwind class sorting) |
| `npm run db:generate` / `db:push` / `db:studio` | Prisma helpers                         |

## Architecture

```
src/
├── app/
│   ├── (public)/        # SSR, SEO — homepage + placeholder pages, public layout
│   ├── (dashboard)/     # auth-protected admin SPA (stubbed)
│   ├── (auth)/          # login / register (stubbed)
│   ├── api/             # route handlers: bookings, contact, newsletter, services, auth/*
│   ├── sitemap.ts / robots.ts
│   └── layout.tsx       # root: fonts, providers, metadata
├── components/
│   ├── ui/              # shadcn primitives (Accordion)
│   ├── public/          # public-page components (layout/ + sections/)
│   ├── dashboard/       # dashboard-page components (layout/ + sections/) — later turn
│   ├── shared/          # EyebrowLabel, SkewedButton, SectionHeading, NumberedCard, Logo, JsonLd
│   └── providers/       # QueryClientProvider + Toaster
├── lib/
│   ├── api/server.ts    # SERVER api client (Prisma) — `import "server-only"`
│   ├── api/client.ts    # CLIENT api client (fetch → /api/*)
│   ├── auth.ts          # session cookie helpers
│   ├── jwt.ts           # edge-safe JWT sign/verify (used by proxy/middleware)
│   ├── password.ts      # bcrypt hash/verify (node-only)
│   ├── db.ts            # Prisma singleton
│   ├── seo.ts           # JSON-LD builders
│   └── constants/       # services, brands, areas, site, copy
├── hooks/
│   ├── queries/         # TanStack Query hooks (separate from other hooks)
│   └── use-scrolled.ts
├── stores/              # zustand: useUIStore, useBookingDraftStore
├── schemas/             # zod schemas shared client + server
└── styles/globals.css   # Tailwind layers + design tokens
```

### Server vs client API layers

- **Server Component reading data?** Call `serverApi.*` directly (no React Query).
- **Client Component reading data?** Use a TanStack hook wrapping `clientApi.*`.
- **Form submission?** `useMutation` with `clientApi.*` — never `serverApi.*` on the client.
- **Route handler?** Validate with zod, then call `serverApi.*`.

## SEO

- All `(public)` routes are Server Components; only leaf interactivity (nav scroll,
  FAQ accordion, booking/newsletter forms, floating WhatsApp) is `'use client'`.
- Per-page `generateMetadata` / `metadata` with OpenGraph, Twitter, canonical.
- Homepage injects JSON-LD: `AutoRepair`, `LocalBusiness`, `FAQPage`
  (`src/lib/seo.ts`). `BreadcrumbList` helper ready for inner pages.
- `app/sitemap.ts` and `app/robots.ts` provided.

## Adding the next page (the pattern)

1. Add the route under `src/app/(public)/<page>/page.tsx` (replace the `ComingSoon`
   placeholder).
2. Reuse `SectionHeading`, `EyebrowLabel`, `SkewedButton` and the design tokens.
3. Pull content from `src/lib/constants/*` (extend as needed).
4. Export `metadata` / `generateMetadata` and add JSON-LD via `src/lib/seo.ts`.
5. New data? zod schema in `src/schemas/`, route handler in `src/app/api/`,
   `serverApi`/`clientApi` method, and a `hooks/queries/` hook.

## Notes

- The dashboard route group is protected by `src/proxy.ts` (verifies the JWT
  cookie, redirects to `/login`). It and the `/login` page are both
  `force-dynamic` so a CDN/reverse proxy in front of the app never serves a
  stale cached response for either route.
- `design/` holds the original design reference (excluded from lint/build).
