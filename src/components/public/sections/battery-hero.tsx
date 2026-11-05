import { EyebrowLabel } from "@/components/shared/eyebrow-label";
import { BATTERY_HERO } from "@/lib/constants/battery-replacement";

export function BatteryHero() {
  return (
    <section
      aria-labelledby="battery-hero-heading"
      className="on-dark relative overflow-hidden bg-ink pt-14 pb-20 lg:pt-16 lg:pb-24"
    >
      <div className="absolute top-0 left-0 h-1.5 w-30 bg-primary" aria-hidden />

      <div className="relative mx-auto max-w-[1440px] px-8">
        <EyebrowLabel color="secondary" className="mb-5">
          {BATTERY_HERO.eyebrow}
        </EyebrowLabel>

        <h1
          id="battery-hero-heading"
          className="font-display max-w-[900px] text-[clamp(30px,8.5vw,40px)] sm:text-[clamp(44px,7vw,96px)] leading-[0.95] font-normal tracking-[-1px] text-paper"
        >
          {BATTERY_HERO.headlineLines.map((line, i) => (
            <span key={i}>
              {line}
              <br />
            </span>
          ))}
          <span className="text-primary">{BATTERY_HERO.headlineAccent}</span>
        </h1>

        <p className="mt-6 max-w-[620px] text-base leading-relaxed text-paper/70 sm:text-lg">
          {BATTERY_HERO.subhead}
        </p>

        <dl className="mt-12 grid grid-cols-2 border-y border-white/10 sm:grid-cols-4">
          {BATTERY_HERO.stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`px-6 py-8 first:pl-0 ${
                i < BATTERY_HERO.stats.length - 1 ? "border-r border-white/10" : ""
              }`}
            >
              <dd className="font-display text-4xl leading-none text-primary sm:text-5xl">
                {stat.value}
              </dd>
              <dt className="mt-2.5 text-[11px] font-semibold tracking-[0.15em] text-paper/60 uppercase">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
