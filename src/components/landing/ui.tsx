import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/* ============================================================
   Landing design primitives — the recurring motifs of the
   redesign: pill button with a trailing arrow circle, a wave
   "notch" that bites into a neighbouring surface, and the
   small-eyebrow + light-weight heading pair.
   ============================================================ */

type Variant = "primary" | "dark" | "light" | "ghost" | "whatsapp";

const PILL: Record<Variant, string> = {
  primary:
    "bg-primary text-ink hover:bg-primary-hover shadow-[0_14px_28px_-12px_rgba(0,194,160,0.85)]",
  dark: "bg-ink-deep text-paper hover:bg-ink",
  light: "bg-paper text-ink hover:bg-bone",
  ghost: "border border-white/30 text-paper hover:bg-white/10",
  whatsapp:
    "bg-[#25D366] text-paper hover:bg-[#1ebe5a] shadow-[0_14px_28px_-12px_rgba(37,211,102,0.85)]",
};

const DOT: Record<Variant, string> = {
  primary: "bg-paper text-ink",
  dark: "bg-paper text-ink",
  light: "bg-ink text-paper",
  ghost: "bg-white/15 text-paper",
  whatsapp: "bg-paper text-[#128C7E]",
};

type ArrowButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  icon?: LucideIcon;
  /** Open in a new tab (external / WhatsApp links). */
  external?: boolean;
  className?: string;
  "aria-label"?: string;
};

/**
 * Pill CTA with a trailing circular icon. Plain <a> for tel:/mailto:/
 * `/whatsapp` (route handler redirect), <Link> for in-app routes.
 */
export function ArrowButton({
  href,
  children,
  variant = "primary",
  icon: Icon = ArrowUpRight,
  external,
  className,
  "aria-label": ariaLabel,
}: ArrowButtonProps) {
  const classes = cn(
    "group inline-flex items-center gap-3 rounded-full py-1.5 pr-1.5 pl-6 text-sm font-semibold whitespace-nowrap transition-all duration-300 ease-out hover:-translate-y-0.5",
    PILL[variant],
    className,
  );
  const inner = (
    <>
      {children}
      <span
        className={cn(
          "flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-45",
          DOT[variant],
        )}
        aria-hidden
      >
        <Icon className="h-4 w-4" strokeWidth={2.25} />
      </span>
    </>
  );

  const isInternal =
    href.startsWith("/") && !href.startsWith("/whatsapp") && !external;

  if (isInternal) {
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {inner}
      </Link>
    );
  }
  return (
    <a
      href={href}
      className={classes}
      aria-label={ariaLabel}
      {...(external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : undefined)}
    >
      {inner}
    </a>
  );
}

/**
 * Wave "notch" — a rounded bump that rises from the bottom (or, flipped,
 * drops from the top) edge of the parent. Colour it with a `text-*` class
 * matching the surface it belongs to (it fills with currentColor).
 * The parent must be `relative`.
 */
export function WaveNotch({
  className,
  flip,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 320 56"
      preserveAspectRatio="none"
      aria-hidden
      className={cn(
        "pointer-events-none absolute left-1/2 h-9 w-56 -translate-x-1/2 fill-current sm:h-14 sm:w-80",
        flip ? "top-[-1px] rotate-180" : "bottom-[-1px]",
        className,
      )}
    >
      <path d="M0 56C62 56 86 3 160 3s98 53 160 53Z" />
    </svg>
  );
}

type SectionHeadProps = {
  /** Kept for call-site compatibility; no longer rendered. */
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  id?: string;
  className?: string;
  /** Right-aligned slot (e.g. a "View all" link) shown beside left-aligned heads. */
  action?: React.ReactNode;
};

/** Big light-weight heading, muted description. */
export function SectionHead({
  title,
  description,
  align = "center",
  tone = "light",
  id,
  className,
  action,
}: SectionHeadProps) {
  const center = align === "center";
  return (
    <div
      className={cn(
        "mb-10 sm:mb-14",
        !center && action && "flex flex-wrap items-end justify-between gap-6",
        className,
      )}
    >
      <div className={cn(center && "mx-auto text-center", "max-w-2xl")}>
        <h2
          id={id}
          className={cn(
            "text-[clamp(28px,4.4vw,46px)] leading-[1.12] font-medium tracking-[-0.02em]",
            tone === "dark" ? "text-paper" : "text-ink",
          )}
        >
          {title}
        </h2>
        {description && (
          <p
            className={cn(
              "mt-4 text-sm leading-relaxed sm:text-base",
              tone === "dark" ? "text-paper/65" : "text-muted",
            )}
          >
            {description}
          </p>
        )}
      </div>
      {!center && action}
    </div>
  );
}

/** Standard centred page container used by every landing section. */
export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn("mx-auto w-[90%] max-w-[1320px] sm:w-full sm:px-8", className)}
    >
      {children}
    </div>
  );
}
