import Image from "next/image";
import { EyebrowLabel } from "@/components/shared/eyebrow-label";
import { SITE } from "@/lib/constants/site";
import { ABOUT } from "@/lib/constants/copy";

export function AboutStory() {
  return (
    <section aria-labelledby="about-story-heading" className="bg-paper">
      <div className="grid grid-cols-1 items-stretch lg:grid-cols-2">
        {/* Content */}
        <div className="relative order-2 flex flex-col justify-center px-8 py-12 sm:py-20 lg:order-1 lg:px-16">
          <div
            className="bg-primary absolute top-0 left-0 h-30 w-1.5 lg:hidden"
            aria-hidden
          />

          <EyebrowLabel className="mb-4">Our Story</EyebrowLabel>
          <h2
            id="about-story-heading"
            className="font-display text-ink text-[clamp(26px,7vw,34px)] sm:text-[clamp(36px,4.5vw,64px)] leading-[0.95] font-normal tracking-[-0.5px]"
          >
            Where Your Car
            <br />
            Gets <span className="text-primary">Real Attention.</span>
          </h2>

          {ABOUT.body.map((para, i) => (
            <p
              key={i}
              className="text-muted mt-5 max-w-[520px] text-base leading-relaxed"
            >
              {para}
            </p>
          ))}

          <dl className="border-line mt-9 flex flex-wrap gap-x-10 gap-y-6 border-t pt-8">
            {ABOUT.stats.map((stat) => (
              <div key={stat.label}>
                <dd className="font-display text-primary text-4xl leading-none">
                  {stat.value}
                  {stat.unit && (
                    <span className="text-ink ml-1 text-lg">{stat.unit}</span>
                  )}
                </dd>
                <dt className="text-muted mt-1.5 text-[11px] font-semibold tracking-[0.15em] uppercase">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>

        {/* Image */}
        <div className="relative order-1 min-h-[360px] overflow-hidden lg:order-2 lg:min-h-[600px]">
          <Image
            src="/images/others/technician-workshop.webp"
            alt="Technician at work inside the Dhaka Car Fix workshop"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="from-ink/50 absolute inset-0 bg-gradient-to-tl to-transparent" />
          <div className="bg-primary absolute top-8 right-8 px-6 py-5 text-right">
            <p className="font-display text-paper text-4xl leading-none">
              EST. {SITE.stats.established}
            </p>
            <p className="text-paper mt-1.5 text-[11px] font-bold tracking-[0.15em] uppercase">
              Family-owned in Tejgaon
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
