import { ArrowRight, Phone, MessageCircle } from "lucide-react";
import { SkewedButton } from "@/components/shared/skewed-button";
import { SITE } from "@/lib/constants/site";

export function ServiceCta({ serviceName }: { serviceName?: string }) {
  return (
    <section aria-labelledby="service-cta-heading" className="on-dark bg-ink py-12 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-8 text-center">
        <h2
          id="service-cta-heading"
          className="font-display mx-auto max-w-[760px] text-[clamp(22px,6vw,28px)] sm:text-[clamp(26px,3.2vw,38px)] leading-[1.15] font-normal text-paper"
        >
          Book <span className="text-primary">{serviceName || "Your Service"}</span> Today
        </h2>
        <p className="mx-auto mt-5 max-w-[520px] text-sm sm:text-base leading-relaxed text-paper/70">
          Open {SITE.hours.standard.toLowerCase()}, including emergency callouts. Fast, professional service — give us a call or book online.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <SkewedButton href="/#contact" variant="primary">
            Book Appointment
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
