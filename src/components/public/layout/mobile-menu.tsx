"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { X, Phone, MessageCircle, ChevronDown } from "lucide-react";
import { useUIStore } from "@/stores/use-ui-store";
import { useServices } from "@/hooks/queries/use-services";
import { SITE } from "@/lib/constants/site";
import { Logo } from "@/components/shared/logo";
import { NAV_LINKS, isActiveNavLink } from "./nav-links";
import { cn } from "@/lib/utils";

export function MobileMenu() {
  const open = useUIStore((s) => s.mobileMenuOpen);
  const setOpen = useUIStore((s) => s.setMobileMenuOpen);
  const pathname = usePathname();
  const { data: services } = useServices();
  const [servicesOpen, setServicesOpen] = useState(false);
  const serviceItems = (services ?? []).filter((s) => s.active !== false);
  const [mounted, setMounted] = useState(false);

  // eslint-disable-next-line react-hooks/set-state-in-effect -- portal target only exists after mount
  useEffect(() => setMounted(true), []);

  // Lock page scroll while the menu is open; close on Escape.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, setOpen]);

  if (!mounted) return null;

  // Portalled to <body>: the header's backdrop-filter would otherwise become the
  // containing block for position:fixed and squash the menu to the header's height.
  return createPortal(
    <div
      className={cn(
        "on-dark fixed inset-0 z-[120] h-dvh transition-opacity duration-300 lg:hidden",
        open ? "opacity-100" : "pointer-events-none opacity-0",
      )}
      aria-hidden={!open}
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close menu"
        tabIndex={open ? 0 : -1}
        onClick={() => setOpen(false)}
        className="absolute inset-0 bg-ink/80 backdrop-blur-sm"
      />

      {/* Panel */}
      <div
        className={cn(
          "absolute inset-y-0 right-0 flex w-[min(360px,88vw)] flex-col bg-ink shadow-2xl transition-transform duration-300 ease-out",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex items-center justify-between gap-3 px-5 pt-5 sm:px-8 sm:pt-6">
          <div className="inline-block rounded-xl px-3 py-0">
            <Logo tone="light" />
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-paper transition-colors hover:border-primary hover:text-primary"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>

        <nav className="mt-3 flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto px-5 sm:px-8">
          {NAV_LINKS.map((link) => {
            if (link.label === "Services") {
              const active = pathname.startsWith("/services");
              return (
                <div key="services" className="border-b border-white/10">
                  <button
                    type="button"
                    onClick={() => setServicesOpen((v) => !v)}
                    aria-expanded={servicesOpen}
                    className={cn(
                      "font-display flex w-full items-center justify-between py-2 text-lg tracking-wide transition-colors hover:text-primary",
                      active ? "text-primary" : "text-paper",
                    )}
                  >
                    Services
                    <ChevronDown
                      className={cn("h-4 w-4 transition-transform duration-200", servicesOpen && "rotate-180")}
                      aria-hidden
                    />
                  </button>
                  {servicesOpen && (
                    <ul className="scrollbar-thin max-h-56 overflow-y-auto pb-3 pl-3">
                      {serviceItems.length === 0 && (
                        <li className="py-2 text-sm text-paper/50">No services yet</li>
                      )}
                      {serviceItems.map((s) => (
                        <li key={s.slug}>
                          <a
                            href={`/services/${s.slug}`}
                            onClick={() => setOpen(false)}
                            className="block py-1.5 text-sm text-paper/70 transition-colors hover:text-primary"
                          >
                            {s.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            }

            const active = isActiveNavLink(pathname, link.href);
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "font-display border-b py-2 text-lg tracking-wide transition-colors hover:text-primary",
                  active ? "border-primary/50 text-primary" : "border-white/10 text-paper",
                )}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex flex-col gap-2 px-5 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-8">
          <a
            href={SITE.contact.phoneHref}
            className="inline-flex items-center justify-center gap-3 rounded-2xl bg-primary px-6 py-3 text-sm font-bold tracking-[0.12em] text-ink uppercase"
          >
            <Phone className="h-4 w-4" strokeWidth={2.5} aria-hidden />
            Call Now
          </a>
          <a
            href={SITE.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 rounded-2xl bg-[#25D366] px-6 py-3 text-sm font-bold tracking-[0.12em] text-paper uppercase"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={2} aria-hidden />
            WhatsApp
          </a>
        </div>
      </div>
    </div>,
    document.body,
  );
}
