"use client";

import React, { useRef, useCallback } from "react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Color of the spotlight gradient */
  spotlightColor?: string;
  /** Radius of the spotlight gradient in pixels — defaults to 600 */
  spotlightRadius?: number;
}

export function SpotlightCard({
  children,
  className,
  spotlightColor = "rgba(124, 107, 241, 0.25)",
  spotlightRadius = 600,
  ...props
}: SpotlightCardProps) {
  const divRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  // Update CSS custom properties directly — zero re-renders on mouse move
  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) return;
      const el = overlayRef.current;
      if (!el) return;
      const rect = divRef.current!.getBoundingClientRect();
      el.style.setProperty("--x", `${e.clientX - rect.left}px`);
      el.style.setProperty("--y", `${e.clientY - rect.top}px`);
    },
    []
  );

  const handleMouseEnter = useCallback(() => {
    overlayRef.current?.style.setProperty("--opacity", "1");
  }, []);

  const handleMouseLeave = useCallback(() => {
    overlayRef.current?.style.setProperty("--opacity", "0");
  }, []);

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleMouseEnter}
      onBlur={handleMouseLeave}
      className={cn(
        "relative overflow-hidden rounded-xl border border-border/50 bg-card/40 p-8 transition-colors duration-500 hover:border-border hover:bg-card/60",
        className
      )}
      {...props}
    >
      <div
        ref={overlayRef}
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          "--x": "0px",
          "--y": "0px",
          "--opacity": "0",
          opacity: "var(--opacity)",
          background: `radial-gradient(${spotlightRadius}px circle at var(--x) var(--y), ${spotlightColor}, transparent 40%)`,
        } as React.CSSProperties}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
