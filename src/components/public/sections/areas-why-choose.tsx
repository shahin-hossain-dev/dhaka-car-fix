import { Clock, ShieldCheck, DollarSign, Zap, Award, Users, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { SITE } from "@/lib/constants/site";
import { AREAS_WHY_CHOOSE } from "@/lib/constants/areas-page";

const ICONS = [Clock, ShieldCheck, DollarSign, Zap, Award, Users];

export function AreasWhyChoose() {
  return (
    <section aria-labelledby="areas-why-heading" className="bg-bone/40 py-12 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-8">
        <SectionHeading
          id="areas-why-heading"
          eyebrow={AREAS_WHY_CHOOSE.eyebrow}
          align="center"
          lines={[AREAS_WHY_CHOOSE.headline]}
          className="mb-4"
        />
        <p className="mx-auto mb-8 sm:mb-14 max-w-[560px] text-center text-sm sm:text-base leading-relaxed text-muted">
          {AREAS_WHY_CHOOSE.subhead}
        </p>

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {AREAS_WHY_CHOOSE.features.map((feature, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <div
                key={feature.title}
                className="flex flex-col items-center rounded-[20px] border border-line-soft bg-paper px-5 py-7 text-center shadow-[0_2px_8px_rgba(15,23,42,0.04)] transition-all duration-300 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-2 hover:border-tint-border hover:shadow-[0_24px_44px_-22px_rgba(15,23,42,0.3)]"
              >
                <span className="mb-4 inline-flex items-center rounded-full bg-primary px-3 py-1 text-[10px] font-bold tracking-wide text-ink uppercase">
                  {feature.tag}
                </span>
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-bone text-primary">
                  <Icon className="h-5 w-5" strokeWidth={2.5} aria-hidden />
                </span>
                <h3 className="mb-1.5 text-sm font-extrabold tracking-tight text-ink">
                  {feature.title}
                </h3>
                <p className="text-xs font-semibold text-primary">{feature.stat}</p>
              </div>
            );
          })}
        </div>

        {/* Stats */}
        <dl className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {[
            { value: SITE.stats.carsServiced, label: "Happy Clients" },
            { value: `${SITE.stats.rating}/5`, label: "Rating" },
            { value: "24/7", label: "Support" },
            { value: SITE.stats.yearsInDhaka, label: "Years Experience" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <dd className="font-display text-4xl leading-none text-primary sm:text-5xl">
                {stat.value}
              </dd>
              <dt className="mt-2.5 text-[11px] font-semibold tracking-[0.15em] text-muted uppercase">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>

        <p className="mt-10 flex items-center justify-center gap-2 text-center text-sm text-muted">
          <CheckCircle2 className="h-4 w-4 text-primary" strokeWidth={2.5} aria-hidden />
          Serving all areas of Dhaka with consistent quality
        </p>
      </div>
    </section>
  );
}
