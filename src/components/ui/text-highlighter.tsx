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

export interface TextHighlighterProps extends React.HTMLAttributes<HTMLSpanElement> {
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
  ...props
}: TextHighlighterProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const highlightRef = useRef<HTMLSpanElement>(null);

  const thicknessStyle = thicknessMap[thickness];
  const backgroundGradient = colorTo
    ? `linear-gradient(120deg, ${color} 0%, ${colorTo} 100%)`
    : color;

  useGSAP(() => {
    if (!highlightRef.current) return;

    // Initial state
    gsap.set(highlightRef.current, {
      scaleX: 0,
      transformOrigin: animationStyle === "draw" ? "left center" : "center center",
    });

    const anim = gsap.to(highlightRef.current, {
      scaleX: 1,
      duration: duration,
      delay: delay,
      ease: "power3.inOut",
      paused: animateOnView,
    });

    if (animateOnView && containerRef.current) {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top 85%", // Trigger when it enters viewport
        once: true,
        onEnter: () => anim.play(),
      });
    }

  }, { scope: containerRef, dependencies: [animationStyle, animateOnView, duration, delay] });

  return (
    <span
      ref={containerRef}
      className={cn("relative inline-block", className)}
      {...props}
    >
      <span
        ref={highlightRef}
        className="absolute left-0 w-full -z-10 rounded-sm"
        style={{
          ...thicknessStyle,
          background: backgroundGradient,
          willChange: "transform",
        }}
      />
      <span className="relative z-10">{children}</span>
    </span>
  );
}

// Pre-configured variations for convenience
export function YellowHighlighter(props: Omit<TextHighlighterProps, "color" | "colorTo">) {
  return (
    <TextHighlighter
      color="rgba(253, 224, 71, 0.8)" // yellow-300
      {...props}
    />
  );
}

export function PinkHighlighter(props: Omit<TextHighlighterProps, "color" | "colorTo">) {
  return (
    <TextHighlighter
      color="rgba(244, 114, 182, 0.6)" // pink-400
      colorTo="rgba(219, 39, 119, 0.6)" // pink-600
      {...props}
    />
  );
}

export function GreenHighlighter(props: Omit<TextHighlighterProps, "color" | "colorTo">) {
  return (
    <TextHighlighter
      color="rgba(74, 222, 128, 0.6)" // green-400
      {...props}
    />
  );
}

export function IonHighlighter(props: Omit<TextHighlighterProps, "color" | "colorTo">) {
  return (
    <TextHighlighter
      color="rgba(124, 107, 241, 0.8)" // ion-400
      colorTo="rgba(103, 86, 218, 0.8)" // ion-500
      {...props}
    />
  );
}
