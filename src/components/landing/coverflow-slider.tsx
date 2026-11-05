"use client";

import Image from "next/image";
import { Autoplay, EffectCoverflow } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { ProductItem } from "./product-slider";

import "swiper/css";
import "swiper/css/effect-coverflow";

/**
 * Centered "coverflow" carousel: the active card is largest and on top, cards
 * to either side step down in size and tuck behind their neighbour.
 * Rotation is disabled so the stack reads as flat, overlapping cards.
 */
export function CoverflowSlider({ items }: { items: ProductItem[] }) {
  // Loop mode needs enough slides to fill both sides of the centred card.
  const slides = items.length < 10 ? [...items, ...items] : items;

  return (
    <Swiper
      modules={[Autoplay, EffectCoverflow]}
      effect="coverflow"
      centeredSlides
      loop
      grabCursor
      slidesPerView="auto"
      speed={800}
      autoplay={{ delay: 2600, disableOnInteraction: false, pauseOnMouseEnter: true }}
      coverflowEffect={{
        rotate: 0,
        stretch: 70,
        depth: 220,
        modifier: 1,
        slideShadows: false,
      }}
      className="py-10!"
    >
      {slides.map((item, i) => (
        <SwiperSlide
          key={`${item.name}-${i}`}
          className="w-[62vw]! max-w-75 sm:w-75!"
        >
          {({ isActive }) => (
            <article className="bg-paper group relative aspect-3/4 overflow-hidden rounded-[28px] shadow-[0_30px_50px_-24px_rgba(6,29,38,0.55)] ring-1 ring-black/5">
              <div className="bg-bone absolute inset-0 p-8 pb-20">
                <div className="relative h-full w-full">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 640px) 300px, 62vw"
                    className="object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
              <div
                className={`bg-paper absolute inset-x-0 bottom-0 px-4 py-3.5 text-center transition-opacity duration-500 ${
                  isActive ? "opacity-100" : "opacity-0"
                }`}
              >
                <h3 className="text-primary text-sm font-semibold sm:text-base">{item.name}</h3>
                <p className="text-muted mt-0.5 line-clamp-1 text-xs">{item.tagline}</p>
              </div>
            </article>
          )}
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
