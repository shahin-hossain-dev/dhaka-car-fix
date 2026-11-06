import { MILESTONES } from "@/lib/constants/about";
import { Container } from "@/components/landing/ui";

/** Split heading + milestone cards joined by a dotted rail. */
export function AboutTimeline() {
  return (
    <section aria-labelledby="milestones-heading" className="bg-bone/50 py-16 sm:py-24">
      <Container>
        <div className="grid items-end gap-6 pb-10 lg:grid-cols-2 lg:gap-16 lg:pb-14">
          <h2
            id="milestones-heading"
            className="text-ink text-[clamp(32px,4.6vw,54px)] leading-[1.05] font-medium tracking-[-0.03em]"
          >
            Milestones that <span className="text-primary">shaped us</span>
          </h2>
          <p className="text-muted max-w-[520px] text-sm leading-relaxed sm:text-base lg:justify-self-end">
            From a single bay to a 24/7 mobile fleet — how we grew without losing the
            one-mechanic-answers-the-phone culture.
          </p>
        </div>

        <ol className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
          <span
            className="border-primary/40 absolute top-[38px] right-8 left-8 hidden border-t-2 border-dashed lg:block"
            aria-hidden
          />
          {MILESTONES.map((m) => (
            <li
              key={m.year}
              className="bg-paper relative flex flex-col rounded-[26px] p-6 shadow-[0_18px_40px_-30px_rgba(6,29,38,0.45)] ring-1 ring-black/5"
            >
              <span className="bg-primary text-ink w-fit rounded-full px-3.5 py-1 text-sm font-semibold">
                {m.year}
              </span>
              <h3 className="text-ink mt-4 text-base font-semibold">{m.title}</h3>
              <p className="text-muted mt-2 text-sm leading-relaxed">{m.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
