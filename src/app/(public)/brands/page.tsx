import type { Metadata } from "next";
import { BrandsPageHero } from "@/components/public/sections/brands-page-hero";
import { BrandsShowcase } from "@/components/public/sections/brands-showcase";
import { BrandsCta } from "@/components/public/sections/brands-cta";
import { BRAND_TOTAL } from "@/lib/constants/brand-logos";
import { buildPageSocial } from "@/lib/seo";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";

const TITLE = "Brands We Service";
const DESCRIPTION = `Dhaka Car Fix repairs ${BRAND_TOTAL}+ manufacturers across Dhaka — from Bugatti and Ferrari to Toyota and Honda. Master technicians, OEM-spec parts, dealer-level diagnostics.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...buildPageSocial({ title: TITLE, description: DESCRIPTION, path: "/brands" }),
  keywords: [
    "car battery brands Dhaka",
    "Toyota battery replacement Dhaka",
    "Nissan battery replacement Dhaka",
    "Mercedes battery replacement Dhaka",
    "BMW battery replacement Dhaka",
    "luxury car repair Dhaka",
    "all car makes mechanic Dhaka",
  ],
  alternates: { canonical: "/brands" },
};

export default function BrandsPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Brands", path: "/brands" }]} />
      <BrandsPageHero />
      <BrandsShowcase />
      <BrandsCta />
    </>
  );
}
