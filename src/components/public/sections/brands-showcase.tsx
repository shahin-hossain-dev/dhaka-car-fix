import Image from "next/image";
import { EyebrowLabel } from "@/components/shared/eyebrow-label";
import { BRAND_TIERS } from "@/lib/constants/brand-logos";

export function BrandsShowcase() {
  return (
    <section aria-label="Brands by service tier" className="bg-paper py-12 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-8">
        {BRAND_TIERS.map((tier, tierIndex) => (
          <div key={tier.key} className={tierIndex > 0 ? "mt-20 lg:mt-24" : ""}>
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-line pb-6">
              <div>
                <EyebrowLabel className="mb-3">
                  {String(tierIndex + 1).padStart(2, "0")}. {tier.title}
                </EyebrowLabel>
                <p className="max-w-[520px] text-sm leading-relaxed text-muted">
                  {tier.description}
                </p>
              </div>
              <span className="font-display text-5xl leading-none text-line">
                {tier.brands.length}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {tier.brands.map((brand) => (
                <div
                  key={brand.name}
                  className="group relative flex aspect-square flex-col items-center justify-center gap-3 rounded-[20px] border border-line-soft bg-paper p-6 shadow-[0_2px_8px_rgba(15,23,42,0.04)] transition-all duration-300 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-2 hover:border-tint-border hover:shadow-[0_24px_44px_-22px_rgba(15,23,42,0.3)]"
                >
                  <div className="relative h-16 w-full">
                    <Image
                      src={`/images/brands/${brand.file}`}
                      alt={`${brand.name} logo`}
                      fill
                      sizes="(min-width: 1024px) 160px, (min-width: 640px) 200px, 45vw"
                      className="object-contain"
                    />
                  </div>
                  <span className="text-center text-[11px] font-semibold tracking-[0.1em] text-muted uppercase transition-colors group-hover:text-ink">
                    {brand.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
