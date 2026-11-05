import Image from "next/image";
import {
  BadgeCheck,
  MapPin,
  ShieldCheck,
  Truck,
  Wrench,
} from "lucide-react";
import { SITE } from "@/lib/constants/site";
import { ABOUT } from "@/lib/constants/copy";
import { ArrowButton, Container } from "./ui";

const POINTS = ["Diagnose properly", "Fix it once", "Charge fairly"];

const HIGHLIGHTS = [
  { icon: Truck, label: "Workshop on wheels" },
  { icon: Wrench, label: "On-site repairs" },
  { icon: ShieldCheck, label: "Certified techs" },
];

export function LandingAbout() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-paper py-16 sm:py-24"
    >
      <Container className="flex flex-col gap-20 sm:gap-28">
        {/* Block 1 — workshop story */}
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          {/* Layered collage. Both photos keep their native aspect ratio so the
              logo baked into each shot is never cropped. */}
          <div className="relative pb-[22%] sm:pr-6">
            {/* Decorative backdrop: orange frame offset behind the main photo */}
            <div
              className="border-primary/30 absolute top-6 -left-3 h-[70%] w-[70%] rounded-[36px] border-2 sm:-left-5"
              aria-hidden
            />
            <div
              className="absolute -top-4 right-2 h-24 w-24 bg-[radial-gradient(var(--color-primary)_1.5px,transparent_1.5px)] bg-size-[12px_12px] opacity-40 sm:h-32 sm:w-32"
              aria-hidden
            />

            {/* Main photo */}
            <div className="bg-ink relative aspect-50/43 w-[92%] overflow-hidden rounded-[32px] shadow-[0_40px_70px_-40px_rgba(6,29,38,0.7)]">
              <Image
                src="/images/shop/shop.webp"
                alt="Technician repairing a car's fuse box at Dhaka Car Fix"
                fill
                sizes="(min-width: 1024px) 42vw, 92vw"
                className="object-cover"
              />
              <span className="bg-paper/90 text-ink absolute bottom-5 left-5 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold shadow-sm backdrop-blur-md">
                <MapPin className="text-primary h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />
                Tejgaon, Dhaka
              </span>
            </div>

            {/* Secondary photo overlapping the bottom-right corner */}
            <div className="ring-paper absolute right-0 bottom-0 aspect-square w-[48%] overflow-hidden rounded-[28px] shadow-[0_30px_60px_-30px_rgba(6,29,38,0.8)] ring-8">
              <Image
                src="/images/shop/shop-2.webp"
                alt="Inside the Dhaka Car Fix workshop bay"
                fill
                sizes="(min-width: 1024px) 22vw, 48vw"
                className="object-cover"
              />
            </div>

            {/* "Established" badge sitting in the space left of the second photo */}
            <div className="bg-ink-deep absolute bottom-3 left-[6%] flex items-center gap-3 rounded-2xl px-5 py-3.5 shadow-[0_20px_40px_-16px_rgba(6,29,38,0.7)] sm:bottom-6 sm:px-6 sm:py-4">
              <span className="bg-primary text-ink flex h-10 w-10 shrink-0 items-center justify-center rounded-full sm:h-11 sm:w-11">
                <ShieldCheck className="h-5 w-5" strokeWidth={2.25} aria-hidden />
              </span>
              <div>
                <p className="text-primary text-xl leading-none font-semibold sm:text-2xl">
                  {SITE.stats.established}
                </p>
                <p className="text-paper/75 mt-1 text-[9px] font-medium tracking-[0.16em] uppercase sm:text-[10px]">
                  Family-owned since
                </p>
              </div>
            </div>
          </div>

          <div className="lg:pl-4">
            <h2
              id="about-heading"
              className="text-ink text-[clamp(28px,4.2vw,46px)] leading-[1.12] font-medium tracking-[-0.02em]"
            >
              {ABOUT.headlineLines.join(" ")}{" "}
              <span className="text-primary">{ABOUT.headlineAccent}</span>
            </h2>

            <ul className="mt-6 flex flex-wrap gap-2">
              {POINTS.map((point) => (
                <li
                  key={point}
                  className="bg-tint text-tint-text inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold"
                >
                  <BadgeCheck className="h-4 w-4" aria-hidden />
                  {point}
                </li>
              ))}
            </ul>

            {ABOUT.body.map((para, i) => (
              <p key={i} className="text-body mt-5 max-w-[560px] text-sm leading-relaxed sm:text-base">
                {para}
              </p>
            ))}

            <dl className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
              {ABOUT.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-bone rounded-2xl p-4 text-center sm:p-5"
                >
                  <dd className="text-ink text-xl leading-none font-semibold sm:text-2xl">
                    {stat.value}
                    {stat.unit && (
                      <span className="text-muted ml-1 text-xs font-medium">{stat.unit}</span>
                    )}
                  </dd>
                  <dt className="text-muted mt-2 text-[10px] font-medium tracking-[0.12em] uppercase sm:text-[11px]">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <ArrowButton href="/#contact">Book a visit</ArrowButton>
              <a
                href="/about"
                className="text-ink hover:text-primary text-sm font-semibold underline decoration-primary/40 underline-offset-4 transition-colors"
              >
                Read our full story
              </a>
            </div>
          </div>
        </div>

        {/* Block 2 — authority panel */}
        <div className="on-dark bg-ink-deep bg-waves relative overflow-hidden rounded-[32px] px-6 py-10 sm:px-12 sm:py-14">
          <span className="bg-primary absolute inset-x-0 top-0 h-1.5" aria-hidden />
          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
            <div>
              <h3 className="text-paper text-[clamp(22px,3vw,32px)] leading-tight font-medium tracking-[-0.01em]">
                Your trusted <span className="text-primary">car care</span> partner —
                Dhaka&apos;s authority in mobile auto repair &amp; battery services
              </h3>

              <p className="text-paper/70 mt-5 text-sm leading-relaxed sm:text-base">
                <span className="text-primary font-semibold">{SITE.name}</span> is a
                Google-verified workshop and mobile mechanical unit based in{" "}
                <span className="text-paper font-semibold">{SITE.address.district}</span>.
                Alongside our workshop, we run a fleet of fully equipped,{" "}
                <span className="italic">&ldquo;workshops-on-wheels&rdquo;</span> that deliver
                precision diagnostics and repairs directly to your doorstep&mdash;anywhere in the
                city.
              </p>

              <p className="text-paper/70 mt-4 text-sm leading-relaxed sm:text-base">
                Our certified technicians leverage over{" "}
                <span className="text-paper font-semibold">
                  {SITE.stats.yearsInDhaka.replace("+", "")} years
                </span>{" "}
                of technical excellence to solve complex automotive failures on-site. From
                high-voltage battery failures in{" "}
                <span className="text-paper font-semibold">Motijheel</span> basement parkings
                to cooling system emergencies near{" "}
                <span className="text-paper font-semibold">Gulshan</span>, we bridge the gap
                between technical precision and rapid roadside recovery. We don&apos;t just repair
                vehicles; we safeguard your schedule and restore mobility for over{" "}
                <span className="text-paper font-semibold">{SITE.stats.carsServiced} drivers</span>{" "}
                across Bangladesh.
              </p>

              <ul className="mt-7 grid gap-3 sm:grid-cols-3">
                {HIGHLIGHTS.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3"
                  >
                    <span className="bg-primary text-ink flex h-9 w-9 shrink-0 items-center justify-center rounded-full">
                      <Icon className="h-4 w-4" strokeWidth={2.25} aria-hidden />
                    </span>
                    <span className="text-paper text-xs font-medium">{label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative aspect-4/3 overflow-hidden rounded-3xl ring-1 ring-white/10 lg:aspect-4/5">
              <Image
                src="/images/others/trust.webp"
                alt="Dhaka Car Fix mobile mechanics servicing a vehicle"
                fill
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="object-cover"
              />
              <div
                className="from-ink-deep/60 absolute inset-0 bg-linear-to-t via-transparent to-transparent"
                aria-hidden
              />
              <span className="bg-primary text-ink absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold">
                <MapPin className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />
                {SITE.address.district}, {SITE.address.city}
              </span>
              <span className="bg-paper/90 text-ink absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold backdrop-blur-md">
                <BadgeCheck className="text-primary h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />
                Google Verified
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
