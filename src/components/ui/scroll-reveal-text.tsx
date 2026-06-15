"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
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
  const container = useRef<HTMLParagraphElement>(null);
  
  // Track the scroll progress of this component relative to the viewport
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start 85%", "end 50%"],
  });

  const words = text.split(" ");
  let charIndex = 0;
  const totalChars = text.replace(/\s/g, "").length;

  return (
    <p ref={container} className={cn("flex flex-wrap leading-tight", className)}>
      {words.map((word, i) => {
        return (
          <span key={i} className="flex">
            {word.split("").map((char, j) => {
              // Calculate the range over which this specific character should animate.
              // We use overlapping ranges to make the animation feel more fluid.
              const start = charIndex / totalChars;
              const end = start + 1.5 / totalChars; // slight overlap
              charIndex++;

              return (
                <Character
                  key={j}
                  progress={scrollYProgress}
                  range={[start, end]}
                  baseOpacity={baseOpacity}
                  enableY={enableY}
                  enableBlur={enableBlur}
                >
                  {char}
                </Character>
              );
            })}
            {/* Add a space between words, but don't animate the space itself */}
            {i < words.length - 1 && <span className="inline-block w-[0.3em]">&nbsp;</span>}
          </span>
        );
      })}
    </p>
  );
}

interface CharacterProps {
  children: React.ReactNode;
  progress: MotionValue<number>;
  range: [number, number];
  baseOpacity: number;
  enableY: boolean;
  enableBlur: boolean;
}

function Character({ children, progress, range, baseOpacity, enableY, enableBlur }: CharacterProps) {
  const opacity = useTransform(progress, range, [baseOpacity, 1]);
  const y = useTransform(progress, range, [enableY ? 10 : 0, 0]);
  
  // Transform strings directly for CSS filter
  const blurValue = useTransform(progress, range, [enableBlur ? 8 : 0, 0]);
  const filter = useTransform(blurValue, (v) => `blur(${v}px)`);

  return (
    <motion.span
      style={{
        opacity,
        y,
        ...(enableBlur && { filter }),
      }}
      className="inline-block"
    >
      {children}
    </motion.span>
  );
}
