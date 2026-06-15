"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { cn } from "@/lib/utils";

interface DecryptedTextProps {
  /** The final text to reveal */
  text: string;
  /** Characters to cycle through during the decrypt animation */
  characters?: string;
  /** Speed of each tick in milliseconds */
  speed?: number;
  /** Number of random cycles per character before it locks in */
  maxIterations?: number;
  /** Whether the animation should play on mount */
  animateOn?: "mount" | "hover" | "view";
  /** Callback when the full text has been revealed */
  onComplete?: () => void;
  /** If true, reveals sequentially left-to-right. If false, all characters scramble simultaneously */
  sequential?: boolean;
  /** Additional class names */
  className?: string;
}

const DEFAULT_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:',.<>?/~`";

export function DecryptedText({
  text,
  characters = DEFAULT_CHARS,
  speed = 50,
  maxIterations = 10,
  animateOn = "mount",
  onComplete,
  sequential = true,
  className,
}: DecryptedTextProps) {
  const [displayText, setDisplayText] = useState(() =>
    animateOn === "mount" ? text.replace(/[^\s]/g, " ") : text
  );
  const [isAnimating, setIsAnimating] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const containerRef = useRef<HTMLSpanElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const getRandomChar = useCallback(() => {
    return characters[Math.floor(Math.random() * characters.length)];
  }, [characters]);

  const animate = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);

    let iteration = 0;

    intervalRef.current = setInterval(() => {
      let next = "";
      let allRevealed = true;

      for (let i = 0; i < text.length; i++) {
        const char = text[i];
        if (char === " ") {
          next += " ";
          continue;
        }

        // Calculate when this specific character should lock
        // Sequential mode delays the lock iteration based on the character's index
        const lockIteration = sequential ? (i * 1.5) + maxIterations : maxIterations;

        if (iteration >= lockIteration) {
          next += char;
        } else {
          next += getRandomChar();
          allRevealed = false;
        }
      }

      setDisplayText(next);
      iteration++;

      if (allRevealed) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        setDisplayText(text);
        setIsAnimating(false);
        setHasAnimated(true);
        onComplete?.();
      }
    }, speed);
  }, [text, speed, maxIterations, sequential, isAnimating, getRandomChar, onComplete]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  // Mount trigger
  useEffect(() => {
    if (animateOn === "mount" && !hasAnimated) {
      const timer = setTimeout(() => animate(), 200);
      return () => clearTimeout(timer);
    }
  }, [animateOn, hasAnimated, animate]);

  // IntersectionObserver trigger
  useEffect(() => {
    if (animateOn !== "view" || hasAnimated) return;

    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          animate();
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [animateOn, hasAnimated, animate]);

  const handleMouseEnter = () => {
    if (animateOn === "hover") {
      // Reset and replay
      setHasAnimated(false);
      setDisplayText(text.replace(/[^\s]/g, " "));
      // Small delay before animating so the blank state is visible
      setTimeout(() => animate(), 50);
    }
  };

  return (
    <span
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      className={cn(
        "font-mono inline-block",
        animateOn === "hover" && "cursor-pointer",
        className
      )}
      aria-label={text}
    >
      {displayText.split("").map((char, i) => {
        const isRevealed = char === text[i];
        return (
          <span
            key={`${i}-${char}`}
            className={cn(
              "inline-block transition-colors duration-150",
              isRevealed
                ? "text-foreground"
                : "text-ion-500"
            )}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        );
      })}
    </span>
  );
}
