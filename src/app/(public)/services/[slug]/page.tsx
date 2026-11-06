import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE } from "@/lib/constants/site";
import { serverApi } from "@/lib/api/server";
import { JsonLd } from "@/components/shared/json-ld";
import { buildServiceJsonLd, buildFaqJsonLd } from "@/lib/seo";
import { resolveLucideIcon } from "@/lib/lucide-icon";
import { FaqAccordion } from "@/components/shared/faq-accordion";
import { Testimonials } from "@/components/public/sections/testimonials";
import { ServiceAreas } from "@/components/public/sections/service-areas";
import { ServiceCta } from "@/components/public/sections/service-cta";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { SplitPageHero } from "@/components/shared/split-page-hero";
import type {
  ServiceSection,
  ServiceGrid,
  ServiceGridItem,
  ServiceFaq,
  ServiceFaqItem,
} from "@/schemas/service";

const FALLBACK_HERO_IMAGE = "/images/hero/hero-mechanic.webp";

/** Styles CMS-authored <table>s: rounded card, dark header row, zebra rows, scrolls sideways on mobile. */
const TABLE_STYLES = [
  "[&_table]:my-8 [&_table]:block [&_table]:w-full [&_table]:overflow-x-auto [&_table]:rounded-2xl [&_table]:border-separate [&_table]:border-spacing-0 [&_table]:text-left [&_table]:text-[15px] [&_table]:ring-1 [&_table]:ring-black/8",
  "[&_thead]:bg-ink-deep [&_th]:bg-ink-deep [&_th]:px-5 [&_th]:py-3.5 [&_th]:text-xs [&_th]:font-semibold [&_th]:tracking-[0.1em] [&_th]:text-paper [&_th]:uppercase",
  "[&_td]:min-w-44 [&_td]:border-t [&_td]:border-line [&_td]:px-5 [&_td]:py-4 [&_td]:align-top [&_td]:leading-relaxed [&_td]:text-ink/75",
  "[&_td:first-child]:font-semibold [&_td:first-child]:text-ink [&_tbody_tr:nth-child(even)]:bg-bone/50",
  "[&_td_p]:m-0 [&_th_p]:m-0 [&_td]:border-l-0 [&_th]:border-0",
].join(" ");

type Props = { params: Promise<{ slug: string }> };

// Rebuilt in the background at most every 5 minutes, so dashboard edits show up
// without a redeploy (matches the homepage).
export const revalidate = 300;

// Prerender every active service at build time so the first visitor (and
// Googlebot) gets ready-made HTML. If the DB is unreachable during the build we
// return [] instead of failing — those pages are then rendered on first request.
// Services created later still work (dynamicParams defaults to true).
export async function generateStaticParams() {
  const services = await serverApi.services.list().catch(() => []);
  return services.map((service) => ({ slug: service.slug }));
}

// Shared by generateMetadata and the page so each request hits the DB once.
const getService = cache((slug: string) =>
  serverApi.services.bySlug(slug).catch(() => null),
);

const altBg = (i: number) => (i % 2 === 0 ? "bg-paper" : "bg-bone");

const asArray = <T,>(value: unknown): T[] => (Array.isArray(value) ? (value as T[]) : []);

