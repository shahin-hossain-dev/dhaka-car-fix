import { EyebrowLabel } from "@/components/shared/eyebrow-label";
import { CAPABILITY } from "@/lib/constants/about";

export function AboutCapability() {
  return (
    <section
      aria-labelledby="capability-heading"
      className="on-dark relative overflow-hidden bg-ink py-12 sm:py-20 lg:py-30"
    >

      <div className="relative mx-auto max-w-[1440px] px-8">
        <div className="mb-8 sm:mb-16 flex flex-wrap items-end justify-between gap-4 sm:gap-10">
          <div className="max-w-[560px]">
            <EyebrowLabel color="secondary" className="mb-4">
              {CAPABILITY.eyebrow}
            </EyebrowLabel>
            <h2
              id="capability-heading"
              className="font-display text-[clamp(26px,7vw,34px)] sm:text-[clamp(36px,5vw,64px)] leading-[0.95] font-normal text-paper"
            >
              {CAPABILITY.headlineLines.map((line, i) => (
                <span key={i}>
                  {line}
                  <br />
                </span>
              ))}
              <span className="text-primary">{CAPABILITY.headlineAccent}</span>
            </h2>
          </div>
          <p className="max-w-[380px] text-sm sm:text-base leading-relaxed text-paper/65">
            {CAPABILITY.body}
          </p>
        </div>

        <dl className="grid grid-cols-2 border-y border-white/10 lg:grid-cols-4">
          {CAPABILITY.roles.map((role, i) => (
            <div
              key={role.label}
              className={`px-6 py-10 first:pl-0 ${
                i < CAPABILITY.roles.length - 1 ? "border-r border-white/10" : ""
              }`}
            >
              <dd className="font-display text-6xl leading-none text-primary lg:text-[72px]">
                {role.count}
              </dd>
              <dt className="mt-3 text-[13px] font-semibold tracking-[0.1em] text-paper/70 uppercase">
                {role.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
