"use client";

import React, { useRef, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassyTextProps {
  /** The text content to display */
  children: React.ReactNode;
  /** Additional class names */
  className?: string;
  /** Text size class — defaults to "text-5xl" */
  size?: string;
  /** Font weight class — defaults to "font-bold" */
  weight?: string;
  /** Maximum tilt angle in degrees — defaults to 12 */
  maxTilt?: number;
  /** Gloss gradient color — defaults to a white shimmer */
  glossColor?: string;
  /** Base text gradient from color */
  gradientFrom?: string;
  /** Base text gradient to color */
  gradientTo?: string;
  /** Whether to show a glass border outline */
  bordered?: boolean;
}

export function GlassyText({
  children,
  className,
  size = "text-5xl",
  weight = "font-bold",
  maxTilt = 12,
  glossColor = "rgba(255,255,255,0.9)",
  gradientFrom = "from-ion-300",
  gradientTo = "to-ion-600",
  bordered = false,
}: GlassyTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [glossPosition, setGlossPosition] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  // Smooth spring-driven tilt values
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRotateX = useSpring(rotateX, { stiffness: 300, damping: 20, mass: 0.5 });
  const springRotateY = useSpring(rotateY, { stiffness: 300, damping: 20, mass: 0.5 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) return;
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      // Normalized position from -1 to 1
      const normalX = (e.clientX - centerX) / (rect.width / 2);
      const normalY = (e.clientY - centerY) / (rect.height / 2);

      // Tilt: rotateX is inverted so tilting "towards" cursor feels natural
      rotateX.set(-normalY * maxTilt);
      rotateY.set(normalX * maxTilt);

      // Gloss follows cursor as a percentage
      const percentX = ((e.clientX - rect.left) / rect.width) * 100;
      const percentY = ((e.clientY - rect.top) / rect.height) * 100;
      setGlossPosition({ x: percentX, y: percentY });
    },
    [maxTilt, rotateX, rotateY]
  );

  const handleMouseEnter = () => setIsHovered(true);

  const handleMouseLeave = () => {
    setIsHovered(false);
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: springRotateX,
        rotateY: springRotateY,
        transformPerspective: 800,
        transformStyle: "preserve-3d",
      }}
      className={cn("relative inline-block cursor-default select-none", className)}
    >
      {/* Base gradient text */}
      <span
        className={cn(
          size,
          weight,
          "bg-gradient-to-br bg-clip-text text-transparent transition-all duration-300",
          gradientFrom,
          gradientTo,
          bordered && "drop-shadow-[0_0_15px_rgba(124,107,241,0.3)]"
        )}
      >
        {children}
      </span>

      {/* Glass shine overlay — clips to the text shape */}
      <span
        aria-hidden
        className={cn(
          size,
          weight,
          "pointer-events-none absolute inset-0 bg-clip-text text-transparent transition-opacity duration-500",
          isHovered ? "opacity-100" : "opacity-0"
        )}
        style={{
          backgroundImage: `radial-gradient(circle at ${glossPosition.x}% ${glossPosition.y}%, ${glossColor} 0%, transparent 55%)`,
        }}
      >
        {children}
      </span>

      {/* Shimmer sweep line */}
      <span
        aria-hidden
        className={cn(
          size,
          weight,
          "pointer-events-none absolute inset-0 bg-clip-text text-transparent transition-opacity duration-300",
          isHovered ? "opacity-70" : "opacity-0"
        )}
        style={{
          backgroundImage: `linear-gradient(
            105deg,
            transparent ${glossPosition.x - 15}%,
            ${glossColor} ${glossPosition.x - 2}%,
            ${glossColor} ${glossPosition.x + 2}%,
            transparent ${glossPosition.x + 15}%
          )`,
        }}
      >
        {children}
      </span>

      {/* Optional glass border outline */}
      {bordered && (
        <span
          aria-hidden
          className={cn(
            size,
            weight,
            "pointer-events-none absolute inset-0 transition-opacity duration-500",
            isHovered ? "opacity-60" : "opacity-0"
          )}
          style={{
            WebkitTextStroke: "1px rgba(255,255,255,0.25)",
            color: "transparent",
          }}
        >
          {children}
        </span>
      )}
    </motion.div>
  );
}
