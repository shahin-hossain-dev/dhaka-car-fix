import { ArrowRight, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { PRICING } from "@/lib/constants/copy";
import { SITE } from "@/lib/constants/site";

export function PricingSection() {
  return (
    <section
      aria-labelledby="pricing-heading"
      className="bg-bone py-12 sm:py-20 lg:py-30"
    >
      <div className="mx-auto max-w-[1100px] px-8">
        <SectionHeading
          id="pricing-heading"
          eyebrow="Honest Numbers"
          align="center"
          lines={["Transparent Pricing."]}
          accent="No Surprises."
          className="mb-6"
        />
        <p className="mx-auto mb-8 sm:mb-16 max-w-[540px] text-center text-sm sm:text-base leading-relaxed text-muted">
          Starting prices in BDT (৳). Final quote after inspection. No hidden fees.
          No upsells. Ever.
        </p>

        {/* Pricing cards */}
        <div className="flex flex-col gap-4">
          {PRICING.map((row) => (
            <a
              key={row.no}
              href={`${SITE.contact.whatsappHref}?text=${encodeURIComponent(
                `Hello, I'd like to book: ${row.name}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 rounded-2xl border border-line-soft bg-paper px-6 py-7 shadow-[0_2px_8px_rgba(15,23,42,0.04)] transition-all duration-300 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1 hover:border-tint-border hover:shadow-[0_24px_44px_-22px_rgba(15,23,42,0.3)] sm:gap-8 sm:px-8"
            >
              <span className="font-display hidden text-sm tracking-[0.25em] text-line sm:block">
                / {row.no}
              </span>

              <span className="min-w-0">
                <span className="block text-[11px] font-bold tracking-[0.15em] text-primary uppercase">
                  {row.category}
                </span>
                <span className="font-display mt-1 block text-2xl leading-none tracking-tight text-ink sm:text-3xl">
                  {row.name}
                </span>
                <span className="mt-1.5 block text-xs text-muted">{row.time}</span>
              </span>

              <span className="inline-flex items-center gap-2 rounded-full bg-bone px-4 py-2 text-xs font-bold tracking-[0.15em] text-ink uppercase transition-colors group-hover:bg-primary group-hover:text-ink">
                Book
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />
              </span>
            </a>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <p className="inline-flex items-center gap-3.5 border-l-4 border-primary bg-paper px-7 py-5 text-sm text-ink">
            <ShieldCheck className="h-5 w-5 flex-shrink-0" aria-hidden />
            <span>
              Final price after physical inspection.{" "}
              <strong>No hidden charges, no commissions.</strong>
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
