import { ArrowRight, Phone, MessageCircle } from "lucide-react";
import { SkewedButton } from "@/components/shared/skewed-button";
import { SITE } from "@/lib/constants/site";
import { BATTERY_CTA } from "@/lib/constants/battery-replacement";

export function BatteryCta() {
  return (
    <section aria-labelledby="battery-cta-heading" className="on-dark bg-ink py-12 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-8 text-center">
        <h2
          id="battery-cta-heading"
          className="font-display mx-auto max-w-[640px] text-[clamp(26px,7vw,34px)] sm:text-[clamp(32px,5vw,56px)] leading-[0.95] font-normal text-paper"
        >
          {BATTERY_CTA.headline} <span className="text-primary">{BATTERY_CTA.headlineAccent}</span>
        </h2>
        <p className="mx-auto mt-5 max-w-[620px] text-sm sm:text-base leading-relaxed text-paper/70">
          Our service centre operates {BATTERY_CTA.hours}. {BATTERY_CTA.body}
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
          <SkewedButton href={SITE.contact.whatsappHref} variant="whatsapp">
            <MessageCircle className="h-4 w-4" strokeWidth={2.5} aria-hidden />
            WhatsApp Us
          </SkewedButton>
        </div>
      </div>
    </section>
  );
}
