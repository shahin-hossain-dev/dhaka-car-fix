"use client";

import { Star, MapPin } from "lucide-react";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { SectionHeading } from "@/components/shared/section-heading";
import { SITE } from "@/lib/constants/site";
import { FEATURED_REVIEW, REVIEWS, type Review } from "@/lib/constants/copy";

import "swiper/css";
import "swiper/css/pagination";

function Stars({ tone = "secondary" }: { tone?: "secondary" | "ink" }) {
  return (
    <div className="flex gap-0.5" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={
            tone === "secondary"
              ? "h-3.5 w-3.5 fill-warn text-warn"
              : "h-4 w-4 fill-warn text-warn"
          }
          aria-hidden
        />
      ))}
    </div>
  );
}

function FeaturedReviewCard({
  className,
  compact,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <article
      className={`relative h-full overflow-hidden rounded-2xl border border-primary/30 bg-linear-to-br from-primary/10 via-paper to-bone shadow-[0_2px_8px_rgba(10,46,58,0.05)] sm:rounded-3xl ${compact ? "p-4 sm:p-6" : "p-9"} ${className ?? ""}`}
    >
      <span
        className={`font-display absolute leading-none text-ink/10 ${compact ? "top-4 right-5 text-6xl" : "top-6 right-7 text-8xl"}`}
        aria-hidden
      >
        &ldquo;
      </span>
      <span
        className={`inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1.5 text-[10px] font-extrabold tracking-[0.15em] text-primary uppercase ${compact ? "mb-4" : "mb-6"}`}
      >
        <MapPin className="h-3 w-3 fill-primary" aria-hidden />
        {FEATURED_REVIEW.location}
      </span>
      <p
        className={`max-w-[680px] leading-relaxed font-medium tracking-tight text-ink ${
          compact ? "mb-5 text-base" : "mb-7 text-xl sm:text-2xl"
        }`}
      >
        &ldquo;{FEATURED_REVIEW.quote}&rdquo;
      </p>
      <div className={`flex items-center ${compact ? "gap-3" : "gap-3.5"}`}>
        <span
          className={`flex items-center justify-center rounded-full bg-ink font-extrabold text-primary ${
            compact ? "h-10 w-10 text-base" : "h-12 w-12 text-lg"
          }`}
        >
          {FEATURED_REVIEW.initials}
        </span>
        <div>
          <p className={`font-extrabold text-ink ${compact ? "text-sm" : "text-[15px]"}`}>
            {FEATURED_REVIEW.name}
          </p>
          <p className="text-xs font-semibold text-ink/70">{FEATURED_REVIEW.car}</p>
        </div>
        <div className="ml-auto">
          <Stars tone="ink" />
        </div>
      </div>
    </article>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-line-soft bg-paper p-4 shadow-[0_2px_8px_rgba(10,46,58,0.05)] transition-all duration-300 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_24px_44px_-22px_rgba(10,46,58,0.35)] sm:rounded-3xl sm:p-6">
      <div className="mb-4.5">
        <Stars />
      </div>
      <p className="mb-5 flex-1 text-sm sm:mb-6 sm:text-[15px] leading-relaxed text-ink/80">
        &ldquo;{review.quote}&rdquo;
      </p>
      <div className="flex items-center gap-3 border-t border-line-soft pt-4.5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-extrabold text-primary">
          {review.initials}
        </span>
        <div className="min-w-0">
          <p className="text-sm font-bold text-ink">{review.name}</p>
          <p className="text-xs text-muted">{review.car}</p>
        </div>
      </div>
    </article>
  );
}

export function Testimonials() {
  return (
    <section
      aria-labelledby="reviews-heading"
      className="overflow-hidden bg-paper py-12 sm:py-20 lg:py-28"
    >
      <div className="mx-auto w-[90%] max-w-[1440px] sm:w-full sm:px-8">
        <div className="mb-8 sm:mb-14 flex flex-wrap items-end justify-between gap-4 sm:gap-10">
          <SectionHeading
            id="reviews-heading"
            eyebrow="Word on the Road"
            lines={["Hear It From"]}
            accent="Our Customers."
          />
          {/* Google rating badge */}
          <a
            href={SITE.address.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="See our reviews on Google Maps"
            className="on-dark group flex w-full items-center gap-5 rounded-2xl bg-ink px-5 py-4 transition-transform sm:w-auto sm:rounded-3xl sm:px-7 sm:py-5 duration-300 hover:-translate-y-1"
          >
            <div>
              <p className="text-sm font-bold text-paper">Google Reviews</p>
              <div className="mt-1.5 flex items-center gap-1.5">
                <span className="font-display text-3xl leading-none text-primary">
                  {SITE.stats.rating}
                </span>
                <Stars />
                <span className="ml-1.5 inline-flex items-center gap-1 text-xs text-paper/60 transition-colors group-hover:text-paper">
                  <MapPin className="h-3.5 w-3.5" aria-hidden />
                  View on Google Maps
                </span>
              </div>
            </div>
          </a>
        </div>
      </div>

      {/* All reviews sit in a single swipeable row; cards per view grow with
          the viewport. */}
      <div className="mx-auto max-w-[1440px] sm:px-8">
        <Swiper
          modules={[Autoplay, Pagination]}
          rewind
          autoplay={{ delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true }}
          speed={800}
          pagination={{ clickable: true }}
          spaceBetween={16}
          slidesPerView={1.08}
          breakpoints={{
            640: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 20 },
            1280: { slidesPerView: 4, spaceBetween: 20 },
          }}
          className="px-8! pt-2! pb-12! sm:px-0!"
        >
          <SwiperSlide className="h-auto!">
            <FeaturedReviewCard compact />
          </SwiperSlide>
          {REVIEWS.map((review) => (
            <SwiperSlide key={review.name} className="h-auto!">
              <ReviewCard review={review} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
