import Link from "next/link";
import Image from "next/image";
import { Wrench } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Brand mark. "light" tone (navbar, dashboard topbar) renders the logo image
 * from /public/images/logo — it's drawn for light backgrounds (dark car
 * silhouette, outlined wordmark). "dark" tone (footer, mobile menu, login)
 * renders a CSS wordmark in light text since that raster mark isn't legible
 * on dark surfaces.
 */
export function Logo({
  tone = "dark",
  href = "/",
  className,
  imageClassName,
}: {
  /** "dark" = for dark backgrounds, "light" = for light backgrounds. */
  tone?: "dark" | "light";
  href?: string;
  className?: string;
  /** Sizing override for the "light" tone image, e.g. a taller navbar mark. */
  imageClassName?: string;
}) {
  if (tone === "light") {
    return (
      <Link
        href={href}
        aria-label="Dhaka Car Fix — home"
        className={cn("flex flex-shrink-0 items-center", className)}
      >
        <Image
          src="/images/logo/logo.webp"
          alt="Dhaka Car Fix"
          width={800}
          height={280}
          priority
          className={cn("h-10 w-auto object-contain sm:h-11", imageClassName)}
        />
      </Link>
    );
  }

  return (
    <Link
      href={href}
      aria-label="Dhaka Car Fix — home"
      className={cn("flex flex-shrink-0 items-center gap-2.5", className)}
    >
      <span className="from-primary flex h-9.5 w-9.5 items-center justify-center rounded-xl bg-linear-to-br to-primary-hover">
        <Wrench
          className="text-paper h-4.5 w-4.5"
          strokeWidth={2.3}
          aria-hidden
        />
      </span>
      <span className="text-paper leading-none">
        <span className="font-display block text-[22px] tracking-[2px]">
          DHAKA
        </span>
        <span className="text-muted-light mt-0.5 block text-[9px] font-semibold tracking-[3px]">
          CAR FIX
        </span>
      </span>
    </Link>
  );
}
