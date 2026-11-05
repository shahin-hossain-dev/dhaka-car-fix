import Image from "next/image";
import { MessageCircle, Phone } from "lucide-react";
import { SITE } from "@/lib/constants/site";
import { HERO } from "@/lib/constants/copy";
import { ArrowButton, WaveNotch } from "./ui";

const STATS = [
  { value: `${SITE.stats.rating}★`, label: "Google rating" },
  { value: SITE.stats.carsServiced, label: "Cars serviced" },
  { value: SITE.stats.yearsInDhaka, label: "Years in Dhaka" },
];

export function LandingHero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="on-dark bg-ink-deep relative isolate flex min-h-svh flex-col justify-end overflow-hidden"
    >
      <Image
        src="/images/hero/hero-mechanic.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      {/* Readability scrims: dark on both sides (headline left, CTA block right), lighter in the middle, plus bottom-up. */}
      <div
        className="from-ink-deep/90 via-ink-deep/55 to-ink-deep/85 absolute inset-0 -z-10 bg-linear-to-r"
        aria-hidden
      />
      <div
        className="from-ink-deep/85 absolute inset-0 -z-10 bg-linear-to-t via-transparent to-ink-deep/55"
        aria-hidden
      />

      <div className="mx-auto w-full max-w-[1320px] px-5 pt-32 pb-24 sm:px-8 sm:pb-28">
        <div className="grid gap-10 lg:grid-cols-[1.7fr_1fr] lg:items-end lg:gap-16">
          <div className="min-w-0">
            <p className="border-primary/40 bg-ink-deep/40 text-paper mb-6 inline-flex items-center gap-2.5 rounded-full border py-1.5 pr-4 pl-3 text-xs font-medium backdrop-blur-md sm:text-[13px]">
              <span className="relative flex h-2 w-2" aria-hidden>
                <span className="animate-pulse-ring bg-primary absolute inline-flex h-full w-full rounded-full opacity-60" />
                <span className="bg-primary relative inline-flex h-2 w-2 rounded-full" />
              </span>
              {HERO.eyebrow}
            </p>

            <h1
              id="hero-heading"
              className="text-paper text-[clamp(34px,9.6vw,44px)] sm:text-[clamp(44px,6vw,56px)] lg:text-[clamp(32px,5vw,72px)] leading-[1.04] font-medium tracking-[-0.03em]"
            >
              {HERO.headline.map((line, li) => (
                <span key={li} className="block">
                  {line.map((seg, si) => (
                    <span key={si} className={seg.accent ? "text-primary" : undefined}>
                      {seg.text}
                    </span>
                  ))}
                </span>
              ))}
            </h1>
          </div>

          <div className="flex flex-col items-start gap-6 lg:items-end lg:text-right">
            <p className="text-paper/85 max-w-md text-base leading-relaxed sm:text-lg">
              {HERO.subhead}
            </p>

            <div className="flex flex-wrap gap-3 lg:justify-end">
              <ArrowButton href={SITE.contact.phoneHref} icon={Phone}>
                {HERO.primaryCta}
              </ArrowButton>
              <ArrowButton
                href={SITE.contact.whatsappHref}
                icon={MessageCircle}
                variant="whatsapp"
                external
              >
                {HERO.secondaryCta}
              </ArrowButton>
            </div>

            <dl className="grid w-full max-w-md grid-cols-3 divide-x divide-white/15 rounded-2xl border border-white/15 bg-white/6 py-3.5 backdrop-blur-md">
              {STATS.map((st) => (
                <div key={st.label} className="px-2 text-center">
                  <dd className="text-primary text-lg leading-none font-semibold sm:text-xl">
                    {st.value}
                  </dd>
                  <dt className="text-paper/65 mt-1.5 text-[10px] font-medium tracking-wide uppercase sm:text-[11px]">
                    {st.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <WaveNotch className="text-paper h-14 w-64 sm:w-80" />
      <a
        href="#services"
        aria-label="Scroll to services"
        className="border-primary absolute bottom-3 left-1/2 z-10 flex h-7 w-[18px] -translate-x-1/2 justify-center rounded-full border-2 pt-1 sm:h-8 sm:w-5"
      >
        <span className="animate-scroll-dot bg-primary h-1.5 w-1 rounded-full" aria-hidden />
      </a>
    </section>
  );
}
