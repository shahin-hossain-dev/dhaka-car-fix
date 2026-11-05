import Image from "next/image";
import { EyebrowLabel } from "@/components/shared/eyebrow-label";
import { HEAT_SCIENCE } from "@/lib/constants/battery-replacement";

export function BatteryHeatScience() {
  return (
    <section aria-labelledby="heat-science-heading" className="bg-paper py-12 sm:py-20 lg:py-30">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-14 px-8 lg:grid-cols-[1fr_360px]">
        <div>
          <EyebrowLabel className="mb-4">{HEAT_SCIENCE.eyebrow}</EyebrowLabel>
          <h2
            id="heat-science-heading"
            className="font-display max-w-[720px] text-[clamp(26px,7vw,34px)] sm:text-[clamp(32px,4.5vw,56px)] leading-[0.95] font-normal tracking-[-0.5px] text-ink"
          >
            {HEAT_SCIENCE.headlineLines.map((line, i) => (
              <span key={i}>
                {line}
                <br />
              </span>
            ))}
            <span className="text-primary">{HEAT_SCIENCE.headlineAccent}</span>
          </h2>

          {HEAT_SCIENCE.intro.map((para, i) => (
            <p key={i} className="mt-5 max-w-[720px] text-sm sm:text-base leading-relaxed text-muted">
              {para}
            </p>
          ))}

          <h3 className="mt-12 text-xl font-extrabold tracking-[-0.3px] text-ink">
            {HEAT_SCIENCE.scienceTitle}
          </h3>
          {HEAT_SCIENCE.science.map((para, i) => (
            <p key={i} className="mt-4 max-w-[720px] text-sm sm:text-base leading-relaxed text-muted">
              {para}
            </p>
          ))}
        </div>

        <div className="flex flex-col self-start">
          <div className="relative h-55 w-full">
            <Image
              src="/images/others/engine-bay.webp"
              alt="Close-up of a vehicle engine bay"
              fill
              sizes="360px"
              className="object-cover"
            />
            <div className="absolute top-0 left-0 h-1.5 w-16 bg-primary" aria-hidden />
          </div>
          <div className="flex flex-col gap-px border border-line bg-line">
            {HEAT_SCIENCE.comparison.map((stat) => (
              <div key={stat.label} className="bg-paper p-8">
                <p className="font-display text-5xl leading-none text-primary">{stat.value}</p>
                <p className="mt-3 text-[11px] font-semibold tracking-[0.15em] text-muted uppercase">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
