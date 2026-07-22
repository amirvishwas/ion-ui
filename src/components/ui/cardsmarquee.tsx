"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const SUPERHEROES_ROW_1 = [
  "https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?q=80&w=600&auto=format&fit=crop", 
  "https://images.unsplash.com/photo-1531259683007-016a7b628fc3?q=80&w=600&auto=format&fit=crop", 
  "https://images.unsplash.com/photo-1608889825103-eb5ed706fc64?q=80&w=600&auto=format&fit=crop", 
  "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?q=80&w=600&auto=format&fit=crop", 
  "https://images.unsplash.com/photo-1569003339405-ea396a5a8a90?q=80&w=600&auto=format&fit=crop", 
  "https://images.unsplash.com/photo-1635863138275-d9b33299680b?q=80&w=600&auto=format&fit=crop", 
];

const SUPERHEROES_ROW_2 = [
  "https://images.unsplash.com/photo-1559533139-d61ea24a21d1?q=80&w=600&auto=format&fit=crop", 
  "https://images.unsplash.com/photo-1601645191163-3fc0d5d64e35?q=80&w=600&auto=format&fit=crop", 
  "https://images.unsplash.com/photo-1618519764620-7403abdbdfe9?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1534385842125-8c9a511524d5?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1588497859490-85d1c1705d6c?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1620336655055-088d06e36bf0?q=80&w=600&auto=format&fit=crop",
];

const ROW_1 = [...SUPERHEROES_ROW_1, ...SUPERHEROES_ROW_1, ...SUPERHEROES_ROW_1];
const ROW_2 = [...SUPERHEROES_ROW_2, ...SUPERHEROES_ROW_2, ...SUPERHEROES_ROW_2];

export function TiltedMarquee() {
  const containerRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!row1Ref.current || !row2Ref.current || !wrapperRef.current) return;

    // Base speed animations
    const tween1 = gsap.to(row1Ref.current, {
      xPercent: -50,
      ease: "none",
      duration: 40,
      repeat: -1,
    });

    const tween2 = gsap.fromTo(row2Ref.current, {
      xPercent: -50,
    }, {
      xPercent: 0,
      ease: "none",
      duration: 40,
      repeat: -1,
    });

    // Hover Interaction: smoothly pause the tweens
    const handleMouseEnter = () => {
      gsap.to([tween1, tween2], { timeScale: 0, duration: 0.8, ease: "power2.out", overwrite: true });
    };
    const handleMouseLeave = () => {
      gsap.to([tween1, tween2], { timeScale: 1, duration: 0.8, ease: "power2.out", overwrite: true });
    };

    containerRef.current?.addEventListener("mouseenter", handleMouseEnter);
    containerRef.current?.addEventListener("mouseleave", handleMouseLeave);

    // Scroll Velocity Physics Engine
    let proxy = { skew: 0 };
    const skewSetter = gsap.quickSetter(wrapperRef.current, "skewY", "deg");
    const clamp = gsap.utils.clamp(-8, 8);

    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        const velocity = self.getVelocity();
        
        // Calculate skew based on scroll velocity
        let skew = clamp(velocity / -150);
        if (Math.abs(skew) > Math.abs(proxy.skew)) {
          proxy.skew = skew;
          gsap.to(proxy, {
            skew: 0,
            duration: 1.2,
            ease: "elastic.out(1, 0.4)",
            overwrite: true,
            onUpdate: () => skewSetter(proxy.skew),
          });
        }

        // Adjust timeScale based on velocity (ignoring micro-movements)
        if (Math.abs(velocity) > 50) {
          const speedMultiplier = 1 + Math.abs(velocity / 300);
          gsap.to([tween1, tween2], {
            timeScale: speedMultiplier,
            duration: 0.3,
            ease: "power1.out",
            overwrite: true,
          });
          
          // Return to normal speed
          gsap.to([tween1, tween2], {
            timeScale: 1,
            duration: 1.5,
            delay: 0.2,
            ease: "power3.out",
            overwrite: "auto",
          });
        }
      },
    });

    return () => {
      containerRef.current?.removeEventListener("mouseenter", handleMouseEnter);
      containerRef.current?.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#09090b]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.15)_0%,transparent_50%)]" />

      <div ref={wrapperRef} className="flex w-[150vw] -translate-x-[25vw] flex-col gap-4 sm:gap-6 -rotate-6 scale-110 will-change-transform">
        
        <div ref={row1Ref} className="flex w-max">
          {[...ROW_1, ...ROW_1].map((src, i) => (
            <div key={`row1-${i}`} className="pr-4 sm:pr-6">
              <div className="group relative h-[280px] w-[200px] sm:h-[360px] sm:w-[260px] flex-shrink-0 cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-zinc-900 shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:scale-105 hover:border-white/30 hover:shadow-[0_0_40px_rgba(139,92,246,0.3)]">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300 z-10" />
                <Image 
                  src={src} 
                  alt="Superhero" 
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
            </div>
          ))}
        </div>

        <div ref={row2Ref} className="flex w-max">
          {[...ROW_2, ...ROW_2].map((src, i) => (
            <div key={`row2-${i}`} className="pr-4 sm:pr-6">
              <div className="group relative h-[280px] w-[200px] sm:h-[360px] sm:w-[260px] flex-shrink-0 cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-zinc-900 shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:scale-105 hover:border-white/30 hover:shadow-[0_0_40px_rgba(139,92,246,0.3)]">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300 z-10" />
                <Image 
                  src={src} 
                  alt="Superhero" 
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}