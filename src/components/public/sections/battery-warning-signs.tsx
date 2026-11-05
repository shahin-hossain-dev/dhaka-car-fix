import { AlertTriangle } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { WARNING_SIGNS } from "@/lib/constants/battery-replacement";

export function BatteryWarningSigns() {
  return (
    <section aria-labelledby="battery-warning-heading" className="bg-paper py-12 sm:py-20 lg:py-30">
      <div className="mx-auto max-w-[1440px] px-8">
        <SectionHeading
          id="battery-warning-heading"
          eyebrow="Don't Wait for the Tow Truck"
          lines={["Warning Signs", "You Need Replacement Now."]}
          className="mb-8 sm:mb-16"
        />

        <ul className="grid grid-cols-1 gap-px border border-line bg-line lg:grid-cols-2">
          {WARNING_SIGNS.map((sign, i) => (
            <li
              key={sign}
              className={`flex gap-4 bg-paper p-7 ${
                i === WARNING_SIGNS.length - 1 && WARNING_SIGNS.length % 2 === 1
                  ? "lg:col-span-2"
                  : ""
              }`}
            >
              <AlertTriangle
                className="mt-0.5 h-5 w-5 flex-shrink-0 text-warn"
                strokeWidth={2}
                aria-hidden
              />
              <p className="text-sm leading-relaxed text-muted">{sign}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
