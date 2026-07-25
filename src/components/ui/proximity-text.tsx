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

      const maxDistance = 150; 

      let weight = 100;
      let width = 100;
      
      if (MathDistance < maxDistance) {
        const progress = 1 - MathDistance / maxDistance;
        weight = 100 + progress * 800;
        width = 100 + progress * 50;
      }

      gsap.to(char, {
        fontVariationSettings: `"wght" ${weight}, "wdth" ${width}`,
        duration: 0.4,
        ease: "power2.out",
      });
    });
  });

  const handleMouseLeave = contextSafe(() => {
    gsap.to(charsRef.current, {
      fontVariationSettings: `"wght" 100, "wdth" 100`,
      duration: 0.6,
      ease: "power3.out",
    });
  });

  return (
    <div
      ref={containerRef}
      className={cn(
        "flex flex-nowrap whitespace-nowrap justify-center gap-5 text-4xl md:text-6xl lg:text-7xl uppercase overflow-hidden text-center cursor-default",
        className
      )}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ fontFamily: "'Roboto Flex', sans-serif" }}
    >
      {chars.map((char, index) => (
        <span
          key={index}
          ref={(el) => {
            charsRef.current[index] = el;
          }}
          className="inline-block transition-colors"
          style={{
            fontVariationSettings: `"wght" 100, "wdth" 100`,
          }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </div>
  );
}
