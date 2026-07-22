"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

// Register ScrollTrigger to avoid warnings
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ScrollRevealTextProps {
  /** The text to animate */
  text: string;
  /** Custom class for the container paragraph */
  className?: string;
  /** The initial opacity of characters before they are revealed */
  baseOpacity?: number;
  /** Enable an upward motion effect as characters reveal */
  enableY?: boolean;
  /** Enable a blur effect as characters reveal */
  enableBlur?: boolean;
}

export function ScrollRevealText({
  text,
  className,
  baseOpacity = 0.15,
  enableY = false,
  enableBlur = false,
}: ScrollRevealTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);
  charRefs.current = []; // reset on each render

  const words = text.split(" ");

  useGSAP(() => {
    if (!containerRef.current) return;
    const chars = charRefs.current.filter(Boolean) as HTMLSpanElement[];
    if (chars.length === 0) return;
    
    // Set initial states to prevent FOUC
    gsap.set(chars, {
      opacity: baseOpacity,
      y: enableY ? 12 : 0,
      filter: enableBlur ? "blur(8px)" : "blur(0px)",
    });

    // Create the hyper-smooth scrub animation
    gsap.to(chars, {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      stagger: 0.1,
      ease: "power1.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 85%",
        end: "bottom 50%",
        scrub: 1.2, // 1.2s smoothing creates the "buttery smooth 400fps" feel
      },
    });

  }, { scope: containerRef, dependencies: [text, baseOpacity, enableY, enableBlur] });

  return (
    <p ref={containerRef} className={cn("flex flex-wrap leading-tight", className)}>
      {words.map((word, i) => (
        <span key={i} className="flex">
          {word.split("").map((char, j) => {
            return (
              <span
                key={j}
                ref={(el) => {
                  if (el) charRefs.current.push(el);
                }}
                className="inline-block will-change-[opacity,transform,filter]"
              >
                {char}
              </span>
            );
          })}
          {i < words.length - 1 && <span className="inline-block w-[0.3em]">&nbsp;</span>}
        </span>
      ))}
    </p>
  );
}
