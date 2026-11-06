import type { Metadata } from "next";
import { SITE } from "@/lib/constants/site";
import { buildPageSocial } from "@/lib/seo";
import { AreasHero } from "@/components/public/sections/areas-hero";
import { AreasGrid } from "@/components/public/sections/areas-grid";
import { AreasWhyChoose } from "@/components/public/sections/areas-why-choose";
import { AreasCta } from "@/components/public/sections/areas-cta";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";

const TITLE = "Areas We Serve";
const DESCRIPTION = `Fast, reliable mobile car repair and battery replacement across every neighborhood in Dhaka. ${SITE.name} covers the whole city, 24/7.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...buildPageSocial({ title: TITLE, description: DESCRIPTION, path: "/areas" }),
  keywords: [
    "mobile car battery replacement Dhaka areas",
    "car battery replacement Gulshan",
    "car battery replacement Dhanmondi",
    "car battery replacement Banani",
    "car battery replacement Uttara",
    "car battery service near me",
  ],
  alternates: { canonical: "/areas" },
};

export default function AreasPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Areas We Serve", path: "/areas" }]} />
      <AreasHero />
      <AreasGrid />
      <AreasWhyChoose />
      <AreasCta />
    </>
  );
}
