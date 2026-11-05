import { Clock, MessageCircle, Phone, PhoneCall, ShieldCheck, Truck, Wrench, Zap } from "lucide-react";
import { SITE } from "@/lib/constants/site";
import { ArrowButton, Container, SectionHead } from "./ui";

const STEPS = [
  {
    icon: PhoneCall,
    badgeIcon: Clock,
    badge: "24/7 available",
    title: "Call or Book Online",
    description:
      "Reach us 24/7 via phone, WhatsApp or our website. Tell us your issue and location — we'll confirm your booking instantly.",
    tags: ["Phone", "WhatsApp", "Online Form"],
  },
  {
    icon: Truck,
    badgeIcon: Zap,
    badge: "Fast arrival",
    title: "We Come to You",
    description:
      "Our fully equipped mobile unit is dispatched immediately and arrives at your home, office or roadside location anywhere in Dhaka.",
    tags: ["Live Updates", "No Towing", "Anywhere in Dhaka"],
  },
  {
    icon: Wrench,
    badgeIcon: ShieldCheck,
    badge: "Warranty backed",
    title: "Fixed On-Site",
    description:
      "Certified technicians test and repair or replace right there. Upfront pricing — no hidden fees, no surprises.",
    tags: ["Genuine Parts", "Warranty", "Transparent Pricing"],
  },
];

/** "How it works" — zig-zag timeline: step cards alternate around a centered spine. */
export function LandingHowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="bg-paper bg-dots-ink relative overflow-hidden py-16 sm:py-24"
    >
      <Container>
        <SectionHead
          id="how-it-works-heading"
          eyebrow="How it works"
          title={
            <>
              From call-out to fixed <span className="text-primary">in three easy steps</span>
            </>
          }
          description="Fast, transparent and without the workshop hassle. Here's exactly what happens when you call us."
        />

        <ol className="relative mx-auto max-w-5xl space-y-10 md:space-y-4">
          {/* Spine: left on mobile, centered on md+. */}
          <div
            className="bg-ink/15 absolute top-0 bottom-0 left-7 w-px md:left-1/2 md:-translate-x-1/2"
            aria-hidden
          />
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            const BadgeIcon = step.badgeIcon;
            const num = String(i + 1).padStart(2, "0");
            const right = i % 2 === 1;
            return (
              <li
                key={step.title}
                className="relative grid grid-cols-[56px_1fr] gap-5 md:grid-cols-[1fr_72px_1fr] md:gap-8"
              >
                <div className="relative z-10 flex justify-center md:col-start-2 md:row-start-1 md:items-center">
                  <span className="bg-ink-deep text-primary ring-paper relative flex h-14 w-14 items-center justify-center rounded-full shadow-lg ring-8 md:h-16 md:w-16">
                    <Icon className="h-6 w-6" strokeWidth={2} aria-hidden />
                    <span className="bg-primary text-ink absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold">
                      {num}
                    </span>
                  </span>
                </div>

                <article
                  className={`bg-paper relative rounded-3xl p-5 shadow-[0_24px_48px_-34px_rgba(6,29,38,0.5)] ring-1 ring-black/6 sm:p-6 md:row-start-1 ${
                    right ? "md:col-start-3" : "md:col-start-1 md:text-right"
                  }`}
                >
                  <div
                    className={`flex flex-wrap items-center justify-between gap-2 ${right ? "" : "md:flex-row-reverse"}`}
                  >
                    <p className="text-muted flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] uppercase">
                      <span className="bg-primary h-1.5 w-1.5 rounded-full" aria-hidden />
                      Step {num}
                    </p>
                    <span className="bg-primary/15 text-ink inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-wide uppercase">
                      <BadgeIcon className="h-3 w-3" strokeWidth={2.5} aria-hidden />
                      {step.badge}
                    </span>
                  </div>
                  <h3 className="text-ink mt-3 text-lg font-semibold sm:text-xl">{step.title}</h3>
                  <p className="text-ink/65 mt-2 text-sm leading-relaxed">{step.description}</p>
                  <ul className={`mt-4 flex flex-wrap gap-2 ${right ? "" : "md:justify-end"}`}>
                    {step.tags.map((tag) => (
                      <li
                        key={tag}
                        className="bg-bone text-ink/70 rounded-md px-2 py-1 text-[11px] font-medium"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            );
          })}
        </ol>

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <ArrowButton href={SITE.contact.phoneHref} icon={Phone}>
            Call now
          </ArrowButton>
          <ArrowButton href={SITE.contact.whatsappHref} variant="whatsapp" icon={MessageCircle}>
            WhatsApp
          </ArrowButton>
        </div>
      </Container>
    </section>
  );
}
