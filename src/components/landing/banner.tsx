import { MessageCircle, Phone, Zap } from "lucide-react";
import { SITE } from "@/lib/constants/site";
import { ArrowButton, Container, WaveNotch } from "./ui";

/**
 * Full-width orange call-to-action band. The bottom notch carries the colour
 * of the section below (the dark gallery).
 */
export function LandingBanner() {
  return (
    <section
      aria-labelledby="banner-heading"
      className="bg-primary bg-stripes-dark relative overflow-hidden pt-16 pb-16 sm:pt-20 sm:pb-20"
    >
      <Container className="grid items-center gap-8 lg:grid-cols-[1fr_auto] lg:gap-12">
        <div className="text-ink-deep">
          <p className="bg-ink-deep/10 mb-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold">
            <Zap className="h-3.5 w-3.5" fill="currentColor" strokeWidth={0} aria-hidden />
            24/7 emergency service
          </p>
          <h2
            id="banner-heading"
            className="text-[clamp(26px,3.6vw,40px)] leading-[1.15] font-semibold tracking-[-0.02em]"
          >
            Stuck with a <span className="text-paper">dead battery?</span>
          </h2>
          <p className="text-ink-deep/80 mt-3 max-w-md text-sm leading-relaxed sm:text-base">
            Our team is available 24/7 to help with your car repair needs —
            at your home, office or roadside, usually in under 45 minutes.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 lg:justify-end">
          <ArrowButton href={SITE.contact.phoneHref} variant="dark" icon={Phone}>
            Call now
          </ArrowButton>
          <ArrowButton
            href={SITE.contact.whatsappHref}
            variant="whatsapp"
            icon={MessageCircle}
            external
          >
            WhatsApp us
          </ArrowButton>
        </div>
      </Container>

      <WaveNotch className="text-ink-deep" />
    </section>
  );
}
