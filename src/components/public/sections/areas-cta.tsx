import Image from "next/image";
import { MessageCircle, Phone } from "lucide-react";
import { SkewedButton } from "@/components/shared/skewed-button";
import { SITE } from "@/lib/constants/site";

export function NeedHelpCta() {
  return (
    <section
      aria-labelledby="need-help-cta-heading"
      className="on-dark relative mt-6 overflow-hidden bg-ink py-12 text-left sm:mt-10 sm:py-16 lg:py-20"
    >
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero/image-2.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[85%_center] sm:object-center"
        />
      </div>

      <div className="relative z-10 mx-auto w-[90%] max-w-[640px] sm:w-full sm:px-8">
        <h2
          id="need-help-cta-heading"
          className="font-display text-[clamp(24px,4vw,40px)] font-bold tracking-[-0.5px] text-paper"
        >
          Broken Down Right Now?
        </h2>
        <p className="mt-3 text-sm text-paper/70 sm:text-base">
          Our team is available 24/7 to help with your car repair needs.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <SkewedButton
            href={SITE.contact.phoneHref}
            variant="primary"
            className="px-5 py-3 text-xs sm:px-8 sm:py-4 sm:text-sm"
          >
            <Phone className="h-4 w-4" strokeWidth={2.5} aria-hidden />
            Call Now
          </SkewedButton>
          <a
            href={SITE.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-5 py-3 text-xs font-bold text-paper shadow-[0_10px_24px_-8px_rgba(37,211,102,0.35)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-10px_rgba(37,211,102,0.42)] sm:px-7 sm:py-4 sm:text-sm"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={2.5} aria-hidden />
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
}

export function AreasCta() {
  return (
    <>
      <NeedHelpCta />

      <section aria-labelledby="areas-faq-cta-heading" className="bg-paper py-16 text-center lg:py-20">
        <div className="mx-auto w-[90%] max-w-[640px] sm:w-full sm:px-8">
          <h2
            id="areas-faq-cta-heading"
            className="font-display text-[clamp(26px,7vw,34px)] sm:text-[clamp(28px,4vw,40px)] font-normal tracking-[-0.5px] text-ink"
          >
            Not Sure What Your Car Needs?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-muted">
            Our expert team is ready to provide personalized answers to your specific queries.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <SkewedButton href={SITE.contact.phoneHref} variant="primary">
              <Phone className="h-4 w-4" strokeWidth={2.5} aria-hidden />
              Call Now {SITE.contact.phone}
            </SkewedButton>
            <a
              href={SITE.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-7 py-4 text-sm font-bold text-paper shadow-[0_10px_24px_-8px_rgba(37,211,102,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1ebe5a]"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={2.5} aria-hidden />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
