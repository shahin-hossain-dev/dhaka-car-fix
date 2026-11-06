import Image from "next/image";
import { CAPABILITY } from "@/lib/constants/about";
import { BRAND_TIERS, BRAND_TOTAL } from "@/lib/constants/brand-logos";
import { Container } from "@/components/landing/ui";
import { QuickLink } from "@/components/contact/contact-hero";

const PREVIEW = BRAND_TIERS.flatMap((tier) => tier.brands).slice(0, 10);

/** Team numbers + the makes we're certified on, in one light section. */
export function AboutTeam() {
  return (
    <section aria-labelledby="capability-heading" className="bg-bone/50 py-16 sm:py-24">
      <Container>
        <div className="grid items-end gap-6 pb-10 lg:grid-cols-2 lg:gap-16 lg:pb-14">
          <div>
            <h2
              id="capability-heading"
              className="text-ink text-[clamp(32px,4.6vw,54px)] leading-[1.05] font-medium tracking-[-0.03em]"
            >
              {CAPABILITY.headlineLines.join(" ")}{" "}
              <span className="text-primary">{CAPABILITY.headlineAccent}</span>
            </h2>
          </div>
          <p className="text-muted max-w-[520px] text-sm leading-relaxed sm:text-base lg:justify-self-end">
            {CAPABILITY.body}
          </p>
        </div>

        <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
          {CAPABILITY.roles.map((role) => (
            <div
              key={role.label}
              className="bg-paper rounded-[26px] p-6 shadow-[0_18px_40px_-30px_rgba(6,29,38,0.45)] ring-1 ring-black/5 sm:p-8"
            >
              <dd className="text-primary text-[clamp(40px,5vw,64px)] leading-none font-medium tracking-tight">
                {role.count}
              </dd>
              <dt className="text-ink mt-3 text-sm font-medium">{role.label}</dt>
            </div>
          ))}
        </dl>

        {/* Makes we service */}
        <div className="bg-paper mt-5 rounded-[28px] p-6 ring-1 ring-black/5 sm:p-10">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
            <h3 className="text-ink text-[clamp(22px,2.6vw,30px)] leading-tight font-medium tracking-[-0.02em]">
              <span className="text-primary">{BRAND_TOTAL}+</span> manufacturers, one workshop
            </h3>
            <QuickLink href="/brands">See all brands</QuickLink>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {PREVIEW.map((brand) => (
              <li
                key={brand.name}
                className="group bg-bone/60 hover:bg-paper flex flex-col items-center gap-3 rounded-2xl px-4 py-5 ring-1 ring-transparent transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(6,29,38,0.45)] hover:ring-black/5"
              >
                <div className="relative h-20 w-full sm:h-24">
                  <Image
                    src={`/images/brands/${brand.file}`}
                    alt={`${brand.name} logo`}
                    fill
                    sizes="(min-width: 1024px) 200px, 45vw"
                    className="object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <p className="text-ink text-[13px] font-semibold">{brand.name}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
