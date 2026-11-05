import { EyebrowLabel } from "@/components/shared/eyebrow-label";
import { SITE } from "@/lib/constants/site";

const STATS = [
  { value: "24/7", label: "Emergency Response" },
  { value: "<45min", label: "Average Arrival Time" },
  { value: SITE.stats.rating, label: `Google Rating · ${SITE.stats.reviewCount} reviews` },
  { value: SITE.stats.yearsInDhaka, label: "Years in Dhaka" },
];

export function ContactPageHero() {
  return (
    <section
      aria-labelledby="contact-hero-heading"
      className="on-dark relative overflow-hidden bg-ink pt-14 pb-20 lg:pt-16 lg:pb-24"
    >
      <div className="absolute top-0 left-0 h-1.5 w-30 bg-primary" aria-hidden />

      <div className="relative mx-auto max-w-[1440px] px-8">
        <EyebrowLabel color="secondary" className="mb-5">
          We&apos;re Here to Help
        </EyebrowLabel>

        <h1
          id="contact-hero-heading"
          className="font-display max-w-[900px] text-[clamp(30px,8.5vw,40px)] sm:text-[clamp(44px,7vw,96px)] leading-[0.95] font-normal tracking-[-1px] text-paper"
        >
          Get In
          <br />
          <span className="text-primary">Touch.</span>
        </h1>

        <p className="mt-6 max-w-[620px] text-base leading-relaxed text-paper/70 sm:text-lg">
          Call, WhatsApp, email, or drop by the workshop in Tejgaon. A real
          mechanic answers — not a call center — every hour of every day.
        </p>

        <dl className="mt-12 grid grid-cols-2 border-y border-white/10 sm:grid-cols-4">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className={`px-6 py-8 first:pl-0 ${
                i < STATS.length - 1 ? "border-r border-white/10" : ""
              }`}
            >
              <dd className="font-display text-4xl leading-none text-primary sm:text-5xl">
                {stat.value}
              </dd>
              <dt className="mt-2.5 text-[11px] font-semibold tracking-[0.15em] text-paper/60 uppercase">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
