import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock, Cog } from "lucide-react";

type NumberedCardProps = {
  title: string;
  description: string;
  image: string;
  href: string;
};

/** Service card: image header, short copy, and Details / Book Now actions. */
export function NumberedCard({
  title,
  description,
  image,
  href,
}: NumberedCardProps) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line-soft bg-paper shadow-[0_2px_8px_rgba(10,46,58,0.05)] transition-all duration-300 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-[0_24px_44px_-22px_rgba(10,46,58,0.35)]">
      <div className="relative aspect-16/10 w-full overflow-hidden sm:aspect-4/3">
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="from-ink/90 via-ink/30 absolute inset-0 bg-linear-to-t to-transparent" aria-hidden />

        <span className="bg-paper/90 text-ink absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold backdrop-blur-md">
          <Clock className="text-primary h-3 w-3" strokeWidth={2.5} aria-hidden />
          24/7 Available
        </span>

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
          <h3 className="text-paper flex min-w-0 items-center gap-2.5 text-lg font-extrabold tracking-[-0.3px] sm:text-xl">
            <span className="bg-primary text-ink flex h-8 w-8 shrink-0 items-center justify-center rounded-lg">
              <Cog className="h-4.5 w-4.5" strokeWidth={2.25} aria-hidden />
            </span>
            {/* Stretched link: the whole card is tappable. */}
            <Link href={href} className="min-w-0 after:absolute after:inset-0 after:content-['']">
              {title}
            </Link>
          </h3>
          <span
            className="bg-paper/15 text-paper flex h-8 w-8 shrink-0 items-center justify-center rounded-full backdrop-blur-md transition-colors group-hover:bg-primary group-hover:text-ink"
            aria-hidden
          >
            <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="text-muted mb-4 line-clamp-3 flex-1 text-sm leading-relaxed">
          {description}
        </p>

        <div className="border-line-soft flex items-center justify-between gap-3 border-t pt-4">
          <Link
            href={href}
            aria-label={`View details: ${title}`}
            className="text-ink hover:text-primary group-hover:text-primary relative z-10 inline-flex items-center gap-1 text-xs font-bold transition-colors"
          >
            View details
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" strokeWidth={2.5} aria-hidden />
          </Link>

          <Link
            href="/#contact"
            className="bg-primary text-ink relative z-10 inline-flex items-center justify-center rounded-full px-4 py-2.5 text-xs font-bold whitespace-nowrap shadow-[0_8px_18px_-8px_rgba(0,194,160,0.6)] transition-all hover:bg-primary-hover hover:shadow-[0_10px_22px_-8px_rgba(0,194,160,0.8)]"
          >
            Book Now
          </Link>
        </div>
      </div>
    </article>
  );
}
