"use client";

import React, { useEffect, useRef, useCallback } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface CustomCursorProps {
  /** Primary accent color — defaults to ion purple */
  accentColor?: string;
  /** Whether to hide the default cursor globally — defaults to true */
  hideDefault?: boolean;
  /** Additional className */
  className?: string;
}

export function CustomCursor({
  accentColor = "#7c6bf1",
  hideDefault = true,
  className,
}: CustomCursorProps) {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Core position — tight follow
  const coreX = useSpring(mouseX, { stiffness: 600, damping: 30, mass: 0.05 });
  const coreY = useSpring(mouseY, { stiffness: 600, damping: 30, mass: 0.05 });

  // Glow trail — softer follow for trailing feel
  const glowX = useSpring(mouseX, { stiffness: 120, damping: 18, mass: 0.3 });
  const glowY = useSpring(mouseY, { stiffness: 120, damping: 18, mass: 0.3 });

  // Hover state drives scale + rotation speed
  const hoverProgress = useMotionValue(0);
  const springHover = useSpring(hoverProgress, { stiffness: 300, damping: 22 });

  // Derived transforms
  const crosshairSize = useTransform(springHover, [0, 1], [18, 30]);
  const glowOpacity = useTransform(springHover, [0, 1], [0.25, 0.6]);
  const glowSize = useTransform(springHover, [0, 1], [24, 50]);
  const coreOpacity = useTransform(springHover, [0, 1], [0.9, 0.4]);

  // Click state
  const clickScale = useMotionValue(1);
  const springClick = useSpring(clickScale, { stiffness: 500, damping: 20 });

  const containerRef = useRef<HTMLDivElement>(null);
  const isVisible = useRef(false);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible.current && containerRef.current) {
        containerRef.current.style.opacity = "1";
        isVisible.current = true;
      }
    },
    [mouseX, mouseY]
  );

  const handleMouseLeave = useCallback(() => {
    if (containerRef.current) {
      containerRef.current.style.opacity = "0";
      isVisible.current = false;
    }
  }, []);

  const handleMouseEnter = useCallback(() => {
    if (containerRef.current) {
      containerRef.current.style.opacity = "1";
      isVisible.current = true;
    }
  }, []);

  useEffect(() => {
    if (hideDefault) {
      const style = document.createElement("style");
      style.id = "custom-cursor-hide";
      style.textContent = `*, *::before, *::after { cursor: none !important; }`;
      document.head.appendChild(style);
      return () => {
        document.getElementById("custom-cursor-hide")?.remove();
      };
    }
  }, [hideDefault]);

  useEffect(() => {
    const interactiveSelector = "a, button, [role='button'], input, textarea, select, label, [data-cursor-hover]";

    const handlePointerOver = (e: Event) => {
      if ((e.target as HTMLElement).closest(interactiveSelector)) {
        hoverProgress.set(1);
      }
    };
    const handlePointerOut = (e: Event) => {
      if ((e.target as HTMLElement).closest(interactiveSelector)) {
        hoverProgress.set(0);
      }
    };
    const handleMouseDown = () => clickScale.set(0.7);
    const handleMouseUp = () => clickScale.set(1);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("pointerover", handlePointerOver, { passive: true });
    document.addEventListener("pointerout", handlePointerOut, { passive: true });
    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("pointerover", handlePointerOver);
      document.removeEventListener("pointerout", handlePointerOut);
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [handleMouseMove, handleMouseLeave, handleMouseEnter, hoverProgress, clickScale]);

  if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className={cn("pointer-events-none fixed inset-0 z-[9999] opacity-0 transition-opacity duration-300", className)}
    >
      {/* Trailing glow — soft radial blur that follows loosely */}
      <motion.div
        className="absolute rounded-full"
        style={{
          x: glowX,
          y: glowY,
          translateX: "-50%",
          translateY: "-50%",
          width: glowSize,
          height: glowSize,
          background: `radial-gradient(circle, ${accentColor} 0%, transparent 70%)`,
          opacity: glowOpacity,
          scale: springClick,
          filter: "blur(8px)",
          willChange: "transform, opacity",
        }}
      />

      {/* Center dot — small sharp point */}
      <motion.div
        className="absolute rounded-full"
        style={{
          x: coreX,
          y: coreY,
          translateX: "-50%",
          translateY: "-50%",
          width: 4,
          height: 4,
          backgroundColor: "#fff",
          opacity: coreOpacity,
          scale: springClick,
          boxShadow: `0 0 6px 1px ${accentColor}`,
          willChange: "transform",
        }}
      />

      {/* Crosshair wrapper — optimized to track coreX/Y on a single element */}
      <motion.div
        className="absolute"
        style={{
          x: coreX,
          y: coreY,
          translateX: "-50%",
          translateY: "-50%",
          width: crosshairSize,
          height: crosshairSize,
          scale: springClick,
          willChange: "transform",
        }}
      >
        {/* Crosshair lines — 4 dashes that expand on hover */}
        {[0, 90, 180, 270].map((angle) => (
          <motion.div
            key={angle}
            className="absolute"
            style={{
              width: "1px",
              height: useTransform(springHover, [0, 1], [5, 8]),
              backgroundColor: "#fff",
              opacity: useTransform(springHover, [0, 1], [0.5, 0.8]),
              left: "50%",
              top: useTransform(springHover, [0, 1], ["15%", "5%"]),
              translateX: "-50%",
              rotate: `${angle}deg`,
              transformOrigin: `50% ${angle === 0 || angle === 180 ? "200%" : "200%"}`,
              willChange: "transform",
            }}
          />
        ))}
      </motion.div>
    </div>
  );
}

