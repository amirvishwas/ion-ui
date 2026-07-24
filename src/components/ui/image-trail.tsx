"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

interface ImageTrailProps extends React.HTMLAttributes<HTMLDivElement> {
  images: string[];
  imageClassName?: string;
  distance?: number; // Distance cursor must move before a new image pops
  fadeOutDelay?: number; // How long before image fades out
  scaleStart?: number;
  scaleEnd?: number;
}

export function ImageTrail({
  images,
  className,
  imageClassName,
  distance = 60,
  fadeOutDelay = 0.4,
  scaleStart = 0.4,
  scaleEnd = 1.2,
  children,
  ...props
}: ImageTrailProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  imagesRef.current = []; // reset on render

  // Use a mutable ref for Z-index to avoid React re-renders in the mouse move loop
  const zIndexRef = useRef(10);
  
  // Track state in refs for performance inside GSAP listeners
  const state = useRef({
    currentIndex: 0,
    lastX: 0,
    lastY: 0,
  });

  useGSAP(() => {
    if (!containerRef.current || images.length === 0) return;
    
    const container = containerRef.current;
    const imgs = imagesRef.current.filter(Boolean) as HTMLImageElement[];
    if (imgs.length === 0) return;

    // Hide all images initially and center transform origin
    gsap.set(imgs, { opacity: 0, scale: 0, xPercent: -50, yPercent: -50 });

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const dx = x - state.current.lastX;
      const dy = y - state.current.lastY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      // Only spawn a new image if moved enough distance
      if (dist > distance) {
        state.current.lastX = x;
        state.current.lastY = y;
        
        const img = imgs[state.current.currentIndex];
        if (!img) return;

        // Reset the image tweens
        gsap.killTweensOf(img);
        
        // Bring to front
        zIndexRef.current += 1;
        img.style.zIndex = zIndexRef.current.toString();

        // Animate in
        gsap.fromTo(
          img,
          {
            x: x,
            y: y,
            scale: scaleStart,
            opacity: 1,
            rotation: gsap.utils.random(-25, 25),
          },
          {
            scale: scaleEnd,
            duration: 0.8,
            ease: "power3.out",
          }
        );

        // Fade out slightly delayed
        gsap.to(img, {
          opacity: 0,
          scale: scaleStart * 0.5,
          duration: 0.5,
          delay: fadeOutDelay,
          ease: "power2.inOut",
        });

        // Advance index
        state.current.currentIndex = (state.current.currentIndex + 1) % imgs.length;
      }
    };

    container.addEventListener("mousemove", handleMouseMove);
    return () => container.removeEventListener("mousemove", handleMouseMove);
  }, { scope: containerRef, dependencies: [images, distance, fadeOutDelay, scaleStart, scaleEnd] });

  return (
    <div 
      ref={containerRef} 
      className={cn("relative overflow-hidden w-full h-full", className)}
      {...props}
    >
      {images.map((src, i) => (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          key={i}
          ref={(el) => {
            if (el) imagesRef.current.push(el);
          }}
          src={src}
          alt={`trail-${i}`}
          className={cn(
            "pointer-events-none absolute top-0 left-0 w-32 h-44 object-cover rounded-xl shadow-xl will-change-transform",
            imageClassName
          )}
        />
      ))}
      <div className="relative z-0 pointer-events-none w-full h-full">
         {/* Render children below the image trail */}
         {children}
      </div>
    </div>
  );
}
