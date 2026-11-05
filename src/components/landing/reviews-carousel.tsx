"use client";

import { useState } from "react";
import { BadgeCheck, Star } from "lucide-react";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Review } from "@/lib/constants/copy";
import { cn } from "@/lib/utils";

import "swiper/css";

const GOOGLE_STAR = "#FBBC04";

export function Stars({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={className}
          style={{ fill: GOOGLE_STAR, color: GOOGLE_STAR }}
          aria-hidden
        />
      ))}
    </div>
  );
}

/** Google "G" mark. */
export function GoogleG({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

const AVATAR_TONES = ["bg-teal-600", "bg-slate-600", "bg-indigo-600", "bg-rose-600", "bg-amber-600"];

function ReviewCard({ review, tone }: { review: Review; tone: string }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="bg-paper flex h-full flex-col rounded-2xl p-5 shadow-[0_18px_40px_-28px_rgba(6,29,38,0.45)] ring-1 ring-black/5">
      <header className="flex items-start gap-3">
        <span
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white",
            tone,
          )}
          aria-hidden
        >
          {review.initials}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-ink truncate text-sm font-semibold">{review.name}</p>
          <p className="text-muted truncate text-xs">{review.car}</p>
        </div>
        <GoogleG className="h-5 w-5 shrink-0" />
      </header>

      <div className="mt-3 flex items-center gap-1.5">
        <Stars className="h-4.5 w-4.5" />
        <BadgeCheck className="h-4 w-4 fill-[#4285F4] text-white" aria-label="Verified review" />
      </div>

      <blockquote
        className={cn("text-body mt-3 flex-1 text-sm leading-relaxed", !expanded && "line-clamp-4")}
      >
        {review.quote}
      </blockquote>

      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="text-muted hover:text-ink mt-3 w-fit text-xs font-medium transition-colors"
        aria-expanded={expanded}
      >
        {expanded ? "Read less" : "Read more"}
      </button>
    </article>
  );
}

export function ReviewsCarousel({ reviews }: { reviews: Review[] }) {
  // Loop mode needs a couple of slides beyond the visible count on each side.
  const slides = reviews.length < 8 ? [...reviews, ...reviews] : reviews;

  return (
    <Swiper
      modules={[Autoplay]}
      loop
      autoplay={{ delay: 3500, disableOnInteraction: false, pauseOnMouseEnter: true }}
      speed={700}
      spaceBetween={16}
      slidesPerView={1.1}
      breakpoints={{
        640: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
      }}
      className="w-full min-w-0 pt-1! pb-6!"
    >
      {slides.map((review, i) => (
        <SwiperSlide key={`${review.name}-${i}`} className="h-auto!">
          <ReviewCard
            review={review}
            tone={AVATAR_TONES[(i % reviews.length) % AVATAR_TONES.length]}
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
