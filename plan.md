# SEO Improvement Plan

Audit date: 2026-09-27

Already in place: `robots.ts`, `sitemap.ts`, canonical URLs on every public page,
JSON-LD (AutoRepair, LocalBusiness, FAQPage, Service, BlogPosting, BreadcrumbList),
`noindex` on dashboard/login/register, per-post and per-service metadata from the CMS.

Legend: `[ ]` todo · `[?]` needs a business decision before code changes

---

## 1. Needs client input (blocking)

- [?] **Brand vs. offering mismatch.** The name/tagline says "Car Battery Repair Dubai —
  Car Battery Service Experts" but `SITE.description` and ~20 services cover AC, engine,
  brakes, bodywork. Decide: general car repair brand, or battery-first homepage with
  other services on their own pages. Then update `SITE.tagline` / `SITE.description`
  (`src/lib/constants/site.ts`) and homepage H1 (`hero-section.tsx`).
- [?] **Address is inconsistent (NAP).** Schema, map embed and `SITE.address` say
  **Business Bay**; copy says **Al Quoz** in:
  - `src/app/(public)/contact/page.tsx` (meta description)
  - `src/components/public/sections/contact-page-hero.tsx`
  - `src/components/public/sections/about-story.tsx`
  - `src/components/public/sections/about-workshop.tsx` (text + image alt)
  - `src/lib/constants/about.ts` (eyebrow, intro, milestones)
  Must match the Google Business Profile exactly.
- [?] **Opening hours conflict.** Schema says 24/7; `SITE.hours.standard` says
  "Sat–Thu · 7AM–11PM". Confirm real hours.
- [?] **Review rating is hardcoded** (4.9 / 1,247 in `SITE.stats`, emitted as
  `aggregateRating` in `src/lib/seo.ts`). Self-serving ratings don't earn stars and fake
  numbers risk a manual action. Remove, or supply real GBP figures.
- [?] **Placeholder data.** Social URLs are bare domains (`https://instagram.com/` etc.);
  DED licence `1234567` and TRN `100456789012345` look fake. Need real values or remove.

## 2. High priority (can do now)

- [ ] **Add OG / share image.** `seo.ts` references `/opengraph-image` but no file exists
  (404 in JSON-LD `image` and publisher `logo`). Add `src/app/opengraph-image.tsx`
  (or `.jpg`, 1200×630) and a real logo URL for the publisher logo.
- [ ] **Sitemap missing routes.** Add `/areas` and `/services/battery-replacement` to
  `STATIC_ROUTES` in `src/app/sitemap.ts` (skip battery-replacement in the DB loop if a
  service with that slug exists, to avoid duplicates).
- [ ] **Homepage title duplicates brand.** Root template `%s | {SITE.name}` also wraps the
  homepage title. Use `title: { absolute: ... }` in `src/app/(public)/page.tsx`.
- [ ] **Merge duplicate business entities.** Homepage emits both `AutoRepair` and
  `LocalBusiness` with different `@id`s. Keep one `AutoRepair` node and add `logo`,
  `sameAs` (real socials + `SITE.address.googleBusinessUrl`), `hasMap`, `description`.

## 3. Medium priority

- [ ] **Per-page Open Graph.** About, Contact, Brands, Areas, Services, Battery only set
  title/description/canonical and inherit the homepage `og:url`. Add `openGraph`
  (title, description, url, image) per page — ideally via a small `buildMetadata()`
  helper in `src/lib/seo.ts`.
- [ ] **Area landing pages.** Add `/areas/[slug]` (e.g. Dubai Marina, JLT, Jumeirah,
  Business Bay) generated from `src/lib/constants/areas.ts`, each with unique copy,
  `Service` + `areaServed` schema, breadcrumbs, and sitemap entries.
- [ ] **Image performance.** `images.unoptimized: true` serves every image at full size
  (45 brand logos, hero, gallery). Re-enable optimization via the existing Cloudinary
  loader, or pre-size/convert assets to WebP.
- [ ] **Rendering strategy.** Homepage, services, blog are `force-dynamic` → slow TTFB.
  Switch to ISR (`revalidate`) + `revalidatePath` from the dashboard save APIs.
- [ ] **Blog author schema.** Use `Person` when `post.author` is set (currently always
  `Organization`) in `buildArticleJsonLd`.

## 4. Low priority / cleanup

- [ ] Remove leading double space in meta descriptions (`"  Car Battery Repair Dubai"`)
  in about, blog, brands, contact pages.
- [ ] Add `icon.png`, `apple-icon.png` and `manifest.ts` in `src/app/`.
- [ ] Service page desktop hero uses a CSS `background-image` — render a real `<img>`
  with alt text instead so it's indexable (`src/app/(public)/services/[slug]/page.tsx`).
- [ ] Wrap `serverApi.services.bySlug` / `blog.bySlug` in React `cache()` so
  `generateMetadata` and the page don't query twice.
- [ ] Add Google Search Console verification (via dashboard head code or
  `metadata.verification`) and submit the sitemap.

## 5. Security (not SEO, urgent)

- [ ] `.env` and `image-db/secrets.json` are committed to git. Rotate all secrets,
  `git rm --cached` both, and add them to `.gitignore`.
