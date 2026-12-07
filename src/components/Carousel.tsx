"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { SlideData } from "@/components/OptimisedImage";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons";

const AUTOPLAY_MS = 5000;

/**
 * The only interactive component on the page (~2 KB of logic).
 * Scrolling is native CSS scroll-snap, so swiping works even before hydration;
 * JS only adds autoplay, dots and arrows on top of it.
 */
export function Carousel({ slides }: { slides: SlideData[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const scrollToIndex = useCallback((next: number) => {
    const track = trackRef.current;
    if (!track) return;
    const target = ((next % slides.length) + slides.length) % slides.length;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: target * track.clientWidth, behavior: reduced ? "auto" : "smooth" });
  }, [slides.length]);

  // Track which slide is on screen without a scroll listener storm.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        if (track.clientWidth > 0) {
          setIndex(Math.round(track.scrollLeft / track.clientWidth));
        }
      });
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  // Autoplay — stopped on hover/touch/focus, when the tab is hidden, and
  // whenever the visitor has asked for reduced motion.
  useEffect(() => {
    if (paused || slides.length < 2) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    const timer = window.setInterval(() => {
      if (document.hidden) return;
      const track = trackRef.current;
      if (!track || track.clientWidth === 0) return;
      const current = Math.round(track.scrollLeft / track.clientWidth);
      scrollToIndex(current + 1);
    }, AUTOPLAY_MS);

    return () => window.clearInterval(timer);
  }, [paused, slides.length, scrollToIndex]);

  if (slides.length === 0) return null;

  return (
    <div
      className="relative"
      role="group"
      aria-roledescription="carousel"
      aria-label="Moonstar Plastics factory and product photos"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
    >
      <div
        ref={trackRef}
        tabIndex={0}
        aria-live="polite"
        className="snap-track rounded-xl2 border border-line bg-surface-2 shadow-card"
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            scrollToIndex(index + 1);
          } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            scrollToIndex(index - 1);
          }
        }}
      >
        {slides.map((slide, i) => (
          <figure
            key={slide.src}
            className="snap-item relative m-0"
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
          >
            {/* 3:2 matches the source photos closely, so object-cover crops
                very little. 16:9 on tablets where the column is full width. */}
            <div className="aspect-3/2 w-full overflow-hidden sm:aspect-16/9 lg:aspect-3/2">
              <img
                src={slide.src}
                srcSet={slide.srcSet}
                sizes="(min-width: 1024px) 1024px, 100vw"
                width={slide.width}
                height={slide.height}
                alt={slide.alt}
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : "auto"}
                decoding={i === 0 ? "sync" : "async"}
                className="h-full w-full object-cover"
                draggable={false}
              />
            </div>
            <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-brand-950/85 to-transparent px-4 pt-10 pb-3 text-sm font-medium text-white sm:px-6 sm:text-[0.95rem]">
              {slide.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      {slides.length > 1 ? (
        <>
          <button
            type="button"
            onClick={() => scrollToIndex(index - 1)}
            aria-label="Previous photo"
            className="absolute top-1/2 left-2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white/90 text-brand-800 shadow-card transition-colors hover:bg-white sm:flex"
          >
            <ChevronLeftIcon className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollToIndex(index + 1)}
            aria-label="Next photo"
            className="absolute top-1/2 right-2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white/90 text-brand-800 shadow-card transition-colors hover:bg-white sm:flex"
          >
            <ChevronRightIcon className="h-5 w-5" />
          </button>

          <div className="mt-4 flex items-center justify-center gap-2">
            {slides.map((slide, i) => (
              <button
                key={`dot-${slide.src}`}
                type="button"
                onClick={() => scrollToIndex(i)}
                aria-label={`Go to photo ${i + 1}`}
                // Only emit aria-current on the active dot — aria-current="false"
                // is still announced as current by some screen readers.
                aria-current={i === index ? "true" : undefined}
                className={
                  i === index
                    ? "h-2.5 w-7 rounded-full bg-brand-700 transition-all"
                    : "h-2.5 w-2.5 rounded-full bg-brand-200 transition-all hover:bg-brand-400"
                }
              />
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}
