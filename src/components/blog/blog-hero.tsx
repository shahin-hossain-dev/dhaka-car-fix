import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import type { BlogPost } from "@prisma/client";
import { SITE } from "@/lib/constants/site";
import { QuickLink } from "@/components/contact/contact-hero";

const TOPICS = ["Battery care", "AC & heat", "Maintenance", "Roadside tips"];

/**
 * Split hero matching the contact/about pages. The right side features the
 * latest post (falls back to a workshop photo when there are no posts yet).
 */
export function BlogHero({ latest, total }: { latest?: BlogPost; total: number }) {
  return (
    <section aria-labelledby="blog-hero-heading" className="bg-bone/50 overflow-hidden">
      <div className="grid items-center gap-10 py-14 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:py-20">
        <div className="mx-auto w-[90%] max-w-[600px] lg:mr-0 lg:ml-auto lg:w-full lg:pl-8">
          <h1
            id="blog-hero-heading"
            className="text-ink text-[clamp(36px,5.4vw,64px)] leading-[1.05] font-medium tracking-[-0.03em]"
          >
            Car care advice: <span className="text-primary">practical tips</span> for Dhaka drivers
          </h1>
          <p className="text-muted mt-6 max-w-[500px] text-base leading-relaxed">
            Expert advice, maintenance guides and honest answers to keep your car running in
            Dhaka&apos;s heat, humidity and monsoon rain — written by the mechanics who fix them every day.
          </p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {TOPICS.map((t) => (
              <li
                key={t}
                className="bg-paper text-ink rounded-full px-3.5 py-1.5 text-xs font-medium ring-1 ring-black/5"
              >
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap items-center gap-x-10 gap-y-4">
            {total > 0 && <QuickLink href="#posts">Browse {total} articles</QuickLink>}
            <QuickLink href={SITE.contact.whatsappHref} external>
              Ask a mechanic
            </QuickLink>
          </div>
        </div>

        <div className="relative mx-auto aspect-4/3 w-[90%] overflow-hidden rounded-[28px] shadow-[0_40px_70px_-40px_rgba(6,29,38,0.6)] lg:mx-0 lg:aspect-auto lg:h-[480px] lg:w-full lg:rounded-r-none">
          <Image
            src={latest?.coverImage || "/images/others/technician-workshop.webp"}
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 52vw, 90vw"
            className="object-cover"
          />

          {latest && (
            <>
              <div
                className="from-ink-deep/80 absolute inset-0 bg-linear-to-t via-transparent to-transparent"
                aria-hidden
              />
              <Link
                href={`/blog/${latest.slug}`}
                className="group bg-paper/95 absolute right-4 bottom-4 left-4 flex items-center gap-4 rounded-2xl p-4 shadow-[0_20px_40px_-20px_rgba(6,29,38,0.6)] backdrop-blur-md sm:right-auto sm:bottom-6 sm:left-6 sm:max-w-[420px] sm:p-5"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-primary flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase">
                    Latest{latest.category ? ` · ${latest.category}` : ""}
                  </p>
                  <p className="text-ink group-hover:text-primary mt-1 line-clamp-2 text-sm leading-snug font-semibold transition-colors sm:text-base">
                    {latest.title}
                  </p>
                  <p className="text-muted mt-1.5 flex items-center gap-1.5 text-xs">
                    <CalendarDays className="h-3.5 w-3.5" aria-hidden />
                    {(latest.publishedAt ?? latest.createdAt).toLocaleDateString("en-AE", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                </div>
                <span className="bg-ink-deep text-paper group-hover:bg-primary group-hover:text-ink flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors">
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45"
                    strokeWidth={2.25}
                    aria-hidden
                  />
                </span>
              </Link>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
