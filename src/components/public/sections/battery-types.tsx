import { SectionHeading } from "@/components/shared/section-heading";
import { BATTERY_TYPES } from "@/lib/constants/battery-replacement";

export function BatteryTypes() {
  return (
    <section aria-labelledby="battery-types-heading" className="bg-bone py-12 sm:py-20 lg:py-30">
      <div className="mx-auto max-w-[1440px] px-8">
        <SectionHeading
          id="battery-types-heading"
          eyebrow="Battery Options We Carry"
          lines={["Matched to Your", "Vehicle, Not Guessed."]}
          className="mb-8 sm:mb-16"
        />

        <div className="grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {BATTERY_TYPES.map((type) => (
            <div key={type.title} className="flex flex-col bg-paper p-8">
              <span className="mb-6 flex h-13 w-13 items-center justify-center bg-primary">
                <type.icon className="h-7 w-7 text-paper" strokeWidth={2} aria-hidden />
              </span>
              <h3 className="mb-2.5 text-xl font-extrabold tracking-[-0.3px] text-ink">
                {type.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted">{type.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
