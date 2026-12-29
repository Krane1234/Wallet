"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { MemberStoryCard } from "./MemberStoryCard";
import type { MemberStoryItem } from "./MemberStoryCard";

const CARD_GAP_PX = 24;

export interface MemberStoriesCarouselProps {
  stories: readonly MemberStoryItem[];
}

function getVisibleCount(): number {
  if (typeof window === "undefined") {
    return 3;
  }
  if (window.innerWidth >= 1280) {
    return 3;
  }
  if (window.innerWidth >= 768) {
    return 2;
  }
  return 1;
}

/**
 * Interactive horizontal carousel displaying up to 3 member story cards at a time.
 * Uses native DOM horizontal scrolling measured from slide positions so every arrow
 * click smoothly reveals the next story card one by one.
 */
export function MemberStoriesCarousel({ stories }: MemberStoriesCarouselProps) {
  const [visibleCount, setVisibleCount] = useState(3);
  const [currentIndex, setCurrentIndex] = useState(0);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const maxIndex = Math.max(0, stories.length - visibleCount);
  const clampedIndex = Math.min(currentIndex, maxIndex);

  const getStepPx = useCallback((): number => {
    const track = trackRef.current;
    if (!track) {
      return 422;
    }
    const firstSlide = track.children.item(0);
    const secondSlide = track.children.item(1);

    if (
      firstSlide instanceof HTMLElement &&
      secondSlide instanceof HTMLElement
    ) {
      const measuredStep = secondSlide.offsetLeft - firstSlide.offsetLeft;
      if (measuredStep > 0) {
        return measuredStep;
      }
    }

    if (firstSlide instanceof HTMLElement && firstSlide.offsetWidth > 0) {
      return firstSlide.offsetWidth + CARD_GAP_PX;
    }

    return 422;
  }, []);

  const scrollToIndex = useCallback(
    (nextIndex: number, behavior: ScrollBehavior = "smooth") => {
      const bounded = Math.max(0, Math.min(nextIndex, maxIndex));
      setCurrentIndex(bounded);

      const viewport = viewportRef.current;
      if (viewport) {
        viewport.scrollTo({
          left: bounded * getStepPx(),
          behavior,
        });
      }
    },
    [getStepPx, maxIndex]
  );

  useEffect(() => {
    function syncVisibleCount() {
      const nextCount = getVisibleCount();
      const nextMax = Math.max(0, stories.length - nextCount);
      setVisibleCount(nextCount);
      setCurrentIndex((prev) => {
        const nextIndex = Math.min(prev, nextMax);
        const viewport = viewportRef.current;
        if (viewport) {
          viewport.scrollTo({
            left: nextIndex * getStepPx(),
            behavior: "auto",
          });
        }
        return nextIndex;
      });
    }

    syncVisibleCount();

    const desktopQuery = window.matchMedia("(min-width: 1280px)");
    const tabletQuery = window.matchMedia("(min-width: 768px)");

    desktopQuery.addEventListener("change", syncVisibleCount);
    tabletQuery.addEventListener("change", syncVisibleCount);
    window.addEventListener("resize", syncVisibleCount);
    return () => {
      desktopQuery.removeEventListener("change", syncVisibleCount);
      tabletQuery.removeEventListener("change", syncVisibleCount);
      window.removeEventListener("resize", syncVisibleCount);
    };
  }, [getStepPx, stories.length]);

  const firstVisibleNumber = stories.length === 0 ? 0 : clampedIndex + 1;
  const lastVisibleNumber = Math.min(
    clampedIndex + visibleCount,
    stories.length
  );

  function handlePrev() {
    const nextIndex = clampedIndex <= 0 ? maxIndex : clampedIndex - 1;
    scrollToIndex(nextIndex);
  }

  function handleNext() {
    const nextIndex = clampedIndex >= maxIndex ? 0 : clampedIndex + 1;
    scrollToIndex(nextIndex);
  }

  const slideWidth =
    visibleCount === 1
      ? "100%"
      : `calc((100% - ${(visibleCount - 1) * CARD_GAP_PX}px) / ${visibleCount})`;

  return (
    <div
      className="mx-auto mt-[50px] w-full max-w-[1352px]"
      role="region"
      aria-roledescription="carousel"
      aria-label="Member stories carousel"
    >
      <div className="flex w-full items-center justify-center gap-3 sm:gap-4">
        {/* Left Arrow Button (39x46) */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous member stories"
          className="inline-flex h-[46px] w-[39px] shrink-0 cursor-pointer items-center justify-center rounded-md"
        >
          <span className="flex h-[39px] w-[39px] items-center justify-center rounded-full bg-brand-blue text-white shadow-sm transition-colors hover:bg-brand-blue-dark">
            <ChevronLeft
              className="mr-0.5 h-5 w-5"
              strokeWidth={3.5}
              aria-hidden="true"
            />
          </span>
        </button>

        {/* Scrollable Carousel Viewport */}
        <div
          ref={viewportRef}
          className="max-w-[1242px] flex-1 overflow-x-hidden py-4"
        >
          <div ref={trackRef} className="flex w-full gap-6">
            {stories.map((story) => (
              <div
                key={story.id}
                className="shrink-0"
                style={{ width: slideWidth }}
              >
                <MemberStoryCard story={story} />
              </div>
            ))}
          </div>
        </div>

        {/* Right Arrow Button (39x46) */}
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next member stories"
          className="inline-flex h-[46px] w-[39px] shrink-0 cursor-pointer items-center justify-center rounded-md"
        >
          <span className="flex h-[39px] w-[39px] items-center justify-center rounded-full bg-brand-blue text-white shadow-sm transition-colors hover:bg-brand-blue-dark">
            <ChevronRight
              className="ml-0.5 h-5 w-5"
              strokeWidth={3.5}
              aria-hidden="true"
            />
          </span>
        </button>
      </div>

      <p aria-live="polite" className="sr-only">
        Showing stories {firstVisibleNumber} to {lastVisibleNumber} of{" "}
        {stories.length}
      </p>
    </div>
  );
}
