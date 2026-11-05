import { Phone, MessageCircle, Mail, MapPin } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SITE } from "@/lib/constants/site";

const METHODS: {
  icon: LucideIcon;
  label: string;
  value: string;
  href: string;
  external?: boolean;
}[] = [
  {
    icon: Phone,
    label: "Call Us",
    value: SITE.contact.phone,
    href: SITE.contact.phoneHref,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: SITE.contact.whatsapp,
    href: SITE.contact.whatsappHref,
    external: true,
  },
  {
    icon: Mail,
    label: "Email",
    value: SITE.contact.email,
    href: SITE.contact.emailHref,
  },
  {
    icon: MapPin,
    label: "Visit the Workshop",
    value: `${SITE.address.district}, ${SITE.address.city}`,
    href: `https://www.google.com/maps?q=${SITE.address.geo.latitude},${SITE.address.geo.longitude}`,
    external: true,
  },
];

export function ContactMethods() {
  return (
    <section aria-label="Ways to reach us" className="bg-paper py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-8">
        <div className="grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {METHODS.map((method) => (
            <a
              key={method.label}
              href={method.href}
              target={method.external ? "_blank" : undefined}
              rel={method.external ? "noopener noreferrer" : undefined}
              className="group flex flex-col bg-paper p-8 transition-colors duration-300 hover:bg-ink"
            >
              <span className="mb-6 flex h-13 w-13 items-center justify-center rounded-xl bg-primary">
                <method.icon className="h-6 w-6 text-paper" strokeWidth={2} aria-hidden />
              </span>
              <span className="mb-1.5 text-[11px] font-bold tracking-[0.15em] text-muted uppercase transition-colors group-hover:text-primary">
                {method.label}
              </span>
              <span className="text-lg font-extrabold break-words text-ink transition-colors group-hover:text-paper">
                {method.value}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
