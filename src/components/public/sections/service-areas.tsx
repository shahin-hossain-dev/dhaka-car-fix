import { ArrowRight, Clock, MapPin, Phone } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { SITE } from "@/lib/constants/site";

export function ServiceAreas() {
  return (
    <section
      id="areas"
      aria-labelledby="areas-heading"
      className="bg-bone py-12 sm:py-20 lg:py-30"
    >
      <div className="mx-auto w-[90%] max-w-[1440px] sm:w-full sm:px-8">
        <SectionHeading
          id="areas-heading"
          eyebrow="Coverage"
          align="center"
          lines={["Visit Our"]}
          accent="Workshop."
          className="mb-8 sm:mb-14"
        />

        {/* Info strip */}
        <div className="mb-6 flex flex-col gap-6 on-dark rounded-2xl bg-linear-to-br from-ink to-[#0f4250] p-5 shadow-[0_20px_45px_-24px_rgba(10,46,58,0.45)] sm:rounded-3xl sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="mb-5 text-[11px] font-bold tracking-[0.25em] text-primary uppercase">
              Workshop &amp; Mobile Coverage
            </p>
            <div className="flex flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:flex-wrap sm:gap-8">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={2.5} aria-hidden />
                <p className="text-sm leading-relaxed text-paper/80">
                  {SITE.address.district}
                  <br />
                  {SITE.address.city}, {SITE.address.country}
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={2.5} aria-hidden />
                <p className="text-sm leading-relaxed text-paper/80">
                  {SITE.hours.standard}
                  <br />
                  <span className="text-primary">{SITE.hours.emergency}</span>
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={2.5} aria-hidden />
                <a href={SITE.contact.phoneHref} className="text-sm font-semibold text-paper hover:text-primary">
                  {SITE.contact.phone}
                </a>
              </div>
            </div>
          </div>

          <a
            href="/areas"
            className="inline-flex items-center gap-2.5 self-start rounded-full bg-primary px-6 py-3 text-xs font-bold tracking-wider text-ink uppercase shadow-[0_10px_24px_-8px_rgba(0,194,160,0.35)] transition-all hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-[0_16px_32px_-10px_rgba(0,194,160,0.42)] lg:shrink-0"
          >
            See All Areas
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />
          </a>
        </div>

        {/* Map — edge-to-edge on mobile (breaks out of the section's px-8 via
            negative margin), full width within the container from sm up. */}
        <div className="border-line-soft relative h-72 overflow-hidden rounded-2xl border shadow-[0_2px_8px_rgba(10,46,58,0.05)] sm:h-90 sm:w-full sm:rounded-3xl lg:h-120">
          <iframe
            src={SITE.address.mapEmbed}
            title="Dhaka service coverage map"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </section>
  );
}
