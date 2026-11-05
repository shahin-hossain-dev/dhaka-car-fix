import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CAR_CARE_TIPS } from "@/lib/constants/copy";
import { Container, SectionHead, WaveNotch } from "./ui";

/** Static teaser cards — always the same three tips, not fetched from the blog API. */
export function LandingJournal() {
  return (
    <section
      aria-labelledby="journal-heading"
      className="bg-paper py-16 sm:py-24"
    >
      <Container>
        <SectionHead
          id="journal-heading"
          align="left"
          eyebrow="Blog & tips"
          title={
            <>
              Car care tips <span className="text-primary">from our mechanics</span>
            </>
          }
          description="Battery, AC and diagnostics know-how from our technicians. Here are the latest three reads."
          action={
            <Link
              href="/blog"
              className="text-ink hover:text-primary group inline-flex items-center gap-3 text-sm font-medium transition-colors"
            >
              <span className="bg-bone group-hover:bg-primary flex h-10 w-10 items-center justify-center rounded-full transition-colors">
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.25} aria-hidden />
              </span>
              View all articles
            </Link>
          }
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CAR_CARE_TIPS.map((tip) => (
            <Link
              key={tip.title}
              href="/blog"
              className="bg-paper group flex flex-col overflow-hidden rounded-[28px] shadow-[0_24px_48px_-30px_rgba(6,29,38,0.55)] ring-1 ring-black/5 transition-transform duration-300 hover:-translate-y-1.5"
            >
              <div className="relative aspect-4/3 overflow-hidden">
                <Image
                  src={tip.image}
                  alt={tip.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="bg-paper/95 text-ink absolute top-4 right-4 rounded-full px-3 py-1 text-[11px] font-semibold backdrop-blur-md">
                  {tip.tag}
                </span>
                <WaveNotch className="text-paper h-13 w-60 sm:h-14 sm:w-80" />
                <span className="bg-primary text-ink absolute bottom-1.5 left-1/2 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-45 sm:bottom-2.5 sm:h-9 sm:w-9">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} aria-hidden />
                </span>
              </div>
              <div className="flex flex-1 flex-col px-6 pt-3 pb-6">
                <h3 className="text-ink flex-1 text-center text-base leading-snug font-semibold">
                  {tip.title}
                </h3>
                <p className="text-primary mt-5 flex items-center justify-between border-t border-line pt-4 text-xs font-semibold">
                  <span className="text-muted font-medium">Workshop tip</span>
                  <span className="inline-flex items-center gap-1">
                    Read article
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />
                  </span>
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
