import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/lib/constants/site";

export function QuickLink({
  href,
  children,
  external,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="group text-ink inline-flex items-center gap-3 text-lg font-medium"
    >
      <span className="bg-paper text-ink group-hover:bg-primary flex h-9 w-9 items-center justify-center rounded-full shadow-[0_6px_16px_-6px_rgba(6,29,38,0.3)] transition-colors">
        <ArrowUpRight
          className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45"
          strokeWidth={2.25}
          aria-hidden
        />
      </span>
      <span className="group-hover:text-primary transition-colors">{children}</span>
    </a>
  );
}

/** Split hero: copy + quick contact links left, photo bleeding off the right edge. */
export function ContactHero() {
  return (
    <section aria-labelledby="contact-hero-heading" className="bg-bone/50 overflow-hidden">
      <div className="grid items-center gap-10 py-14 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:py-20">
        <div className="mx-auto w-[90%] max-w-[600px] lg:mr-0 lg:ml-auto lg:w-full lg:pl-8">
          <h1
            id="contact-hero-heading"
            className="text-ink text-[clamp(36px,5.4vw,64px)] leading-[1.05] font-medium tracking-[-0.03em]"
          >
            Talk to a <span className="text-primary">real mechanic</span> today
          </h1>
          <p className="text-muted mt-6 max-w-[480px] text-base leading-relaxed">
            Dead battery, a booking to change or a question about a repair? A real mechanic
            answers — by phone, WhatsApp or at our {SITE.address.district} workshop, 24/7.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-10 gap-y-4">
            <QuickLink href={SITE.contact.whatsappHref} external>
              WhatsApp us
            </QuickLink>
            <QuickLink href={SITE.contact.phoneHref}>{SITE.contact.phone}</QuickLink>
          </div>
        </div>

        <div className="relative mx-auto aspect-4/3 w-[90%] overflow-hidden rounded-[28px] shadow-[0_40px_70px_-40px_rgba(6,29,38,0.6)] lg:mx-0 lg:aspect-auto lg:h-[460px] lg:w-full lg:rounded-r-none">
          <Image
            src="/images/others/technician-workshop.webp"
            alt="Technician working under the bonnet of a car at our Dhaka workshop"
            fill
            priority
            sizes="(min-width: 1024px) 52vw, 90vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
