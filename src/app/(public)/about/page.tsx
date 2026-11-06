import type { Metadata } from "next";
import { buildPageSocial } from "@/lib/seo";
import { AboutHero } from "@/components/about/about-hero";
import { AboutStorySection } from "@/components/about/about-story-section";
import { AboutTimeline } from "@/components/about/about-timeline";
import { AboutValuesGrid } from "@/components/about/about-values-grid";
import { AboutTeam } from "@/components/about/about-team";
import { AboutVisit } from "@/components/about/about-visit";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";

const TITLE = "About";
const DESCRIPTION =
  "The story behind Dhaka Car Fix — Dhaka's trusted independent auto workshop since 2020.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...buildPageSocial({ title: TITLE, description: DESCRIPTION, path: "/about" }),
  keywords: [
    "about car battery service Dhaka",
    "car battery experts Dhaka",
    "independent auto workshop Dhaka",
    "trusted car mechanic Dhaka",
    "car workshop Tejgaon",
    "car workshop Tejgaon Industrial Area",
  ],
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "About", path: "/about" }]} />
      <AboutHero />
      <AboutStorySection />
      <AboutTimeline />
      <AboutValuesGrid />
      <AboutTeam />
      <AboutVisit />
    </>
  );
}
