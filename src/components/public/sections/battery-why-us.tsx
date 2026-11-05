import Image from "next/image";
import { EyebrowLabel } from "@/components/shared/eyebrow-label";
import { WHY_US } from "@/lib/constants/battery-replacement";

export function BatteryWhyUs() {
  return (
    <section aria-labelledby="battery-why-us-heading" className="bg-bone">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-stretch lg:grid-cols-2">
        {/* Content */}
        <div className="relative order-2 flex flex-col justify-center px-8 py-12 sm:py-20 lg:order-1 lg:px-16">
          <div className="absolute top-0 left-0 h-30 w-1.5 bg-primary lg:hidden" aria-hidden />

          <EyebrowLabel className="mb-4">{WHY_US.eyebrow}</EyebrowLabel>
          <h2
            id="battery-why-us-heading"
            className="font-display max-w-[560px] text-[clamp(26px,7vw,34px)] sm:text-[clamp(32px,4.5vw,56px)] leading-[0.95] font-normal tracking-[-0.5px] text-ink"
          >
            {WHY_US.headlineLines.map((line, i) => (
              <span key={i}>
                {line}
                <br />
              </span>
            ))}
            <span className="text-primary">{WHY_US.headlineAccent}</span>
          </h2>

          {WHY_US.paragraphs.map((para, i) => (
            <p key={i} className="mt-5 max-w-[560px] text-sm sm:text-base leading-relaxed text-muted">
              {para}
            </p>
          ))}

          <div className="mt-9 max-w-[560px] border-t border-line pt-8">
            <p className="mb-4 text-[11px] font-bold tracking-[0.25em] text-muted uppercase">
              ECU Registration Trained For
            </p>
            <div className="flex flex-wrap gap-3">
              {WHY_US.registrationBrands.map((brand) => (
                <span
                  key={brand}
                  className="border border-line bg-paper px-4 py-2 text-sm font-bold text-ink"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Image */}
        <div className="relative order-1 min-h-[360px] overflow-hidden lg:order-2 lg:min-h-[600px]">
          <Image
            src="/images/others/technician-workshop.webp"
            alt="Technician working under the open hood of a vehicle"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-tl from-ink/50 to-transparent" />
          <div className="absolute top-8 right-8 bg-primary px-6 py-5 text-right">
            <p className="font-display text-4xl leading-none text-paper">30–60min</p>
            <p className="mt-1.5 text-[11px] font-bold tracking-[0.15em] text-paper uppercase">
              Workshop Turnaround
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
