import { Clock, MapPin } from "lucide-react";
import { AREAS } from "@/lib/constants/areas";
import { OPERATING_HOURS } from "@/lib/constants/areas-page";

export function AreasGrid() {
  return (
    <section aria-label="Coverage areas and operating hours" className="bg-paper py-12 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
          {/* Area cards */}
          <div className="grid flex-[3] grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {AREAS.map((area) => (
              <div
                key={area}
                className="rounded-[20px] border border-line-soft bg-paper p-5 shadow-[0_2px_8px_rgba(15,23,42,0.04)] transition-all duration-300 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-2 hover:border-tint-border hover:shadow-[0_24px_44px_-22px_rgba(15,23,42,0.3)]"
              >
                <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-bone text-primary">
                  <MapPin className="h-4 w-4" strokeWidth={2.5} aria-hidden />
                </span>
                <p className="text-[15px] font-extrabold tracking-tight text-ink">{area}</p>
                <p className="mb-3 text-xs text-muted">Dhaka</p>
                <span className="inline-flex items-center rounded-full bg-primary px-2.5 py-1 text-[10px] font-bold tracking-wide text-ink uppercase">
                  Available
                </span>
              </div>
            ))}
          </div>

          {/* Operating hours */}
          <aside className="flex-1 rounded-[20px] border border-line-soft bg-paper p-7 shadow-[0_2px_8px_rgba(15,23,42,0.04)] lg:sticky lg:top-24">
            <div className="mb-5 flex items-center gap-2.5 text-ink">
              <Clock className="h-4.5 w-4.5 text-primary" strokeWidth={2.5} aria-hidden />
              <h2 className="text-lg font-extrabold tracking-tight">When We&apos;re Available</h2>
            </div>
            <dl className="flex flex-col divide-y divide-line">
              {OPERATING_HOURS.map((row) => (
                <div key={row.day} className="flex items-center justify-between py-3">
                  <dt className="text-sm text-muted">{row.day}</dt>
                  <dd className="shrink-0 rounded-full bg-primary px-3 py-1 text-xs font-bold whitespace-nowrap text-ink">
                    {row.hours}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
