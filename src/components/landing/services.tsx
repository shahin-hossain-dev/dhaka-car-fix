import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarCheck } from "lucide-react";
import { serverApi } from "@/lib/api/server";
import { Container, SectionHead, WaveNotch } from "./ui";

const FALLBACK_IMAGE = "/images/services/pre-purchase-inspection.svg";

const COUNT_WORDS = [
  "Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight",
  "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen",
  "Sixteen", "Seventeen", "Eighteen", "Nineteen", "Twenty",
];

export async function LandingServices() {
  const services = await serverApi.services.listPublic();

  // Every active service gets a card linking to its /services/[slug] page.
  const cards = services
    .filter((record) => record.active !== false)
    .map((record) => ({
      slug: record.slug,
      title: record.title,
      description: record.description,
      image: record.heroImage || FALLBACK_IMAGE,
    }));

  const countWord = COUNT_WORDS[cards.length] ?? String(cards.length);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-bone/60 bg-dots-ink py-16 sm:py-24"
    >
      <Container>
        <SectionHead
          id="services-heading"
          eyebrow="What we do"
          title={
            <>
              Car repair services <span className="text-primary">across Dhaka</span>
            </>
          }
          description={`${countWord} specialties. One workshop. Every job handled by certified technicians using OEM parts and dealer-grade diagnostics.`}
        />

        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {cards.map((service) => (
            <li key={service.slug} className="flex">
              <article className="bg-paper group flex w-full flex-col overflow-hidden rounded-[28px] shadow-[0_24px_48px_-30px_rgba(6,29,38,0.55)] ring-1 ring-black/5 transition-transform duration-300 hover:-translate-y-1.5">
                {/* Photo stage with notch + arrow badge (links to the service page). */}
                <Link
                  href={`/services/${service.slug}`}
                  aria-label={`${service.title} — view details`}
                  className="bg-ink-deep relative block aspect-16/10 overflow-hidden"
                >
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="from-ink-deep/40 absolute inset-0 bg-linear-to-t via-transparent to-transparent"
                    aria-hidden
                  />
                  <WaveNotch className="text-paper h-12 w-52 sm:h-12 sm:w-56" />
                  <span className="bg-primary text-ink absolute bottom-1.5 left-1/2 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} aria-hidden />
                  </span>
                </Link>

                <div className="flex flex-1 flex-col px-5 pt-3 pb-5 text-center">
                  <h3 className="text-ink text-base leading-snug font-semibold">
                    <Link
                      href={`/services/${service.slug}`}
                      className="hover:text-primary transition-colors"
                    >
                      {service.title}
                    </Link>
                  </h3>
                  <p className="text-muted mt-2 line-clamp-3 flex-1 text-[13px] leading-relaxed">
                    {service.description}
                  </p>

                  <div className="border-line mt-5 grid grid-cols-2 gap-2 border-t pt-4">
                    <Link
                      href={`/services/${service.slug}`}
                      className="border-line text-ink hover:border-ink-deep hover:bg-ink-deep hover:text-paper inline-flex items-center justify-center gap-1.5 rounded-full border py-2.5 text-xs font-semibold transition-colors"
                    >
                      Details
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />
                    </Link>
                    <Link
                      href="/#contact"
                      aria-label={`Book ${service.title}`}
                      className="bg-primary text-ink hover:bg-primary-hover inline-flex items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-semibold shadow-[0_10px_20px_-10px_rgba(0,194,160,0.8)] transition-colors"
                    >
                      <CalendarCheck className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />
                      Book now
                    </Link>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
