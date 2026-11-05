import Link from "next/link";
import {
  ChevronsRight,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { SITE } from "@/lib/constants/site";
import { AREAS } from "@/lib/constants/areas";
import { Logo } from "@/components/shared/logo";
import { SOCIAL_ICONS } from "@/components/shared/social-icons";
import { ArrowButton } from "@/components/landing/ui";
import { FooterServices } from "./footer-services";

const HEADING =
  "text-primary mb-6 flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] uppercase";

export function Footer() {
  return (
    <footer>
      <div className="on-dark bg-ink-deep relative overflow-hidden">
        {/* ---- Background shapes ---- */}
        {/* Slanted lighter panel across the left half */}
        <div
          className="pointer-events-none absolute inset-y-0 -left-1/4 w-3/4 -skew-x-12 bg-linear-to-b from-white/[0.035] to-white/[0.01]"
          aria-hidden
        />
        {/* Thin orange slash along the panel's edge */}
        <div
          className="bg-primary/25 pointer-events-none absolute inset-y-0 left-1/2 hidden w-px -skew-x-12 lg:block"
          aria-hidden
        />
        {/* Concentric rings (wheel / gauge motif) bleeding off the right edge */}
        <svg
          viewBox="0 0 600 600"
          aria-hidden
          className="pointer-events-none absolute top-1/2 -right-56 h-[640px] w-[640px] -translate-y-1/2 sm:-right-40"
        >
          <g fill="none" stroke="#ffffff">
            <circle cx="300" cy="300" r="290" strokeOpacity=".05" strokeWidth="1.5" />
            <circle cx="300" cy="300" r="225" strokeOpacity=".06" strokeWidth="1.5" />
            <circle
              cx="300"
              cy="300"
              r="160"
              strokeOpacity=".08"
              strokeWidth="10"
              strokeDasharray="2 14"
            />
            <circle cx="300" cy="300" r="95" strokeOpacity=".06" strokeWidth="1.5" />
          </g>
          <path
            d="M300 10a290 290 0 0 1 251 145"
            fill="none"
            stroke="#00c2a0"
            strokeOpacity=".5"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
        {/* Soft orange glow behind the pitch column */}
        <div
          className="bg-primary/15 pointer-events-none absolute -top-32 -left-24 h-72 w-72 rounded-full blur-3xl"
          aria-hidden
        />
        {/* Dot grid, faded out toward the bottom */}
        <div
          className="bg-dots pointer-events-none absolute inset-x-0 top-0 h-1/2 mask-b-from-0% mask-b-to-100%"
          aria-hidden
        />

        <div className="relative mx-auto max-w-[1320px] px-6 pt-20 pb-24 sm:px-8">
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
            {/* Pitch + newsletter */}
            <div>
              <h2 className="text-paper text-2xl leading-tight font-medium sm:text-[28px]">
                Your next repair is a <span className="text-primary">call away</span>
              </h2>
              <p className="text-paper/60 mt-4 max-w-[340px] text-sm leading-relaxed">
                Dhaka&apos;s most-trusted independent auto workshop since{" "}
                {SITE.stats.established}. Battery replacement and mobile repairs at your door,
                24/7 across the city.
              </p>

              <ArrowButton href={SITE.contact.phoneHref} icon={Phone} className="mt-6">
                Call now
              </ArrowButton>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <span className="border-primary/30 text-primary inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium">
                  <Clock className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />
                  24/7 Service
                </span>
                <span className="border-primary/30 text-primary inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium">
                  <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />
                  Certified
                </span>
              </div>

              <a
                href={SITE.address.googleBusinessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-paper mt-6 inline-flex items-center gap-2 text-xs font-semibold tracking-wide transition-colors"
              >
                View Our Business Profile
                <ExternalLink className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />
              </a>
            </div>

            {/* Services */}
            <div>
              <h3 className={HEADING}>
                <Wrench className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />
                Our Services
              </h3>
              <FooterServices />
            </div>

            {/* Areas */}
            <div>
              <h3 className={HEADING}>
                <MapPin className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />
                Service Areas
              </h3>
              <ul className="flex flex-col gap-3">
                {AREAS.slice(0, 7).map((area) => (
                  <li key={area}>
                    <Link
                      href="/areas"
                      className="text-paper/70 hover:text-paper inline-flex items-center gap-1.5 text-sm transition-colors"
                    >
                      <ChevronsRight className="text-primary h-3.5 w-3.5 shrink-0" strokeWidth={2.5} aria-hidden />
                      {area}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/areas"
                className="text-primary hover:text-paper mt-4 inline-block text-xs font-semibold tracking-wide transition-colors"
              >
                View All Areas →
              </Link>
            </div>

            {/* Contact */}
            <div className="sm:col-span-2 lg:col-span-1 lg:text-right">
              <h3 className={`${HEADING} lg:justify-end`}>
                <Phone className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />
                Get in Touch
              </h3>
              <div className="mb-7 flex flex-col gap-3.5 lg:items-end">
                <a
                  href={SITE.contact.phoneHref}
                  className="text-paper hover:text-primary text-lg font-semibold tracking-wide transition-colors"
                >
                  {SITE.contact.phone}
                </a>
                <p className="text-paper/60 text-sm leading-relaxed">
                  {SITE.address.district}, {SITE.address.city}
                </p>
                <a
                  href={SITE.contact.emailHref}
                  className="text-paper/60 hover:text-primary text-sm break-all transition-colors"
                >
                  {SITE.contact.email}
                </a>
                <Link
                  href="/sitemap.xml"
                  className="text-paper/70 hover:text-paper inline-flex items-center gap-1.5 text-sm transition-colors"
                >
                  <ChevronsRight className="text-primary h-3.5 w-3.5 shrink-0" strokeWidth={2.5} aria-hidden />
                  Sitemap
                </Link>
              </div>

              <div className="flex gap-2 lg:justify-end">
                {SOCIAL_ICONS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="text-paper hover:bg-primary hover:text-ink flex h-10 w-10 items-center justify-center rounded-full bg-white/8 transition-all hover:-translate-y-0.5"
                  >
                    {s.svg}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Logo notch — a paper-coloured bump carrying the brand mark. */}
        <svg
          viewBox="0 0 320 56"
          preserveAspectRatio="none"
          aria-hidden
          className="text-paper pointer-events-none absolute bottom-[-1px] left-1/2 h-12 w-64 -translate-x-1/2 fill-current sm:h-14 sm:w-80"
        >
          <path d="M0 56C62 56 86 3 160 3s98 53 160 53Z" />
        </svg>
        <div className="absolute bottom-0.5 left-1/2 z-10 -translate-x-1/2">
          <Logo tone="light" imageClassName="h-7 sm:h-8" />
        </div>
      </div>

      {/* Bottom strip — extra bottom padding clears the mobile bottom nav. */}
      <div className="bg-paper">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 pt-8 pb-28 text-xs sm:px-8 lg:pt-6 lg:pb-6">
          <p className="text-muted">
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/about" className="text-muted hover:text-primary transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-muted hover:text-primary transition-colors">
              Contact
            </Link>
            <a
              href="/whatsapp?to=developer"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-primary-hover transition-colors"
            >
              Developer
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
