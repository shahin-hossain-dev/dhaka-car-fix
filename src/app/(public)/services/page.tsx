import type { Metadata } from "next";
import { Wrench } from "lucide-react";
import { serverApi } from "@/lib/api/server";
import { buildPageSocial } from "@/lib/seo";
import { SplitPageHero } from "@/components/shared/split-page-hero";
import { NumberedCard } from "@/components/shared/numbered-card";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";

/** Shown when a service has no hero image uploaded yet. */
const FALLBACK_IMAGE = "/images/services/pre-purchase-inspection.svg";

const TITLE = "Services";
const DESCRIPTION =
  "Car battery replacement plus the full repair catalogue — AC, engine, brakes, bodywork and more, across Dhaka.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...buildPageSocial({ title: TITLE, description: DESCRIPTION, path: "/services" }),
  keywords: [
    "car repair services Dhaka",
    "car battery replacement service",
    "car AC repair Dhaka",
    "engine repair Dhaka",
    "brake repair Dhaka",
    "roadside assistance Dhaka",
    "mobile mechanic Dhaka",
  ],
  alternates: { canonical: "/services" },
};

// Services are read live from the DB so dashboard edits show up immediately —
// without this, the page would be statically prerendered and only pick up
// changes on the next build/revalidate. Matches the homepage.
export const dynamic = "force-dynamic";

export default async function ServicesPage() {
  const services = await serverApi.services.listPublic().catch(() => []);
  const active = services.filter((s) => s.active !== false);

  return (
    <>
      <Breadcrumbs items={[{ name: "Services", path: "/services" }]} />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <SplitPageHero
        id="services-hero-heading"
        eyebrow="What We Do"
        title="Complete Car Care,"
        accent="Under One Roof."
        subhead={
          active.length > 0
            ? `${active.length} specialties handled by certified technicians using OEM parts and dealer-grade diagnostics — at our workshop or wherever you are in Dhaka.`
            : "Certified technicians, OEM parts and dealer-grade diagnostics — at our workshop or wherever you are in Dhaka."
        }
        image="/images/hero/hero-mechanic.webp"
        imageAlt="Technician working on a car in Dhaka"
      />

      {/* ── SERVICE GRID ─────────────────────────────────────────────────── */}
      <section className="bg-paper py-12 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-8">
          {active.length === 0 ? (
            <div className="border-line flex flex-col items-center justify-center rounded-2xl border border-dashed py-24 text-center">
              <div className="bg-bone mb-4 flex h-16 w-16 items-center justify-center rounded-2xl">
                <Wrench size={28} className="text-muted" />
              </div>
              <h2 className="font-display text-ink mb-2 text-lg font-black">
                No services listed yet
              </h2>
              <p className="text-muted text-sm">
                Check back soon, or call us for anything you need.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {active.map((service) => (
                <NumberedCard
                  key={service.slug}
                  title={service.title}
                  description={service.description}
                  image={service.heroImage || FALLBACK_IMAGE}
                  href={`/services/${service.slug}`}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