function BlockHeading({
  title,
  subtitle,
  className,
}: {
  title?: string | null;
  subtitle?: string | null;
  className: string;
}) {
  if (!title && !subtitle) return null;
  return (
    <div className={`${className} text-center`}>
      {title && (
        <h2 className="font-display text-3xl font-black tracking-tight text-ink">{title}</h2>
      )}
      {subtitle && <p className="mt-3 text-sm text-muted sm:text-base">{subtitle}</p>}
    </div>
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) return { title: "Service Not Found" };

  const title = service.heroTitle || service.title;
  const description = service.heroSubtitle || service.description;
  const path = `/services/${slug}`;
  const keywords = service.metaKeywords
    ? service.metaKeywords.split(",").map((k) => k.trim()).filter(Boolean)
    : undefined;

  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: SITE.name,
      title,
      description,
      url: path,
      images: [{ url: service.heroImage || SITE.ogImage }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [service.heroImage || SITE.ogImage],
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) notFound();

  const heading = service.heroTitle || service.title;
  const subheading = service.heroSubtitle || service.description;
  const sections = asArray<ServiceSection>(service.sections);
  const grids = asArray<ServiceGrid>(service.grids);
  const faqs = asArray<ServiceFaq>(service.faqs);

  // Content sections and grid sections share one ordered sequence (set in the
  // dashboard) so either type can be interleaved before/after the other.
  type PageBlock =
    | { type: "content"; data: ServiceSection; order: number }
    | { type: "grid"; data: ServiceGrid; order: number };
  const blocks: PageBlock[] = [
    ...sections.map((section, i) => ({ type: "content" as const, data: section, order: section.order ?? i })),
    ...grids.map((grid, i) => ({ type: "grid" as const, data: grid, order: grid.order ?? (sections.length + i) })),
  ].sort((a, b) => a.order - b.order);

  // Flatten all FAQs for JSON-LD (map to { q, a } shape expected by buildFaqJsonLd)
  const allFaqItems = faqs.flatMap((f) =>
    (f.items ?? []).map((item: ServiceFaqItem) => ({ q: item.question, a: item.answer }))
  );

  return (
    <>
      <JsonLd data={buildServiceJsonLd({ name: service.title, description: service.description, path: `/services/${slug}` })} />
      {allFaqItems.length > 0 && (
        <JsonLd data={buildFaqJsonLd(allFaqItems)} />
      )}
      <Breadcrumbs
        items={[
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${slug}` },
        ]}
      />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <SplitPageHero
        id="service-hero-heading"
        title={heading}
        subhead={subheading}
        image={service.heroImage || FALLBACK_HERO_IMAGE}
        imageAlt={heading}
        unoptimized={Boolean(service.heroImage)}
        size="md"
        imageFirstOnMobile
      />

      {/* ── PAGE SECTIONS (content + grid, interleaved per admin order) ── */}
      {blocks.map((block, idx) => {
        const bg = altBg(idx);

        if (block.type === "content") {
          const section = block.data;
          // If no explicit image position, alternate based on index
          const imageOnLeft = section.image ? section.imagePosition === "LEFT" : idx % 2 === 0;

          return (
            <section key={section.id} className={`py-12 sm:py-20 ${bg}`}>
              <div className="mx-auto max-w-[1280px] px-6">
                <BlockHeading title={section.title} subtitle={section.subtitle} className="mb-10" />

                {/* Content + Image layout */}
                <div className={`flex flex-col gap-10 ${section.image ? "lg:flex-row lg:items-center" : ""} ${section.image && imageOnLeft ? "lg:flex-row-reverse" : ""}`}>
                  {section.content && (
                    <div
                      className={`flex-1 prose prose-lg max-w-none text-ink ${TABLE_STYLES}`}
                      dangerouslySetInnerHTML={{ __html: section.content }}
                    />
                  )}
                  {section.image && (
                    <div className="flex-1">
                      <div className="overflow-hidden rounded-[28px] shadow-[0_30px_60px_-30px_rgba(15,23,42,0.4)]">
                        {/* eslint-disable-next-line @next/next/no-img-element -- CMS-supplied URL, not in the Next Image loader's domain list */}
                        <img
                          src={section.image}
                          alt={section.title || service.title}
                          loading="lazy"
                          className="h-full w-full object-cover"
                          style={{ maxHeight: "480px" }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </section>
          );
        }

        const grid = block.data;
        return (
          <section key={grid.id} className={`py-12 sm:py-20 ${bg}`}>
            <div className="mx-auto max-w-[1280px] px-6">
              <BlockHeading title={grid.title} subtitle={grid.subtitle} className="mb-8 sm:mb-12" />
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {(grid.items ?? []).map((item: ServiceGridItem) => {
                  const LucideIcon = resolveLucideIcon(item.icon);
                  return (
                    <div
                      key={item.id}
                      className="group flex flex-col gap-3 rounded-[20px] border border-line-soft bg-paper p-6 shadow-[0_2px_8px_rgba(15,23,42,0.04)] transition-all duration-300 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-2 hover:border-tint-border hover:shadow-[0_24px_44px_-22px_rgba(15,23,42,0.3)]"
                    >
                      {item.icon && (
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-tint text-2xl">
                          {LucideIcon ? <LucideIcon size={24} className="text-primary" /> : item.icon}
                        </div>
                      )}
                      {item.title && (
                        <h3 className="font-display text-base font-black text-ink">{item.title}</h3>
                      )}
                      {item.description && (
                        <p className="text-sm leading-relaxed text-muted">{item.description}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}

      {/* ── REVIEWS ──────────────────────────────────────────────────── */}
      <Testimonials />

      {/* ── FAQ SECTIONS ──────────────────────────────────────────────── */}
      {faqs.map((faq, fIdx) => (
        <section key={faq.id} className={`py-12 sm:py-20 lg:py-30 ${altBg(fIdx)}`}>
          <div className="mx-auto max-w-[1100px] px-6 sm:px-8">
            <BlockHeading title={faq.title} subtitle={faq.subtitle} className="mb-8 sm:mb-12" />
            <FaqAccordion
              faqs={(faq.items ?? []).map((item: ServiceFaqItem) => ({ q: item.question, a: item.answer }))}
            />
          </div>
        </section>
      ))}

      {/* ── LOCATION & COVERAGE AREA ─────────────────────────────────── */}
      <ServiceAreas />

      {/* ── CTA ──────────────────────────────────────────────────────── */}
      <ServiceCta serviceName={heading} />
    </>
  );
}
