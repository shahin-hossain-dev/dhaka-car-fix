import { SectionHeading } from "@/components/shared/section-heading";
import { VEHICLE_CATEGORIES, VEHICLE_TYPES_INTRO } from "@/lib/constants/battery-replacement";

export function BatteryVehicleTypes() {
  return (
    <section aria-labelledby="battery-vehicle-types-heading" className="bg-bone py-12 sm:py-20 lg:py-30">
      <div className="mx-auto max-w-[1440px] px-8">
        <div className="mb-8 sm:mb-16 flex flex-wrap items-end justify-between gap-4 sm:gap-10">
          <SectionHeading
            id="battery-vehicle-types-heading"
            eyebrow="Every Make, Every Category"
            lines={["Vehicle Types We", "Service."]}
          />
          <p className="max-w-[420px] text-sm sm:text-base leading-relaxed text-muted">
            {VEHICLE_TYPES_INTRO}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {VEHICLE_CATEGORIES.map((category) => (
            <div key={category.label} className="bg-paper p-8">
              <h3 className="mb-4 text-[11px] font-bold tracking-[0.25em] text-primary uppercase">
                {category.label}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.brands.map((brand) => (
                  <span
                    key={brand}
                    className="border border-line px-3 py-1.5 text-xs font-semibold text-ink"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