/* ──────────────────────────────────────────────
 * Circle Cursor — classic dot + ring style
 * ────────────────────────────────────────────── */

interface CircleCursorProps {
  /** Color of the cursor dot */
  color?: string;
  /** Color of the trailing ring */
  ringColor?: string;
  /** Size of the inner dot in pixels — defaults to 8 */
  dotSize?: number;
  /** Size of the outer ring in pixels — defaults to 36 */
  ringSize?: number;
  /** Border width of the ring in pixels — defaults to 1.5 */
  ringBorderWidth?: number;
  /** Whether to hide the default cursor globally — defaults to true */
  hideDefault?: boolean;
  /** Spring stiffness for the dot (higher = snappier) — defaults to 500 */
  dotStiffness?: number;
  /** Spring damping for the dot — defaults to 28 */
  dotDamping?: number;
  /** Spring stiffness for the ring (lower = more trailing) — defaults to 150 */
  ringStiffness?: number;
  /** Spring damping for the ring — defaults to 20 */
  ringDamping?: number;
  /** Scale factor when hovering interactive elements — defaults to 2.5 */
  hoverScale?: number;
  /** Mix-blend-mode for the cursor — defaults to "difference" */
  blendMode?: "difference" | "normal" | "exclusion" | "overlay" | "screen";
  /** Additional className for the cursor container */
  className?: string;
}

export function CircleCursor({
  color = "#ffffff",
  ringColor,
  dotSize = 8,
  ringSize = 36,
  ringBorderWidth = 1.5,
  hideDefault = true,
  dotStiffness = 500,
  dotDamping = 28,
  ringStiffness = 150,
  ringDamping = 20,
  hoverScale = 2.5,
  blendMode = "difference",
  className,
}: CircleCursorProps) {
  const resolvedRingColor = ringColor ?? color;

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Dot follows closely with stiff spring
  const dotX = useSpring(mouseX, { stiffness: dotStiffness, damping: dotDamping, mass: 0.1 });
  const dotY = useSpring(mouseY, { stiffness: dotStiffness, damping: dotDamping, mass: 0.1 });

  // Ring trails behind with softer spring
  const ringX = useSpring(mouseX, { stiffness: ringStiffness, damping: ringDamping, mass: 0.2 });
  const ringY = useSpring(mouseY, { stiffness: ringStiffness, damping: ringDamping, mass: 0.2 });

  // Scale springs for hover effects
  const dotScale = useMotionValue(1);
  const ringScale = useMotionValue(1);
  const springDotScale = useSpring(dotScale, { stiffness: 400, damping: 25 });
  const springRingScale = useSpring(ringScale, { stiffness: 300, damping: 22 });

  // Opacity for dot (hide on hover)
  const dotOpacity = useMotionValue(1);
  const springDotOpacity = useSpring(dotOpacity, { stiffness: 400, damping: 30 });

  const isVisible = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      if (!isVisible.current && containerRef.current) {
        containerRef.current.style.opacity = "1";
        isVisible.current = true;
      }
    },
    [mouseX, mouseY]
  );

  const handleMouseLeave = useCallback(() => {
    if (containerRef.current) {
      containerRef.current.style.opacity = "0";
      isVisible.current = false;
    }
  }, []);

  const handleMouseEnter = useCallback(() => {
    if (containerRef.current) {
      containerRef.current.style.opacity = "1";
      isVisible.current = true;
    }
  }, []);

  useEffect(() => {
    if (hideDefault) {
      const style = document.createElement("style");
      style.id = "circle-cursor-hide";
      style.textContent = `
        *, *::before, *::after {
          cursor: none !important;
        }
      `;
      document.head.appendChild(style);
      return () => {
        document.getElementById("circle-cursor-hide")?.remove();
      };
    }
  }, [hideDefault]);

  useEffect(() => {
    const interactiveSelector = "a, button, [role='button'], input, textarea, select, label, [data-cursor-hover]";

    const handlePointerOver = (e: Event) => {
      const target = e.target as HTMLElement;
      if (target.closest(interactiveSelector)) {
        dotScale.set(0.5);
        ringScale.set(hoverScale);
        dotOpacity.set(0);
      }
    };

    const handlePointerOut = (e: Event) => {
      const target = e.target as HTMLElement;
      if (target.closest(interactiveSelector)) {
        dotScale.set(1);
        ringScale.set(1);
        dotOpacity.set(1);
      }
    };

    const handleMouseDown = () => {
      dotScale.set(0.8);
      ringScale.set(0.85);
    };

    const handleMouseUp = () => {
      dotScale.set(1);
      ringScale.set(1);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("pointerover", handlePointerOver, { passive: true });
    document.addEventListener("pointerout", handlePointerOut, { passive: true });
    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("pointerover", handlePointerOver);
      document.removeEventListener("pointerout", handlePointerOut);
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [
    handleMouseMove,
    handleMouseLeave,
    handleMouseEnter,
    dotScale,
    ringScale,
    dotOpacity,
    hoverScale,
  ]);

  if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className={cn("pointer-events-none fixed inset-0 z-[9999] opacity-0 transition-opacity duration-300", className)}
      style={{ mixBlendMode: blendMode }}
    >
      {/* Inner dot — follows cursor closely */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: dotSize,
          height: dotSize,
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
          scale: springDotScale,
          opacity: springDotOpacity,
          backgroundColor: color,
          willChange: "transform",
        }}
      />

      {/* Outer ring — trails behind with elastic follow */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: ringSize,
          height: ringSize,
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          scale: springRingScale,
          border: `${ringBorderWidth}px solid ${resolvedRingColor}`,
          willChange: "transform",
        }}
      />
    </div>
  );
}
