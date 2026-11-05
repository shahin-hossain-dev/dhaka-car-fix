import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { FEATURED_BRANDS } from "@/lib/constants/brand-logos";
import type { BrandLogo } from "@/lib/constants/brand-logos";
import {
  BATTERY_BRANDS,
  BATTERY_BRANDS_INTRO,
} from "@/lib/constants/battery-replacement";
import {
  ENGINE_OIL_BRANDS,
  ENGINE_OIL_BRANDS_INTRO,
} from "@/lib/constants/engine-oil";
import { SPARE_PARTS, SPARE_PARTS_INTRO } from "@/lib/constants/spare-parts";
import { ProductSlider } from "./product-slider";
import { CoverflowSlider } from "./coverflow-slider";
import { Container, SectionHead, WaveNotch } from "./ui";

type Intro = {
  eyebrow: string;
  headlineLines: readonly string[];
  headlineAccent: string;
  subhead: string;
};

function ProductSection({
  id,
  intro,
  background,
  children,
}: {
  id: string;
  intro: Intro;
  /** Background colour + texture utilities for this section. */
  background: string;
  children: React.ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className={`overflow-hidden py-16 sm:py-24 ${background}`}
    >
      <Container>
        <SectionHead
          id={id}
          eyebrow={intro.eyebrow}
          title={
            <>
              {intro.headlineLines.join(" ")}{" "}
              <span className="text-primary">{intro.headlineAccent}</span>
            </>
          }
          description={intro.subhead}
        />
      </Container>
      {children}
    </section>
  );
}

export function LandingBatteryBrands() {
  return (
    <ProductSection id="battery-brands-heading" intro={BATTERY_BRANDS_INTRO} background="bg-bone bg-plus-ink">
      <ProductSlider
        items={BATTERY_BRANDS.map((b) => ({
          name: b.name,
          tagline: b.tagline,
          src: `/images/batteries/${b.image}`,
          alt: `${b.name} car battery`,
        }))}
        aspect="aspect-square"
        padding="p-6"
      />
    </ProductSection>
  );
}

export function LandingEngineOil() {
  return (
    <ProductSection id="engine-oil-heading" intro={ENGINE_OIL_BRANDS_INTRO} background="bg-paper bg-[radial-gradient(ellipse_at_center,rgba(0,194,160,0.10),transparent_60%)]">
      <CoverflowSlider
        items={ENGINE_OIL_BRANDS.map((b) => ({
          name: b.name,
          tagline: b.tagline,
          src: `/images/engine-oil/${b.image}`,
          alt: `${b.name} engine oil`,
        }))}
      />
    </ProductSection>
  );
}

export function LandingSpareParts() {
  return (
    <ProductSection id="spare-parts-heading" intro={SPARE_PARTS_INTRO} background="bg-bone bg-dots-ink">
      <ProductSlider
        items={SPARE_PARTS.map((p) => ({
          name: p.name,
          tagline: p.tagline,
          src: `/images/spare-parts/${p.image}`,
          alt: p.name,
        }))}
        aspect="aspect-square"
        padding="p-5"
      />
    </ProductSection>
  );
}

/* ---------- Car-make marquee ---------- */

// Two rows so each line scrolls a different mix; each row is duplicated so the
// -50% marquee loop is seamless.
const half = Math.ceil(FEATURED_BRANDS.length / 2);
const ROW_1 = FEATURED_BRANDS.slice(0, half);
const ROW_2 = FEATURED_BRANDS.slice(half);

function LogoTrack({ brands, reverse }: { brands: BrandLogo[]; reverse?: boolean }) {
  const items = [...brands, ...brands];
  return (
    <div className="relative overflow-hidden" aria-hidden={reverse ? true : undefined}>
      <div className="from-paper absolute inset-y-0 left-0 z-10 w-12 bg-linear-to-r to-transparent sm:w-32" />
      <div className="from-paper absolute inset-y-0 right-0 z-10 w-12 bg-linear-to-l to-transparent sm:w-32" />
      <div
        className={`flex w-max items-center gap-4 whitespace-nowrap pt-3 pb-10 sm:gap-6 ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
      >
        {items.map((brand, i) => (
          <div
            key={`${brand.name}-${i}`}
            className="bg-paper group w-36 shrink-0 overflow-hidden rounded-[26px] shadow-[0_20px_36px_-24px_rgba(6,29,38,0.55)] ring-1 ring-black/5 transition-transform duration-300 hover:-translate-y-1.5 sm:w-44"
          >
            <div className="bg-bone relative h-28 sm:h-32">
              <div className="absolute inset-x-0 top-0 bottom-9 px-7 pt-5 sm:bottom-11">
                <div className="relative h-full w-full">
                  <Image
                    src={`/images/brands/${brand.file}`}
                    alt={`${brand.name} logo`}
                    fill
                    sizes="176px"
                    className="object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
              </div>
              <WaveNotch className="text-paper h-8 w-full sm:h-10 sm:w-full" />
              <span
                className="text-primary absolute bottom-0.5 left-1/2 z-10 -translate-x-1/2"
                aria-hidden
              >
                <ChevronDown className="h-3.5 w-3.5" strokeWidth={2.75} />
              </span>
            </div>
            <p className="text-primary px-3 pt-1 pb-4 text-center text-[13px] font-semibold">
              {brand.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function LandingCarBrands() {
  return (
    <section
      id="brands"
      aria-labelledby="brands-heading"
      className="bg-paper relative overflow-hidden pt-24 pb-16 sm:pt-32 sm:pb-24"
    >
      <WaveNotch flip className="text-ink-deep" />
      <Container>
        <SectionHead
          id="brands-heading"
          eyebrow="We service every make"
          title={
            <>
              Every make and model, <span className="text-primary">one expert team</span>
            </>
          }
          description="From German precision to Japanese reliability. Dealer-level diagnostics, OEM parts, and master technicians for every badge on the road."
        />
      </Container>
      <div className="-my-3 flex flex-col">
        <LogoTrack brands={ROW_1} />
        <LogoTrack brands={ROW_2} reverse />
      </div>
    </section>
  );
}
