import type { Metadata } from "next";
import { DashboardNav } from "@/components/dashboard/dashboard-nav";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false },
};

// Authenticated area gated by proxy.ts (JWT cookie check) — must never be
// statically cached, or a CDN can serve a stale pre-auth response/redirect.
export const dynamic = "force-dynamic";

/**
 * Dashboard shell. The route group is protected by middleware.ts; this layout
 * adds the shared nav (sidebar on desktop, drawer on mobile) beside every page.
 */
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-paper lg:flex-row">
      <DashboardNav />
      <main className="min-w-0 flex-1">{children}</main>
    </div>
  );
}
