import { EyebrowLabel } from "@/components/shared/eyebrow-label";
import { PROCESS_INTRO, PROCESS_STEPS } from "@/lib/constants/battery-replacement";

export function BatteryProcess() {
  return (
    <section
      aria-labelledby="battery-process-heading"
      className="on-dark relative overflow-hidden bg-ink py-12 sm:py-20 lg:py-30"
    >

      <div className="relative mx-auto max-w-[1440px] px-8">
        <div className="mb-8 sm:mb-16 max-w-[640px]">
          <EyebrowLabel color="secondary" className="mb-4">
            How It Works
          </EyebrowLabel>
          <h2
            id="battery-process-heading"
            className="font-display text-[clamp(26px,7vw,34px)] sm:text-[clamp(32px,4.5vw,56px)] leading-[0.95] font-normal text-paper"
          >
            The Replacement <span className="text-primary">Process.</span>
          </h2>
          <p className="mt-5 text-sm sm:text-base leading-relaxed text-paper/70">{PROCESS_INTRO}</p>
        </div>

        <div className="grid grid-cols-1 gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <div key={step.no} className="flex flex-col bg-ink p-8">
              <span className="font-display mb-6 text-sm tracking-[0.25em] text-paper/30">
                / {step.no}
              </span>
              <span className="mb-6 flex h-13 w-13 items-center justify-center bg-primary">
                <step.icon className="h-7 w-7 text-paper" strokeWidth={2} aria-hidden />
              </span>
              <h3 className="mb-2.5 text-xl font-extrabold tracking-[-0.3px] text-paper">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-paper/65">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
