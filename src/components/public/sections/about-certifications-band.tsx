import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EyebrowLabel } from "@/components/shared/eyebrow-label";
import { BRAND_TIERS, BRAND_TOTAL } from "@/lib/constants/brand-logos";

const PREVIEW = BRAND_TIERS.flatMap((tier) => tier.brands).slice(0, 10);

export function AboutCertificationsBand() {
  return (
    <section aria-labelledby="certifications-heading" className="bg-bone py-12 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-8">
        <div className="mb-8 sm:mb-12 flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-[560px]">
            <EyebrowLabel className="mb-4">Certified Across Every Make</EyebrowLabel>
            <h2
              id="certifications-heading"
              className="font-display text-[clamp(26px,7vw,34px)] sm:text-[clamp(32px,4.5vw,52px)] leading-[0.95] font-normal text-ink"
            >
              {BRAND_TOTAL}+ Manufacturers.
              <br />
              One Workshop.
            </h2>
          </div>
          <Link
            href="/brands"
            className="inline-flex items-center gap-2.5 self-start border-b-2 border-primary pb-1 text-sm font-bold tracking-[0.1em] text-primary uppercase"
          >
            See all brands we service
            <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden />
          </Link>
        </div>

        <div className="grid grid-cols-3 gap-px border border-line bg-line sm:grid-cols-5">
          {PREVIEW.map((brand) => (
            <div
              key={brand.name}
              className="flex aspect-square items-center justify-center bg-paper p-6"
            >
              <div className="relative h-12 w-full">
                <Image
                  src={`/images/brands/${brand.file}`}
                  alt={`${brand.name} logo`}
                  fill
                  sizes="120px"
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
