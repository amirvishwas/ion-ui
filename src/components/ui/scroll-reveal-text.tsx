"use client";

import React, { useRef, useMemo } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";
import { cn } from "@/lib/utils";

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

  const words = useMemo(() => text.split(" "), [text]);
  const totalChars = useMemo(() => text.replace(/\s/g, "").length, [text]);

  // Framer Motion automatically handles scroll observers efficiently without layout thrashing
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 85%", "end 50%"],
  });

  // This fires when scroll changes, and we directly mutate the DOM.
  // By avoiding getBoundingClientRect() here, we completely eliminate layout thrashing.
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const chars = charRefs.current;
    const len = chars.length;

    for (let i = 0; i < len; i++) {
      const el = chars[i];
      if (!el) continue;

      const charStart = i / totalChars;
      const charEnd = charStart + 1.5 / totalChars;
      const charRange = charEnd - charStart;

      // Per-character progress clamped 0-1
      const t = Math.min(1, Math.max(0, (progress - charStart) / charRange));

      // Opacity: baseOpacity → 1
      const opacity = baseOpacity + t * (1 - baseOpacity);

      // Build transform string (GPU-composited properties only)
      let transform = "";
      if (enableY) {
        const yVal = (1 - t) * 10;
        transform = `translate3d(0,${yVal}px,0)`;
      }

      // Apply styles directly — no React re-render, no virtual DOM diff
      el.style.opacity = String(opacity);
      if (transform) el.style.transform = transform;
      if (enableBlur) {
        const blur = (1 - t) * 8;
        el.style.filter = blur > 0.1 ? `blur(${blur}px)` : "none";
      }
    }
  });

  let globalCharIndex = 0;

  return (
    <p ref={containerRef} className={cn("flex flex-wrap leading-tight", className)}>
      {words.map((word, i) => (
        <span key={i} className="flex">
          {word.split("").map((char, j) => {
            const idx = globalCharIndex++;
            return (
              <span
                key={j}
                ref={(el) => { charRefs.current[idx] = el; }}
                className="inline-block will-change-[opacity,transform]"
                style={{ opacity: baseOpacity }}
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
