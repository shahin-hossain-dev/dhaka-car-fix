import { EyebrowLabel } from "@/components/shared/eyebrow-label";
import { MILESTONES } from "@/lib/constants/about";

export function AboutMilestones() {
  return (
    <section
      aria-labelledby="milestones-heading"
      className="on-dark relative overflow-hidden bg-ink py-12 sm:py-20 lg:py-30"
    >
      <div className="mx-auto max-w-[1440px] px-8">
        <EyebrowLabel color="secondary" className="mb-4">
          Six Years
        </EyebrowLabel>
        <h2
          id="milestones-heading"
          className="font-display max-w-[700px] text-[clamp(26px,7vw,34px)] sm:text-[clamp(36px,5vw,64px)] leading-[0.95] font-normal text-paper"
        >
          How We Got <span className="text-primary">Here.</span>
        </h2>

        <ol className="mt-10 sm:mt-16 grid grid-cols-1 gap-x-8 gap-y-10 border-t border-white/10 pt-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-y-0">
          {MILESTONES.map((m) => (
            <li
              key={m.year}
              className="border-l-2 border-primary/40 pl-5 transition-colors duration-300 hover:border-primary"
            >
              <span className="font-display block text-3xl leading-none text-primary">
                {m.year}
              </span>
              <span className="mt-3 block text-sm font-bold tracking-[0.05em] text-paper uppercase">
                {m.title}
              </span>
              <p className="mt-2.5 text-sm leading-relaxed text-paper/60">
                {m.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
