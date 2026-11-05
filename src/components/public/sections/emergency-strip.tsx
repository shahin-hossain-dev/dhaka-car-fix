import { EMERGENCY_ITEMS } from "@/lib/constants/copy";

export function EmergencyStrip() {
  // Duplicate the list so the -50% translate loops seamlessly.
  const items = [...EMERGENCY_ITEMS, ...EMERGENCY_ITEMS];

  return (
    <section
      aria-label="Emergency services"
      className="relative overflow-hidden border-y border-primary/15 bg-ink py-5"
    >
      <div className="absolute inset-y-0 left-0 z-10 w-2 bg-primary-hover" aria-hidden />
      <div className="absolute inset-y-0 right-0 z-10 w-2 bg-primary" aria-hidden />

      <div className="flex w-max animate-marquee items-center whitespace-nowrap">
        {items.map((item, i) => (
          <span key={i} className="flex items-center">
            <span className="font-display px-6 text-2xl tracking-[1px] text-paper">
              {item}
            </span>
            <span className="h-2 w-2 rotate-45 bg-primary" aria-hidden />
          </span>
        ))}
      </div>
    </section>
  );
}
