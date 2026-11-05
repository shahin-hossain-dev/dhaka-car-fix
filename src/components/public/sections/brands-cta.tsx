import { ArrowRight, Phone } from "lucide-react";
import { SkewedButton } from "@/components/shared/skewed-button";
import { SITE } from "@/lib/constants/site";

export function BrandsCta() {
  return (
    <section aria-labelledby="brands-cta-heading" className="on-dark bg-ink py-12 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-8 text-center">
        <h2
          id="brands-cta-heading"
          className="font-display mx-auto max-w-[640px] text-[clamp(26px,7vw,34px)] sm:text-[clamp(32px,5vw,56px)] leading-[0.95] font-normal text-paper"
        >
          Your brand not listed? <span className="text-primary">Just give us a call.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-[520px] text-sm sm:text-base leading-relaxed text-paper/70">
          New brands and rare imports land on our lift every week. If it drives
          on Dhaka roads, chances are we&apos;ve already worked on one.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <SkewedButton href="/#contact" variant="primary">
            Book a Service
            <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden />
          </SkewedButton>
          <SkewedButton href={SITE.contact.phoneHref} variant="outline">
            <Phone className="h-4 w-4" strokeWidth={2.5} aria-hidden />
            {SITE.contact.phone}
          </SkewedButton>
        </div>

        <p className="mx-auto mt-10 sm:mt-16 max-w-[720px] text-xs leading-relaxed text-paper/40">
          All manufacturer names and logos are trademarks of their respective
          owners and are shown for identification purposes only. {SITE.name} is
          an independent multi-brand workshop and is not affiliated with,
          endorsed by, or an authorized dealer for any manufacturer listed on
          this page.
        </p>
      </div>
    </section>
  );
}
