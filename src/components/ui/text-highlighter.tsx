"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

interface TextHighlighterProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** The text to highlight */
  children: React.ReactNode;
  /** Highlight color — defaults to a warm yellow like a real highlighter pen */
  color?: string;
  /** Second color for gradient highlights */
  colorTo?: string;
  /** How long the draw animation takes in seconds — defaults to 0.8 */
  duration?: number;
  /** Delay before animation starts in seconds — defaults to 0 */
  delay?: number;
  /** The highlight thickness relative to text — "sm" | "md" | "lg" | "full" */
  thickness?: "sm" | "md" | "lg" | "full";
  /** Animation style — "draw" for left-to-right pen stroke, "grow" for center-out */
  animationStyle?: "draw" | "grow";
  /** Whether to animate on scroll into view — defaults to true */
  animateOnView?: boolean;
  /** Text size class */
  size?: string;
  /** Font weight class */
  weight?: string;
}

const thicknessMap = {
  sm: { height: "30%", bottom: "2px" },
  md: { height: "45%", bottom: "0px" },
  lg: { height: "60%", bottom: "-2px" },
  full: { height: "90%", bottom: "-4px" },
};

export function TextHighlighter({
  children,
  className,
  color = "#fde68a",
  colorTo,
  duration = 0.8,
  delay = 0,
  thickness = "md",
  animationStyle = "draw",
  animateOnView = true,
  size,
  weight,
  ...props
}: TextHighlighterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [hasAnimated, setHasAnimated] = useState(false);

  const shouldAnimate = animateOnView ? isInView : true;

  useEffect(() => {
    if (shouldAnimate && !hasAnimated) {
      setHasAnimated(true);
    }
  }, [shouldAnimate, hasAnimated]);

  const thicknessStyle = thicknessMap[thickness];

  const backgroundGradient = colorTo
    ? `linear-gradient(120deg, ${color} 0%, ${colorTo} 100%)`
    : color;

  const drawVariants = {
    hidden: {
      scaleX: 0,
      originX: 0,
    },
    visible: {
      scaleX: 1,
      transition: {
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  const growVariants = {
    hidden: {
      scaleX: 0,
      originX: 0.5,
    },
    visible: {
      scaleX: 1,
      transition: {
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  const variants = animationStyle === "draw" ? drawVariants : growVariants;

  return (
    <span
      ref={ref}
      className={cn("relative inline-block", size, weight, className)}
      {...props}
    >
      {/* Flat 2D highlight background */}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute left-[-3px] right-[-3px]"
        style={{
          height: thicknessStyle.height,
          bottom: thicknessStyle.bottom,
          background: backgroundGradient,
          borderRadius: "3px",
          opacity: 0.55,
          zIndex: 0,
        }}
        initial="hidden"
        animate={hasAnimated ? "visible" : "hidden"}
        variants={variants}
      />

      {/* The actual text */}
      <span className="relative z-10">{children}</span>
    </span>
  );
}

/* ──────────────────────────────────────────────
 * Preset wrappers for common highlighter styles
 * ────────────────────────────────────────────── */

/** Classic yellow highlighter pen */
export function YellowHighlighter({
  children,
  ...props
}: Omit<TextHighlighterProps, "color">) {
  return (
    <TextHighlighter color="#fde68a" {...props}>
      {children}
    </TextHighlighter>
  );
}

/** Pink / magenta highlighter pen */
export function PinkHighlighter({
  children,
  ...props
}: Omit<TextHighlighterProps, "color">) {
  return (
    <TextHighlighter color="#fbcfe8" {...props}>
      {children}
    </TextHighlighter>
  );
}

/** Green highlighter pen */
export function GreenHighlighter({
  children,
  ...props
}: Omit<TextHighlighterProps, "color">) {
  return (
    <TextHighlighter color="#bbf7d0" {...props}>
      {children}
    </TextHighlighter>
  );
}

/** Ion-themed gradient highlighter */
export function IonHighlighter({
  children,
  ...props
}: Omit<TextHighlighterProps, "color" | "colorTo">) {
  return (
    <TextHighlighter color="#c7cbfe" colorTo="#e0e3ff" {...props}>
      {children}
    </TextHighlighter>
  );
}
