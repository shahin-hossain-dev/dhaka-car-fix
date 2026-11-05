import type { Metadata } from "next";
import { SITE } from "@/lib/constants/site";
import { JsonLd } from "@/components/shared/json-ld";
import { serverApi } from "@/lib/api/server";
import {
  buildAutoRepairJsonLd,
  buildFaqJsonLd,
  buildWebSiteJsonLd,
} from "@/lib/seo";

import { LandingHero } from "@/components/landing/hero";
import { LandingServices } from "@/components/landing/services";
import { LandingHowItWorks } from "@/components/landing/how-it-works";
import { LandingBanner } from "@/components/landing/banner";
import { LandingGallery } from "@/components/landing/gallery";
import { LandingAbout } from "@/components/landing/about";
import { LandingWhy } from "@/components/landing/why";
import { LandingVision } from "@/components/landing/vision";
import {
  LandingBatteryBrands,
  LandingCarBrands,
  LandingEngineOil,
  LandingSpareParts,
} from "@/components/landing/products";
import { LandingReviews } from "@/components/landing/reviews";
import { LandingFaq } from "@/components/landing/faq";
import { LandingJournal } from "@/components/landing/journal";
import { LandingLocation } from "@/components/landing/location";
import { BookingForm } from "@/components/public/sections/booking-form";

export const metadata: Metadata = {
  // `absolute` skips the root `%s | brand` template, which would otherwise
  // append the brand a second time.
  // Keep under ~52 chars so Google doesn't truncate it in results.
  title: { absolute: `${SITE.name} | 24/7 Battery Replacement` },
  description: SITE.description,
  alternates: { canonical: "/" },
};

// The page is statically prerendered; only LandingServices reads from the DB, so
// the cached HTML is regenerated at most every 5 minutes to pick up dashboard
// edits to services.
export const revalidate = 300;

export default async function HomePage() {
  const services = await serverApi.services.listPublic().catch(() => []);
  const serviceTitles = services
    .filter((s) => s.active !== false)
    .map((s) => s.title);

  return (
    <>
      <JsonLd data={buildWebSiteJsonLd()} />
      <JsonLd data={buildAutoRepairJsonLd(serviceTitles)} />
      <JsonLd data={buildFaqJsonLd()} />

      <LandingHero />
      <LandingHowItWorks />
      <LandingServices />
      <LandingBanner />
      <LandingGallery />
      <LandingAbout />
      <LandingWhy />
      <LandingVision />
      <LandingCarBrands />
      <LandingBatteryBrands />
      <LandingEngineOil />
      <LandingSpareParts />
      <LandingReviews />
      <LandingFaq />
      <LandingJournal />
      <BookingForm />
      <LandingLocation />
    </>
  );
}
