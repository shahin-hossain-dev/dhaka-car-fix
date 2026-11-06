import { SITE } from "@/lib/constants/site";
import { Container } from "@/components/landing/ui";
import { QuickLink } from "@/components/contact/contact-hero";

/** Closing panel, styled like the contact page's message panel. */
export function AboutVisit() {
  return (
    <section aria-labelledby="about-cta-heading" className="bg-paper py-16 sm:py-24">
      <Container>
        <div className="bg-bone/70 grid items-center gap-8 rounded-[32px] px-6 py-10 sm:px-12 sm:py-14 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:px-16">
          <div>
            <h2
              id="about-cta-heading"
              className="text-ink text-[clamp(30px,3.6vw,44px)] leading-[1.1] font-medium tracking-[-0.03em]"
            >
              Visit us and <span className="text-primary">meet the team</span>
            </h2>
            <p className="text-muted mt-5 max-w-[460px] text-sm leading-relaxed sm:text-base">
              {SITE.address.street}, {SITE.address.city}. Open{" "}
              {SITE.hours.standard.toLowerCase()}, including emergency callouts — or we&apos;ll
              come to you.
            </p>
          </div>
          <div className="flex flex-col gap-5 lg:justify-self-end">
            <QuickLink href="/#contact">Book a service</QuickLink>
            <QuickLink href={SITE.contact.phoneHref}>{SITE.contact.phone}</QuickLink>
            <QuickLink href={SITE.contact.whatsappHref} external>
              WhatsApp us
            </QuickLink>
            <QuickLink href={SITE.address.googleBusinessUrl} external>
              Get directions
            </QuickLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
