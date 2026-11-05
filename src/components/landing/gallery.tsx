"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  WORKING_GALLERY,
  WORKING_GALLERY_INTRO,
} from "@/lib/constants/working-gallery";
import { Container, SectionHead } from "./ui";

export function LandingGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const showPrev = useCallback(
    () =>
      setActiveIndex((i) =>
        i === null ? i : (i - 1 + WORKING_GALLERY.length) % WORKING_GALLERY.length,
      ),
    [],
  );
  const showNext = useCallback(
    () =>
      setActiveIndex((i) => (i === null ? i : (i + 1) % WORKING_GALLERY.length)),
    [],
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, close, showPrev, showNext]);

  const active = activeIndex !== null ? WORKING_GALLERY[activeIndex] : null;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="on-dark bg-ink-deep bg-dots py-16 sm:py-24"
    >
      <Container>
        <SectionHead
          id="gallery-heading"
          tone="dark"
          eyebrow={WORKING_GALLERY_INTRO.eyebrow}
          title={
            <>
              {WORKING_GALLERY_INTRO.headlineLines.join(" ")}{" "}
              <span className="text-primary">
                {WORKING_GALLERY_INTRO.headlineAccent}
              </span>
            </>
          }
          description={WORKING_GALLERY_INTRO.subhead}
        />

        {/* Uniform tiles; even columns are nudged down with a transform (layout-neutral) for the staggered wall. */}
        <div className="grid grid-cols-2 gap-3 pb-8 sm:gap-5 lg:grid-cols-4 lg:pb-12">
          {WORKING_GALLERY.map((photo, i) => (
            <button
              key={photo.image}
              type="button"
              onClick={() => setActiveIndex(i)}
              aria-label={`Open photo: ${photo.alt}`}
              className={cn(
                "group relative block aspect-4/5 w-full overflow-hidden rounded-3xl text-left ring-1 ring-white/10 transition-shadow duration-300 even:translate-y-6 hover:shadow-[0_30px_50px_-20px_rgba(0,194,160,0.35)] lg:even:translate-y-12",
              )}
            >
              <Image
                src={`/images/working/${photo.image}`}
                alt={photo.alt}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div
                className="from-ink-deep/85 absolute inset-0 bg-linear-to-t via-transparent to-transparent"
                aria-hidden
              />
              <span className="bg-primary text-ink absolute top-3 left-3 rounded-full px-2.5 py-0.5 text-[10px] font-semibold">
                On the job
              </span>
              <p className="text-paper absolute inset-x-3 bottom-3 line-clamp-2 text-[11px] leading-snug font-medium sm:text-xs">
                {photo.alt}
              </p>
            </button>
          ))}
        </div>
      </Container>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.alt}
          className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-8"
        >
          <div className="bg-ink-deep/92 absolute inset-0" onClick={close} aria-hidden />

          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="text-paper hover:text-primary absolute top-5 right-5 z-10 transition-colors"
          >
            <X className="h-8 w-8" strokeWidth={2} aria-hidden />
          </button>

          <button
            type="button"
            onClick={showPrev}
            aria-label="Previous photo"
            className="text-paper hover:text-primary absolute left-2 z-10 flex h-11 w-11 items-center justify-center transition-colors sm:left-6"
          >
            <ChevronLeft className="h-8 w-8" strokeWidth={2} aria-hidden />
          </button>

          <div className="relative flex max-h-full max-w-[1100px] flex-col items-center">
            <div className="relative aspect-4/3 max-h-[75vh] w-[90vw] max-w-[1000px] overflow-hidden rounded-3xl sm:w-[80vw]">
              <Image
                src={`/images/working/${active.image}`}
                alt={active.alt}
                fill
                sizes="90vw"
                className="object-contain"
                priority
              />
            </div>
            <p className="text-paper/80 mt-4 max-w-[600px] text-center text-sm">
              {active.alt}
            </p>
          </div>

          <button
            type="button"
            onClick={showNext}
            aria-label="Next photo"
            className="text-paper hover:text-primary absolute right-2 z-10 flex h-11 w-11 items-center justify-center transition-colors sm:right-6"
          >
            <ChevronRight className="h-8 w-8" strokeWidth={2} aria-hidden />
          </button>
        </div>
      )}
    </section>
  );
}
