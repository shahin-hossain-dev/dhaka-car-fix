"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  Wrench,
  Newspaper,
  Image as ImageIcon,
  Settings,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { useMe, useLogout } from "@/hooks/queries/use-auth";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/users", label: "Users", icon: Users },
  { href: "/dashboard/bookings", label: "Bookings", icon: CalendarCheck },
  { href: "/dashboard/services", label: "Services", icon: Wrench },
  { href: "/dashboard/blog", label: "Blog", icon: Newspaper },
  { href: "/dashboard/media", label: "Media", icon: ImageIcon },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data: me } = useMe();
  const logout = useLogout();

  const handleLogout = () => {
    logout.mutate(undefined, {
      onSuccess: () => {
        queryClient.setQueryData(["auth", "me"], null);
        router.push("/login");
        router.refresh();
      },
    });
  };

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-line px-5 py-5">
        <Logo tone="light" href="/dashboard" />
      </div>

      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4">
        {LINKS.map((link) => {
          const active =
            link.href === "/dashboard" ? pathname === link.href : pathname.startsWith(link.href);
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-xs font-bold tracking-[0.06em] uppercase transition-colors",
                active ? "bg-ink text-paper" : "text-muted hover:bg-bone hover:text-ink",
              )}
            >
              <Icon className="h-4 w-4 flex-shrink-0" strokeWidth={2.5} aria-hidden />
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-line px-5 py-4">
        {me && <p className="mb-3 truncate text-xs text-muted">{me.email}</p>}
        <button
          type="button"
          onClick={handleLogout}
          disabled={logout.isPending}
          className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.08em] text-muted uppercase transition-colors hover:text-primary disabled:opacity-60"
        >
          <LogOut className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />
          {logout.isPending ? "Signing out…" : "Sign Out"}
        </button>
      </div>
    </div>
  );
}

export function DashboardNav() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile topbar */}
      <header className="flex items-center justify-between border-b border-line bg-paper px-4 py-3 lg:hidden">
        <Logo tone="light" href="/dashboard" />
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-ink"
        >
          <Menu className="h-5 w-5" aria-hidden />
        </button>
      </header>

      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 z-[110] transition-opacity duration-200 lg:hidden",
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        aria-hidden={!mobileOpen}
      >
        <button
          type="button"
          aria-label="Close menu"
          tabIndex={mobileOpen ? 0 : -1}
          onClick={() => setMobileOpen(false)}
          className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
        />
        <div
          className={cn(
            "absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col bg-paper shadow-2xl transition-transform duration-200 ease-out",
            mobileOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
            className="absolute top-5 right-4 flex h-8 w-8 items-center justify-center rounded-full border border-line text-ink"
          >
            <X className="h-4 w-4" aria-hidden />
          </button>
          <SidebarContent onNavigate={() => setMobileOpen(false)} />
        </div>
      </div>

      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 flex-shrink-0 border-r border-line bg-paper lg:flex">
        <SidebarContent />
      </aside>
    </>
  );
}
