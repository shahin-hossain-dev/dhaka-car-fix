import { SectionHeading } from "@/components/shared/section-heading";
import { VALUES } from "@/lib/constants/about";

export function AboutValues() {
  return (
    <section aria-labelledby="values-heading" className="bg-paper py-12 sm:py-20 lg:py-30">
      <div className="mx-auto max-w-[1440px] px-8">
        <SectionHeading
          id="values-heading"
          eyebrow="What We Stand For"
          lines={["The Rules We", "Never Break."]}
          className="mb-8 sm:mb-16"
        />

        <div className="grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {VALUES.map((value) => (
            <div key={value.title} className="flex flex-col bg-paper p-8">
              <span className="mb-6 flex h-13 w-13 items-center justify-center bg-primary">
                <value.icon className="h-7 w-7 text-paper" strokeWidth={2} aria-hidden />
              </span>
              <h3 className="mb-2.5 text-xl font-extrabold tracking-[-0.3px] text-ink">
                {value.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
