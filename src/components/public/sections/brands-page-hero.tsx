import { SplitPageHero } from "@/components/shared/split-page-hero";
import { BRAND_TOTAL } from "@/lib/constants/brand-logos";
import { SITE } from "@/lib/constants/site";

const STATS = [
  { value: `${BRAND_TOTAL}+`, label: "Manufacturers Serviced" },
  { value: SITE.stats.yearsInDhaka, label: "Years in Dhaka" },
  { value: "18", label: "Master Technicians" },
  { value: "24/7", label: "Emergency Support" },
];

export function BrandsPageHero() {
  return (
    <SplitPageHero
      id="brands-hero-heading"
      eyebrow="Every Badge, Every Bay"
      title="Expert Repairs for"
      accent="Every Car Brand."
      subhead={`From Bugatti to Daihatsu — one workshop, ${BRAND_TOTAL}+ manufacturers. Master technicians certified across European, Japanese, Korean and American makes, with OEM-spec parts and dealer-level diagnostics for every one of them.`}
      image="/images/others/technician-workshop.webp"
      imageAlt="Technician working under the open bonnet of an SUV in our workshop"
      stats={STATS}
    />
  );
}
