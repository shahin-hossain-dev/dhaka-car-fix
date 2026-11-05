import Image from "next/image";
import { BadgeCheck, CalendarClock, Car, Check } from "lucide-react";
import { SITE } from "@/lib/constants/site";
import { WHY } from "@/lib/constants/copy";
import { ArrowButton, WaveNotch } from "./ui";

const STAT_ICONS = [CalendarClock, Car, BadgeCheck];

/**
 * "Why choose us" — full-bleed dark car photo, copy + checklist on the left,
 * glass stats panel bottom-right.
 */
export function LandingWhy() {
  return (
    <section
      aria-labelledby="why-heading"
      className="on-dark bg-ink-deep relative isolate overflow-hidden"
    >
      <Image
        src="/images/hero/image-2.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover object-[80%_center]"
      />
      {/* Keep the left (copy) side dark on every screen; the car stays visible on the right. */}
      <div
        className="from-ink-deep via-ink-deep/80 absolute inset-0 -z-10 bg-linear-to-r to-ink-deep/10"
        aria-hidden
      />
      <div
        className="from-ink-deep/70 absolute inset-0 -z-10 bg-linear-to-t via-transparent to-transparent lg:hidden"
        aria-hidden
      />

      <WaveNotch flip className="text-paper" />

      <div className="mx-auto grid w-[90%] max-w-[1320px] gap-12 pt-24 pb-16 sm:w-full sm:px-8 sm:pt-32 sm:pb-24 lg:grid-cols-[1.05fr_1fr] lg:items-end">
        <div>
          <h2
            id="why-heading"
            className="text-paper text-[clamp(30px,4.6vw,52px)] leading-[1.08] font-medium tracking-[-0.02em]"
          >
            Why Dhaka motorists{" "}
            <span className="text-primary">trust our team</span>
          </h2>
          <p className="text-paper/70 mt-5 max-w-lg text-sm leading-relaxed sm:text-base">
            Certified technicians, honest pricing and a workshop that comes to you. Call once and
            get your car moving again — at home, at the office or at the roadside.
          </p>

          <ul className="mt-8 grid grid-cols-2 gap-2.5 sm:gap-3">
            {WHY.features.map((feature) => (
              <li
                key={feature.title}
                title={feature.description}
                className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/6 px-2.5 py-2.5 backdrop-blur-md sm:gap-3 sm:px-3.5 sm:py-3"
              >
                <span className="bg-primary text-ink flex h-6 w-6 shrink-0 sm:h-7 sm:w-7 items-center justify-center rounded-full">
                  <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={3} aria-hidden />
                </span>
                <span className="text-paper text-xs leading-snug font-medium sm:text-[13px]">
                  {feature.title}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap gap-3">
            <ArrowButton href="/#contact">Book a service</ArrowButton>
            <ArrowButton href={SITE.contact.phoneHref} variant="ghost">
              {SITE.contact.phone}
            </ArrowButton>
          </div>
        </div>

        <dl className="grid grid-cols-3 divide-x divide-white/10 rounded-[28px] border border-white/12 bg-ink-deep/55 py-6 backdrop-blur-xl lg:ml-auto lg:w-full lg:max-w-[480px]">
          {WHY.stats.map((stat, i) => {
            const Icon = STAT_ICONS[i % STAT_ICONS.length];
            return (
              <div key={stat.label} className="flex flex-col items-center px-2 text-center">
                <span className="bg-primary/15 text-primary mb-3 flex h-10 w-10 items-center justify-center rounded-full">
                  <Icon className="h-4.5 w-4.5" strokeWidth={2.25} aria-hidden />
                </span>
                <dd className="text-paper text-2xl leading-none font-semibold sm:text-3xl">
                  {stat.value}
                </dd>
                <dt className="text-paper/60 mt-2 text-[11px] sm:text-xs">{stat.label}</dt>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
