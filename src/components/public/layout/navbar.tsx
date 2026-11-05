"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { useScrolled } from "@/hooks/use-scrolled";
import { useUIStore } from "@/stores/use-ui-store";
import { SITE } from "@/lib/constants/site";
import { Logo } from "@/components/shared/logo";
import { NAV_LINKS, isActiveNavLink } from "./nav-links";
import { MobileMenu } from "./mobile-menu";
import { NavServicesDropdown } from "./nav-services-dropdown";

/**
 * Floating-pill header. On the homepage it overlays the full-bleed hero
 * (transparent until you scroll); on every other page it's a regular sticky
 * dark bar so inner-page content never slides under it.
 */
export function Navbar() {
  const scrolled = useScrolled(40);
  const toggleMobileMenu = useUIStore((s) => s.toggleMobileMenu);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const solid = !isHome || scrolled;

  return (
    <header
      className={cn(
        "inset-x-0 top-0 z-100 transition-all duration-300",
        isHome ? "fixed" : "sticky",
        solid
          ? "bg-ink-deep/92 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.5)] backdrop-blur-xl"
          : "bg-transparent",
      )}
    >
      <nav className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-4 sm:px-6 lg:h-20">
        <Logo tone="light" imageClassName="h-9 sm:h-11 lg:h-12" />

        {/* Desktop pill menu */}
        <div className="hidden items-center gap-0.5 lg:flex">
          {NAV_LINKS.map((link) => {
            if (link.label === "Services") {
              return <NavServicesDropdown key={link.href} />;
            }
            const active = isActiveNavLink(pathname, link.href);
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-[14px] font-medium whitespace-nowrap transition-colors hover:bg-white/10 hover:text-paper",
                  active ? "bg-white/12 text-paper" : "text-paper/80",
                )}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        {/* Right actions */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href={SITE.contact.phoneHref}
            className="text-paper hover:text-primary hidden items-center gap-2 text-sm font-medium whitespace-nowrap transition-colors xl:inline-flex"
          >
            <Phone className="text-primary h-4 w-4" strokeWidth={2.5} aria-hidden />
            {SITE.contact.phone}
          </a>

          <Link
            href="/#contact"
            className="group bg-primary text-ink hover:bg-primary-hover hidden items-center gap-2.5 rounded-full py-1.5 pr-1.5 pl-5 text-sm font-semibold shadow-[0_14px_28px_-12px_rgba(0,194,160,0.85)] transition-all hover:-translate-y-0.5 sm:inline-flex"
          >
            Book now
            <span className="bg-paper text-ink flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-45" aria-hidden>
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.25} />
            </span>
          </Link>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={toggleMobileMenu}
            aria-label="Open menu"
            className="text-paper hover:border-primary hover:text-primary flex h-10 w-10 items-center justify-center rounded-full border border-white/25 transition-colors lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden />
          </button>
        </div>
      </nav>

      <MobileMenu />
    </header>
  );
}
