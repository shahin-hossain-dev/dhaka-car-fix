"use client";

import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { cn } from "@/lib/utils";
import { WaveNotch } from "./ui";

import "swiper/css";

export type ProductItem = {
  name: string;
  tagline: string;
  src: string;
  alt: string;
};

/**
 * Autoplaying carousel of product cards. Each card has a tinted image stage
 * (shots are on white, so `mix-blend-multiply` lets them melt into it) with a
 * wave notch and chevron badge biting up from the white caption area.
 */
export function ProductSlider({
  items,
  aspect = "aspect-4/3",
  padding = "p-6",
}: {
  items: ProductItem[];
  /** Tailwind aspect utility for the image stage. */
  aspect?: string;
  /** Tailwind padding utility so the product never touches the stage edge. */
  padding?: string;
}) {
  return (
    <Swiper
      modules={[Autoplay]}
      loop
      autoplay={{ delay: 2400, disableOnInteraction: false, pauseOnMouseEnter: true }}
      speed={800}
      spaceBetween={20}
      slidesPerView={1.4}
      breakpoints={{
        480: { slidesPerView: 2 },
        768: { slidesPerView: 3 },
        1024: { slidesPerView: 4 },
        1280: { slidesPerView: 5 },
      }}
      className="px-4! pb-8!"
    >
      {items.map((item) => (
        <SwiperSlide key={item.name} className="h-auto!">
          <article className="bg-paper group flex h-full flex-col overflow-hidden rounded-[28px] shadow-[0_24px_44px_-28px_rgba(6,29,38,0.5)] transition-transform duration-300 hover:-translate-y-1.5">
            <div className={cn("bg-bone relative w-full", aspect)}>
              {/* Image box stops above the notch so the product is never covered. */}
              <div className={cn("absolute inset-x-0 top-0 bottom-9 sm:bottom-12", padding)}>
                <div className="relative h-full w-full">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1280px) 20vw, (min-width: 768px) 30vw, 60vw"
                    className="object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
              <WaveNotch className="text-paper" />
              <span
                className="text-primary absolute bottom-1.5 left-1/2 z-10 -translate-x-1/2"
                aria-hidden
              >
                <ChevronDown className="h-4 w-4" strokeWidth={2.75} />
              </span>
            </div>
            <div className="px-5 pt-2 pb-6 text-center">
              <h3 className="text-primary text-base font-semibold">{item.name}</h3>
              <p className="text-muted mt-1.5 text-xs leading-relaxed">{item.tagline}</p>
            </div>
          </article>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
