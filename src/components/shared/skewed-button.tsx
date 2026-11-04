import * as React from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "light" | "whatsapp";

const variantClass: Record<Variant, string> = {
  // Solid green, deepens on hover.
  primary:
    "bg-primary text-ink shadow-[0_10px_24px_-8px_rgba(0,194,160,0.35)] hover:bg-primary-hover hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-10px_rgba(0,194,160,0.42)]",
  // Neutral outline, highlights green on hover.
  outline:
    "border border-line bg-paper text-ink hover:border-primary hover:-translate-y-0.5",
  // Frosted glass (for dark/colored sections).
  light:
    "bg-paper/15 text-paper backdrop-blur border border-paper/30 hover:bg-paper/25 hover:-translate-y-0.5",
  // WhatsApp brand green — every WhatsApp CTA uses this.
  whatsapp:
    "bg-[#25D366] text-paper shadow-[0_10px_24px_-8px_rgba(37,211,102,0.4)] hover:bg-[#1ebe5a] hover:-translate-y-0.5",
};

const base =
  "group inline-flex items-center justify-center gap-3 rounded-full px-8 py-4 text-sm font-bold tracking-[0.05em] transition-all duration-300 ease-out focus-visible:outline-offset-4";

type CommonProps = {
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
};

type ButtonProps = CommonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type AnchorProps = CommonProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

/**
 * Pill CTA button — the site's one shared button control.
 * Renders an <a> when `href` is provided, else a <button>.
 */
export function SkewedButton(props: ButtonProps | AnchorProps) {
  const { variant = "primary", className, children } = props;
  const classes = cn(base, variantClass[variant], className);
  const inner = (
    <span className="inline-flex items-center gap-3">{children}</span>
  );

  if ("href" in props && props.href !== undefined) {
    const { variant: _v, className: _c, children: _ch, ...rest } = props;
    void _v;
    void _c;
    void _ch;
    return (
      <a className={classes} {...rest}>
        {inner}
      </a>
    );
  }

  const { variant: _v, className: _c, children: _ch, ...rest } = props;
  void _v;
  void _c;
  void _ch;
  return (
    <button className={classes} {...rest}>
      {inner}
    </button>
  );
}
