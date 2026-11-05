import { EyebrowLabel } from "@/components/shared/eyebrow-label";
import { AREAS_HERO } from "@/lib/constants/areas-page";

export function AreasHero() {
  return (
    <section
      aria-labelledby="areas-hero-heading"
      className="relative overflow-hidden bg-bone py-12 sm:py-20 text-center lg:py-28"
    >
      <div
        className="absolute -top-16 -left-16 h-64 w-64 rounded-full bg-primary/10 blur-3xl"
        aria-hidden
      />
      <div
        className="absolute -right-16 -bottom-16 h-64 w-64 rounded-full bg-primary/10 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-[760px] px-8">
        <EyebrowLabel center className="mb-6">
          {AREAS_HERO.eyebrow}
        </EyebrowLabel>
        <h1
          id="areas-hero-heading"
          className="text-[clamp(26px,7vw,34px)] sm:text-[clamp(32px,5vw,48px)] leading-[1.1] font-extrabold tracking-[-0.5px] text-ink"
        >
          {AREAS_HERO.headline}
        </h1>
        <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
          {AREAS_HERO.subhead}
        </p>
      </div>
    </section>
  );
}
