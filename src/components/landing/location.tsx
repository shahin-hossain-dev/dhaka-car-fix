import Link from "next/link";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE } from "@/lib/constants/site";
import { AREAS } from "@/lib/constants/areas";
import { ArrowButton } from "./ui";

/** Chips shown before collapsing the rest into a "+N more" link to /areas. */
const FEATURED_AREAS = 12;

function InfoRow({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof MapPin;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <span className="bg-tint text-primary flex h-11 w-11 shrink-0 items-center justify-center rounded-full">
        <Icon className="h-5 w-5" strokeWidth={2.25} aria-hidden />
      </span>
      <div className="min-w-0">
        <p className="text-muted text-[11px] font-semibold tracking-[0.14em] uppercase">
          {label}
        </p>
        <div className="text-ink mt-1 text-[15px] leading-relaxed font-medium">
          {children}
        </div>
      </div>
    </div>
  );
}

/** Split layout: contact details + coverage on the left, flush-right map. */
export function LandingLocation() {
  return (
    <section
      id="areas"
      aria-labelledby="areas-heading"
      className="bg-paper"
    >
      <div className="grid lg:grid-cols-2">
        <div className="mx-auto w-[90%] max-w-[640px] py-16 sm:py-24 lg:mr-0 lg:ml-auto lg:w-full lg:max-w-[660px] lg:px-12">
          <h2
            id="areas-heading"
            className="text-ink text-[clamp(28px,4.2vw,46px)] leading-[1.12] font-medium tracking-[-0.02em]"
          >
            Visit our workshop <span className="text-primary">in {SITE.address.district}</span>
          </h2>
          <p className="text-muted mt-4 text-sm leading-relaxed sm:text-base">
            Questions about a booking, a battery or a roadside repair? Visit our workshop, give us
            a call or message us on WhatsApp — a mechanic answers, not a script.
          </p>

          <div className="mt-9 flex flex-col gap-6">
            <InfoRow icon={MapPin} label="Address">
              {SITE.address.district}
              <br />
              {SITE.address.city}, {SITE.address.country}
              <a
                href={SITE.address.googleBusinessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary mt-1 block text-[13px] font-semibold underline-offset-4 hover:underline"
              >
                Get directions ↗
              </a>
            </InfoRow>

            <InfoRow icon={Clock} label="Opening hours">
              {SITE.hours.standard}
              <br />
              <span className="text-primary">{SITE.hours.emergency}</span>
            </InfoRow>

            <InfoRow icon={Phone} label="Phone">
              <a href={SITE.contact.phoneHref} className="hover:text-primary transition-colors">
                {SITE.contact.phone}
              </a>
            </InfoRow>
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            <ArrowButton href={SITE.contact.phoneHref} icon={Phone}>
              Call now
            </ArrowButton>
            <ArrowButton
              href={SITE.contact.whatsappHref}
              icon={MessageCircle}
              variant="whatsapp"
              external
            >
              WhatsApp us
            </ArrowButton>
          </div>

          <div className="border-line mt-10 border-t pt-7">
            <p className="text-muted mb-3 text-[11px] font-semibold tracking-[0.14em] uppercase">
              Areas we serve
            </p>
            <ul className="flex flex-wrap gap-2">
              {AREAS.slice(0, FEATURED_AREAS).map((area) => (
                <li key={area}>
                  <Link
                    href="/areas"
                    className="bg-bone text-ink hover:bg-primary inline-flex rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors"
                  >
                    {area}
                  </Link>
                </li>
              ))}
              {AREAS.length > FEATURED_AREAS && (
                <li>
                  <Link
                    href="/areas"
                    className="bg-ink-deep text-paper hover:bg-primary hover:text-ink inline-flex rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors"
                  >
                    +{AREAS.length - FEATURED_AREAS} more areas →
                  </Link>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="bg-bone relative min-h-[360px] lg:min-h-full">
          <iframe
            src={SITE.address.mapEmbed}
            title="Dhaka service coverage map"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        </div>
      </div>
    </section>
  );
}
