"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";

export interface CarouselCard {
  title: string;
  caption: string;
  /* Tailwind bg-* class for the placeholder (e.g. "bg-card-background") */
  fallbackClass: string;
  imageUrl?: string;
}

interface ImageCarouselProps {
  cards: CarouselCard[];
  /**
   * When true the carousel advances automatically every `intervalMs` ms
   * Defaults to false (manual navigation only)
   */
  autoPlay?: boolean;
  /** Interval in ms between automatic slides. Only used when autoPlay is true */
  intervalMs?: number;
  /**
   * Number of cards visible at once in the track.
   * Defaults to 1.
   */
  visibleCount?: number;
}

/**
 * Motion variants for the carousel.
 * Defined as functions of the `custom` prop (direction) to ensure that exiting
 * cards use the current direction, preventing them from sliding out the wrong way
 * if direction changes mid-transition.
 *
 * Asymmetrical transition:
 * - Entering cards sweep in quickly and cover full distance
 * - Exiting cards fade and barely move (30% distance), creating a layered effect
 */
const carouselVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? "100%" : "-100%",
    opacity: 0,
    scale: 0.9,
    zIndex: 1,
  }) as const,
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    zIndex: 1,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1], // Smooth, Apple-like ease-out
    } as const,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? "-30%" : "30%",
    opacity: 0,
    scale: 0.95,
    zIndex: 0,
    transition: {
      duration: 0.4,
      ease: [0.16, 1, 0.3, 1],
    },
  }) as const,
};

export default function ImageCarousel({
  cards,
  autoPlay = false,
  intervalMs = 4000,
  visibleCount = 1,
}: ImageCarouselProps) {
  const reduceMotion = useReducedMotion();
  const [currentIndex, setCurrentIndex] = useState(0);
  // +1 = moving right (next), -1 = moving left (prev)
  const [direction, setDirection] = useState<1 | -1>(1);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback(
    (index: number, dir: 1 | -1) => {
      setDirection(dir);
      setCurrentIndex((index + cards.length) % cards.length);
    },
    [cards.length]
  );

  const prev = useCallback(() => {
    goTo(currentIndex - 1, -1);
  }, [currentIndex, goTo]);

  const next = useCallback(() => {
    goTo(currentIndex + 1, 1);
  }, [currentIndex, goTo]);

  /* Auto-play */

  const startAutoPlay = useCallback(() => {
    if (!autoPlay || reduceMotion) return;
    intervalRef.current = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % cards.length);
    }, intervalMs);
  }, [autoPlay, cards.length, intervalMs, reduceMotion]);

  const stopAutoPlay = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  }, []);

  useEffect(() => {
    startAutoPlay();
    return stopAutoPlay;
  }, [startAutoPlay, stopAutoPlay]);

  if (cards.length === 0) return null;

  // Build the window of visible cards, wrapping around the end of the array.
  const visibleCards = Array.from({ length: visibleCount }, (_, offset) =>
    cards[(currentIndex + offset) % cards.length]
  );

  return (
    <div
      role="region"
      aria-label="Club events"
      aria-roledescription="carousel"
      className="flex min-w-0 flex-col items-center gap-3 w-full"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") prev();
        if (event.key === "ArrowRight") next();
      }}
    >
      <span className="sr-only" aria-live="polite" aria-atomic="true">
        {currentIndex + 1} of {cards.length}. {visibleCards[0].title}. {visibleCards[0].caption}
      </span>
      {/* Card track */}
      <div
        className="relative w-full overflow-hidden h-80 sm:h-96 lg:h-88 xl:h-[26rem]"
        onMouseEnter={stopAutoPlay}
        onMouseLeave={startAutoPlay}
      >
        {/* Animated window - slides as a single unit */}
        <AnimatePresence initial={false} mode="popLayout" custom={direction}>
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={carouselVariants}
            initial={reduceMotion ? false : "enter"}
            animate="center"
            exit={reduceMotion ? undefined : "exit"}
            className="flex gap-3 w-full h-full absolute inset-0"
          >
            {visibleCards.map((card, offset) => (
              <div
                key={offset}
                className={`relative flex max-sm:not-first:hidden flex-col justify-end flex-1 rounded-xl border border-card-border overflow-hidden ${card.fallbackClass}`}
              >
                {/* Background image layer */}
                <CardImage incomingCard={card}/>
                {/* Text overlay */}
                <div
                  className="relative z-10 px-4 py-3"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(8,0,24,0.90) 60%, transparent)",
                  }}
                >
                  <p className="text-base font-semibold text-text-primary leading-snug">
                    {card.title}
                  </p>
                  <p className="text-sm text-text-secondary mt-1">{card.caption}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation bar: left arrow, dot indicators, right arrow */}
      <div className="flex items-center gap-2">
        {/* Left arrow */}
        <button
          onClick={prev}
          type="button"
          aria-label="Previous event"
          className="flex items-center justify-center size-11 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-light
                     bg-card-background border border-card-border
                     text-accent-light hover:bg-accent hover:text-text-primary
                     transition-all duration-200 active:scale-90 cursor-pointer"
        >
          <ChevronLeft />
        </button>

        {/* Dot indicators */}
        <div className="flex flex-wrap justify-center">
          {cards.map((card, i) => (
            <button
              key={i}
              type="button"
              aria-current={i === currentIndex ? "true" : undefined}
              aria-label={`Show ${card.title}`}
              onClick={() => goTo(i, i > currentIndex ? 1 : -1)}
              className="group grid h-11 w-7 cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-accent-light sm:w-8"
            >
              <span className={`h-2 rounded-full transition-all motion-reduce:transition-none ${i === currentIndex
                ? "w-5 bg-accent-light"
                : "w-2 bg-text-secondary group-hover:bg-accent-light"}`} />
            </button>
          ))}
        </div>

        {/* Right arrow */}
        <button
          onClick={next}
          type="button"
          aria-label="Next event"
          className="flex items-center justify-center size-11 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-light
                     bg-card-background border border-card-border
                     text-accent-light hover:bg-accent hover:text-text-primary
                     transition-all duration-200 active:scale-90 cursor-pointer"
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  );
}

function CardImage({ incomingCard }: { incomingCard: CarouselCard }) {
  const [failed, setFailed] = useState(false);

  if (!incomingCard.imageUrl || failed) return null;

  return (
    <Image
      src={incomingCard.imageUrl}
      alt={incomingCard.title}
      fill
      className="absolute inset-0 w-full h-full object-cover z-0"
      sizes="auto, (min-width: 96rem) 25rem, (min-width: 64rem) 30vw, (min-width: 40rem) 50vw, 100vw"
      onError={() => {
        setFailed(true);
      }}
    />
  );
}

/** Icon helpers (inline SVG, no icon-lib dependency) */

function ChevronLeft() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg" // essentially says: 'this is an svg, it should behave like one'
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}
