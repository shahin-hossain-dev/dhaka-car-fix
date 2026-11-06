import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SITE } from "@/lib/constants/site";
import { Container } from "@/components/landing/ui";

const CARDS: {
  icon: LucideIcon;
  title: string;
  value: string;
  href: string;
  external?: boolean;
}[] = [
  {
    icon: MessageCircle,
    title: "WhatsApp us",
    value: "Photos, location & quick quotes",
    href: SITE.contact.whatsappHref,
    external: true,
  },
  {
    icon: Mail,
    title: "Email us",
    value: SITE.contact.email,
    href: SITE.contact.emailHref,
  },
  {
    icon: Phone,
    title: "Call us",
    value: SITE.contact.phone,
    href: SITE.contact.phoneHref,
  },
  {
    icon: MapPin,
    title: "Workshop",
    value: `${SITE.address.street}, ${SITE.address.city}`,
    href: SITE.address.googleBusinessUrl,
    external: true,
  },
];

export function ContactCards() {
  return (
    <section aria-label="Ways to reach us" className="bg-bone/50 pb-16 sm:pb-24">
      <Container>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {CARDS.map(({ icon: Icon, title, value, href, external }) => (
            <li key={title}>
              <a
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="group bg-paper flex h-full flex-col items-center rounded-[26px] px-6 py-8 text-center shadow-[0_18px_40px_-30px_rgba(6,29,38,0.45)] ring-1 ring-black/5 transition-transform duration-300 hover:-translate-y-1"
              >
                <span className="relative mb-5">
                  <Icon className="text-ink h-9 w-9" strokeWidth={1.5} aria-hidden />
                  <span className="border-primary text-primary bg-paper group-hover:bg-primary group-hover:text-ink absolute -top-2.5 -right-3.5 flex h-6 w-6 items-center justify-center rounded-full border-[1.5px] transition-colors">
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />
                  </span>
                </span>
                <span className="text-ink text-base font-semibold">{title}</span>
                <span className="text-muted mt-1.5 text-sm break-all">{value}</span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
