"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

interface KineticTextProps {
  text: string;
  className?: string;
  radius?: number; 
  force?: number;  
}

export function KineticText({
  text,
  className,
  radius = 120,
  force = 0.5,
}: KineticTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const charsRef = useRef<(HTMLSpanElement | null)[]>([]);
  charsRef.current = []; 

  useGSAP(() => {
    if (!containerRef.current) return;

    const chars = charsRef.current.filter(Boolean) as HTMLSpanElement[];
    if (chars.length === 0) return;

    const handleMouseMove = (e: MouseEvent) => {
      
      const mouseX = e.clientX;
      const mouseY = e.clientY;

      chars.forEach((char) => {
        const rect = char.getBoundingClientRect();
        
        const charX = rect.left + rect.width / 2;
        const charY = rect.top + rect.height / 2;

        const dx = mouseX - charX;
        const dy = mouseY - charY;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < radius) {
          
          const pushRatio = (radius - distance) / radius; 

          const pushX = -(dx / distance) * (pushRatio * radius * force);
          const pushY = -(dy / distance) * (pushRatio * radius * force);
          const rotateX = (dy / distance) * (pushRatio * 60); 
          const rotateY = -(dx / distance) * (pushRatio * 60);
          const z = pushRatio * 80; 
          const scale = 1 + (pushRatio * 0.3);

          gsap.to(char, {
            x: pushX,
            y: pushY,
            z: z,
            rotateX: rotateX,
            rotateY: rotateY,
            scale: scale,
            duration: 0.4,
            ease: "power2.out",
            overwrite: "auto",
          });
        } else {
          
          gsap.to(char, {
            x: 0,
            y: 0,
            z: 0,
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            duration: 0.8,
            ease: "power2.out",
            overwrite: "auto",
          });
        }
      });
    };

    const handleMouseLeave = () => {
      
      gsap.to(chars, {
        x: 0,
        y: 0,
        z: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        duration: 1.2,
        ease: "elastic.out(1, 0.3)",
        stagger: 0.01,
        overwrite: "auto",
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, { scope: containerRef });

  const words = text.split(" ");

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative inline-flex flex-wrap items-center justify-center cursor-default [perspective:800px]",
        className
      )}
    >
      {words.map((word, wordIdx) => (
        <span key={wordIdx} className="inline-flex whitespace-nowrap mr-[0.25em] last:mr-0">
          {word.split("").map((char, charIdx) => {
            return (
              <span
                key={charIdx}
                ref={(el) => {
                   if (el) charsRef.current.push(el);
                }}
                className="inline-block origin-center transform-gpu transition-colors hover:text-white text-white/80"
                style={{ willChange: "transform" }}
              >
                {char}
              </span>
            );
          })}
        </span>
      ))}
    </div>
  );
}
