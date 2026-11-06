import Image from "next/image";
import { SITE } from "@/lib/constants/site";
import { ABOUT_HERO } from "@/lib/constants/about";
import { Container } from "@/components/landing/ui";
import { QuickLink } from "@/components/contact/contact-hero";

/** Split hero (same layout as the contact page) followed by a row of stat cards. */
export function AboutHero() {
  return (
    <section aria-labelledby="about-hero-heading" className="bg-bone/50 overflow-hidden pb-16 sm:pb-24">
      <div className="grid items-center gap-10 py-14 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:py-20">
        <div className="mx-auto w-[90%] max-w-[600px] lg:mr-0 lg:ml-auto lg:w-full lg:pl-8">
          <h1
            id="about-hero-heading"
            className="text-ink text-[clamp(36px,5.4vw,64px)] leading-[1.05] font-medium tracking-[-0.03em]"
          >
            {ABOUT_HERO.headlineLines.join(" ")}{" "}
            <span className="text-primary">{ABOUT_HERO.headlineAccent}</span>
          </h1>
          <p className="text-muted mt-6 max-w-[500px] text-base leading-relaxed">
            {ABOUT_HERO.subhead}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-10 gap-y-4">
            <QuickLink href="/#contact">Book a service</QuickLink>
            <QuickLink href={SITE.contact.phoneHref}>{SITE.contact.phone}</QuickLink>
          </div>
        </div>

        <div className="relative mx-auto aspect-4/3 w-[90%] overflow-hidden rounded-[28px] shadow-[0_40px_70px_-40px_rgba(6,29,38,0.6)] lg:mx-0 lg:aspect-auto lg:h-[460px] lg:w-full lg:rounded-r-none">
          <Image
            src="/images/hero/workshop.webp"
            alt="Service bays inside our Dhaka workshop"
            fill
            priority
            sizes="(min-width: 1024px) 52vw, 90vw"
            className="object-cover"
          />
        </div>
      </div>

      <Container>
        <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
          {ABOUT_HERO.stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-paper flex flex-col items-center rounded-[26px] px-4 py-8 text-center shadow-[0_18px_40px_-30px_rgba(6,29,38,0.45)] ring-1 ring-black/5"
            >
              <dd className="text-primary text-[clamp(30px,3.4vw,42px)] leading-none font-medium tracking-tight">
                {stat.value}
              </dd>
              <dt className="text-muted mt-2.5 text-sm">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
