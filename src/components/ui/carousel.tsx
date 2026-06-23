"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";

interface CarouselProps {
  children: React.ReactNode[];
  autoPlay?: boolean;
  autoPlayInterval?: number;
  showDots?: boolean;
  showArrows?: boolean;
  gap?: number;
  perspective?: boolean;
  className?: string;
}

export function Carousel({
  children,
  autoPlay = false,
  autoPlayInterval = 4000,
  showDots = true,
  showArrows = true,
  gap = 24,
  perspective = false,
  className,
}: CarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [containerWidth, setContainerWidth] = useState(0);

  const trackRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const startXRef = useRef(0);
  const currentXRef = useRef(0);
  const animationRef = useRef<number | null>(null);

  const totalSlides = React.Children.count(children);

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerWidth(entry.contentRect.width);
      }
    });
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!autoPlay || isDragging) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
    }, autoPlayInterval);
    return () => clearInterval(timer);
  }, [autoPlay, autoPlayInterval, totalSlides, isDragging]);

  const goTo = useCallback((index: number) => {
    setCurrentIndex(Math.max(0, Math.min(index, totalSlides - 1)));
  }, [totalSlides]);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  // Drag handlers
  const handleDragStart = (clientX: number) => {
    setIsDragging(true);
    startXRef.current = clientX;
    currentXRef.current = clientX;
    if (animationRef.current) cancelAnimationFrame(animationRef.current);
  };

  const handleDragMove = (clientX: number) => {
    if (!isDragging) return;
    currentXRef.current = clientX;
    const diff = clientX - startXRef.current;
    setDragOffset(diff);
  };

  const handleDragEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);
    const threshold = containerWidth * 0.15;
    if (dragOffset < -threshold) {
      goNext();
    } else if (dragOffset > threshold) {
      goPrev();
    }
    setDragOffset(0);
  };

  // Mouse events
  const onMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    handleDragStart(e.clientX);
  };
  const onMouseMove = (e: React.MouseEvent) => handleDragMove(e.clientX);
  const onMouseUp = () => handleDragEnd();
  const onMouseLeave = () => { if (isDragging) handleDragEnd(); };

  // Touch events
  const onTouchStart = (e: React.TouchEvent) => handleDragStart(e.touches[0].clientX);
  const onTouchMove = (e: React.TouchEvent) => handleDragMove(e.touches[0].clientX);
  const onTouchEnd = () => handleDragEnd();

  const translateX = -(currentIndex * (containerWidth + gap)) + dragOffset;

  return (
    <div className={cn("relative w-full select-none group", className)}>
      {/* Track Container */}
      <div
        ref={containerRef}
        className="overflow-hidden rounded-2xl"
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseLeave}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        style={{ cursor: isDragging ? "grabbing" : "grab" }}
      >
        <div
          ref={trackRef}
          className="flex"
          style={{
            transform: `translateX(${translateX}px)`,
            transition: isDragging ? "none" : "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
            gap: `${gap}px`,
          }}
        >
          {React.Children.map(children, (child, index) => {
            const distance = Math.abs(index - currentIndex);
            const isActive = index === currentIndex;

            return (
              <div
                className="shrink-0"
                style={{
                  width: `${containerWidth}px`,
                  transition: isDragging ? "none" : "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
                  opacity: perspective ? (isActive ? 1 : Math.max(0.3, 1 - distance * 0.35)) : 1,
                  transform: perspective
                    ? `perspective(1200px) rotateY(${isActive ? 0 : index < currentIndex ? 25 : -25}deg) scale(${isActive ? 1 : 0.88})`
                    : "none",
                  transformOrigin: index < currentIndex ? "right center" : "left center",
                }}
              >
                {child}
              </div>
            );
          })}
        </div>
      </div>

      {/* Arrows */}
      {showArrows && totalSlides > 1 && (
        <>
          <button
            onClick={goPrev}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/60 backdrop-blur-xl border border-border/50 flex items-center justify-center text-foreground/70 hover:text-foreground hover:bg-background/80 hover:scale-110 active:scale-95 transition-all opacity-0 group-hover:opacity-100 shadow-xl z-20"
            aria-label="Previous slide"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            onClick={goNext}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/60 backdrop-blur-xl border border-border/50 flex items-center justify-center text-foreground/70 hover:text-foreground hover:bg-background/80 hover:scale-110 active:scale-95 transition-all opacity-0 group-hover:opacity-100 shadow-xl z-20"
            aria-label="Next slide"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </>
      )}

      {/* Dots */}
      {showDots && totalSlides > 1 && (
        <div className="flex items-center justify-center gap-2 mt-6">
          {Array.from({ length: totalSlides }).map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className="relative p-1 group/dot"
              aria-label={`Go to slide ${i + 1}`}
            >
              <span
                className={cn(
                  "block rounded-full transition-all duration-500 ease-out",
                  i === currentIndex
                    ? "w-8 h-2 bg-ion-500 shadow-md shadow-ion-500/30"
                    : "w-2 h-2 bg-foreground/20 hover:bg-foreground/40"
                )}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
