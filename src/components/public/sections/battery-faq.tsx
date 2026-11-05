import { SectionHeading } from "@/components/shared/section-heading";
import { FaqAccordion } from "@/components/shared/faq-accordion";
import { SITE } from "@/lib/constants/site";
import { BATTERY_FAQS } from "@/lib/constants/battery-replacement";

export function BatteryFaq() {
  return (
    <section aria-labelledby="battery-faq-heading" className="bg-paper py-12 sm:py-20 lg:py-30">
      <div className="mx-auto max-w-[1100px] px-8">
        <SectionHeading
          id="battery-faq-heading"
          eyebrow="Battery Replacement — FAQ"
          align="center"
          lines={["Questions, Answered."]}
          className="mb-8 sm:mb-16"
        />

        <FaqAccordion faqs={BATTERY_FAQS} />

        <p className="mt-12 text-center text-[15px] text-muted">
          Still have questions?
          <a
            href={SITE.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1.5 font-bold text-primary underline underline-offset-4"
          >
            Chat with us on WhatsApp →
          </a>
        </p>
      </div>
    </section>
  );
}
