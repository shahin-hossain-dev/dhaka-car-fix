import { CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { INCLUDED } from "@/lib/constants/battery-replacement";

export function BatteryIncluded() {
  return (
    <section aria-labelledby="battery-included-heading" className="bg-paper py-12 sm:py-20 lg:py-30">
      <div className="mx-auto max-w-[1440px] px-8">
        <SectionHeading
          id="battery-included-heading"
          eyebrow="What's Included as Standard"
          lines={["No Add-Ons.", "No Surprises."]}
          className="mb-8 sm:mb-16"
        />

        <div className="grid grid-cols-1 gap-x-12 gap-y-8 lg:grid-cols-2">
          {INCLUDED.map((item) => (
            <div key={item.title} className="flex gap-4 border-b border-line pb-8">
              <CheckCircle2
                className="mt-0.5 h-6 w-6 flex-shrink-0 text-primary"
                strokeWidth={2}
                aria-hidden
              />
              <div>
                <h3 className="text-base font-extrabold tracking-[-0.2px] text-ink">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
