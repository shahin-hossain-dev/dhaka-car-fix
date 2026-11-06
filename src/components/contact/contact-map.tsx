import { ExternalLink, Navigation } from "lucide-react";
import { SITE } from "@/lib/constants/site";
import { AREAS } from "@/lib/constants/areas";
import { Container } from "@/components/landing/ui";

const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${SITE.address.geo.latitude},${SITE.address.geo.longitude}`;

/** Split heading + full-bleed map with a floating address card. */
export function ContactMap() {
  return (
    <section aria-labelledby="contact-map-heading" className="bg-paper pt-16 sm:pt-24">
      <Container className="grid items-end gap-6 pb-10 lg:grid-cols-2 lg:gap-16 lg:pb-14">
        <h2
          id="contact-map-heading"
          className="text-ink text-[clamp(32px,4.6vw,54px)] leading-[1.05] font-medium tracking-[-0.03em]"
        >
          Serving <span className="text-primary">{AREAS.length}+</span>
          <br />
          areas across Dhaka
        </h2>
        <p className="text-muted max-w-[520px] text-sm leading-relaxed sm:text-base lg:justify-self-end">
          Our mobile mechanics drive to you anywhere in Dhaka — home, office, mall parking or
          roadside. Prefer to come to us? Visit the workshop in {SITE.address.district} below.
        </p>
      </Container>

      <div className="bg-bone relative h-[420px] sm:h-[480px]">
        <iframe
          src={SITE.address.mapEmbed}
          title={`${SITE.name} workshop location in ${SITE.address.district}`}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
        <div className="bg-paper absolute top-4 left-4 max-w-[280px] rounded-2xl p-4 shadow-[0_20px_40px_-20px_rgba(6,29,38,0.5)] sm:top-6 sm:left-6">
          <p className="text-ink text-sm font-semibold">{SITE.name}</p>
          <p className="text-muted mt-0.5 text-xs leading-relaxed">
            {SITE.address.street}, {SITE.address.city}, {SITE.address.country}
          </p>
          <p className="text-primary mt-1 text-xs font-semibold">{SITE.hours.standard}</p>
          <div className="mt-3 flex items-center gap-2">
            <a
              href={SITE.address.googleBusinessUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-ink-deep text-paper hover:bg-ink inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5" strokeWidth={2.25} aria-hidden />
              Open in Maps
            </a>
            <a
              href={DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Get directions"
              className="bg-primary/12 text-primary hover:bg-primary hover:text-ink flex h-8 w-8 items-center justify-center rounded-full transition-colors"
            >
              <Navigation className="h-3.5 w-3.5" strokeWidth={2.25} aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
