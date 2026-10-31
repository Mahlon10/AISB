"use client"

import { useCallback, useEffect, useState } from "react"
import { ArrowRight, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import Image from "next/image"

export interface FeaturedAdSlide {
  image: string
  alt: string
  title: string
  link: string
  gradient: string
  border: string
}

interface FeaturedAdsCarouselProps {
  slides: FeaturedAdSlide[]
  /** ms between auto-swipes */
  interval?: number
}

/**
 * Crossfade carousel that auto-advances through slides.
 * Each slide fades in/out on top of the others via absolute positioning
 * and opacity transitions. Dot indicators are clickable.
 */
export function FeaturedAdsCarousel({
  slides,
  interval = 4000,
}: FeaturedAdsCarouselProps) {
  const [active, setActive] = useState(0)

  const goTo = useCallback(
    (index: number) => {
      setActive(((index % slides.length) + slides.length) % slides.length)
    },
    [slides.length],
  )

  useEffect(() => {
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length)
    }, interval)
    return () => clearInterval(id)
  }, [interval, slides.length])

  return (
    <div className="relative">
      {/* Stacked crossfade slides */}
      <div className="relative h-[380px] overflow-hidden rounded-2xl sm:h-[320px]">
        {slides.map((slide, i) => {
          const isActive = i === active
          return (
            <a
              key={slide.title}
              href={slide.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-hidden={!isActive}
              tabIndex={isActive ? 0 : -1}
              className={cn(
                "tech-card group absolute inset-0 flex flex-col rounded-2xl border bg-white/[0.03] p-6 backdrop-blur transition-opacity duration-700 ease-in-out",
                slide.border,
                isActive
                  ? "z-10 opacity-100"
                  : "pointer-events-none z-0 opacity-0",
              )}
            >
              <div
                className={cn(
                  "absolute inset-0 bg-gradient-to-br opacity-20 transition-opacity duration-700",
                  slide.gradient,
                  isActive ? "opacity-20" : "opacity-0",
                )}
              />
              <div className="relative z-10 flex h-full flex-col">
                <div className="relative mb-5 min-h-0 flex-1 overflow-hidden rounded-xl">
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="font-heading text-xl font-semibold text-white transition-colors group-hover:text-primary">
                  {slide.title}
                </h3>
              </div>
            </a>
          )
        })}
      </div>

      {/* Dot indicators */}
      <div className="mt-6 flex justify-center gap-2">
        {slides.map((slide, i) => (
          <button
            key={slide.title}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Go to ad ${i + 1}`}
            aria-current={i === active}
            className={cn(
              "h-2 rounded-full transition-all duration-300",
              i === active
                ? "w-8 bg-white"
                : "w-2 bg-white/20 hover:bg-white/40",
            )}
          />
        ))}
      </div>
    </div>
  )
}

export default FeaturedAdsCarousel

