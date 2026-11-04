import Link from "next/link";
import { ArrowLeft } from "lucide-react";

/**
 * Placeholder for routes scaffolded but not yet built (Services, Blog, About,
 * Contact, Dashboard). Keeps the structure in place so links don't 404.
 */
export function ComingSoon({
  title,
  note = "This page is coming soon.",
  tone = "light",
  back = { href: "/", label: "Back to home" },
}: {
  title: string;
  note?: string;
  tone?: "light" | "dark";
  back?: { href: string; label: string } | null;
}) {
  const dark = tone === "dark";
  return (
    <section
      className={`flex min-h-[70vh] flex-col items-center justify-center px-8 py-32 text-center ${
        dark ? "on-dark bg-ink" : "bg-paper"
      }`}
    >
      <p className="text-primary mb-4 text-[11px] font-bold tracking-[0.25em] uppercase">
        Dhaka Car Fix
      </p>
      <h1
        className={`font-display text-[clamp(30px,8.5vw,40px)] sm:text-[clamp(48px,8vw,96px)] leading-[0.95] ${
          dark ? "text-paper" : "text-ink"
        }`}
      >
        {title}
      </h1>
      <p className={`mt-4 max-w-md ${dark ? "text-paper/70" : "text-muted"}`}>
        {note}
      </p>
      {back && (
        <Link
          href={back.href}
          className="text-primary mt-8 inline-flex items-center gap-2 text-sm font-bold tracking-[0.12em] uppercase"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2.5} aria-hidden />
          {back.label}
        </Link>
      )}
    </section>
  );
}
