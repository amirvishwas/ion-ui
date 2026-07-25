"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

interface ProximityTextProps {
  text: string;
  className?: string;
}

export function ProximityText({ text, className }: ProximityTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const charsRef = useRef<(HTMLSpanElement | null)[]>([]);

  // Split text into characters
  const chars = text.split("");

  const { contextSafe } = useGSAP({ scope: containerRef });

  const handleMouseMove = contextSafe((e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;

    charsRef.current.forEach((char) => {
      if (!char) return;
      const rect = char.getBoundingClientRect();
      const charCenterX = rect.left + rect.width / 2;
      const charCenterY = rect.top + rect.height / 2;

      const MathDistance = Math.sqrt(
        Math.pow(clientX - charCenterX, 2) + Math.pow(clientY - charCenterY, 2)
      );

      // Distance threshold where the font weight starts changing
      const maxDistance = 250; 

      let weight = 100;
      let stretch = 1;
      let gap = 0;
      if (MathDistance < maxDistance) {
        // Map distance (0 -> maxDistance) to font weight (900 -> 100)
        const progress = 1 - MathDistance / maxDistance;
        weight = 100 + progress * 800;
        // Map distance to scaleX (stretch) (up to 1.8x)
        stretch = 1 + progress * 0.8;
        // Create gap between characters
        gap = progress * 12; // up to 12px margin on each side
      }

      gsap.to(char, {
        fontWeight: weight,
        scaleX: stretch,
        marginLeft: gap,
        marginRight: gap,
        duration: 0.3,
        ease: "power2.out",
        transformOrigin: "bottom center",
      });
    });
  });

  const handleMouseLeave = contextSafe(() => {
    gsap.to(charsRef.current, {
      fontWeight: 100,
      scaleX: 1,
      marginLeft: 0,
      marginRight: 0,
      duration: 0.5,
      ease: "power3.out",
    });
  });

  return (
    <div
      ref={containerRef}
      className={cn(
        "flex flex-nowrap whitespace-nowrap justify-center text-5xl md:text-7xl lg:text-8xl font-sans uppercase overflow-hidden text-center cursor-default",
        className
      )}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {chars.map((char, index) => (
        <span
          key={index}
          // @ts-ignore
          ref={(el) => (charsRef.current[index] = el)}
          className="inline-block transition-colors"
          style={{
            fontWeight: 100, // Initial state
          }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </div>
  );
}
