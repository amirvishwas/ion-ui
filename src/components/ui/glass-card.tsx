"use client";

import React, { useRef, useState, useCallback } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  className?: string;
  bgImage?: string;
  size?: "sm" | "md" | "lg";
  customWidth?: number;
  variant?: "ios" | "2d";
  children?: React.ReactNode;
}

const sizeMap = {
  sm: { width: 200, height: 200 },
  md: { width: 280, height: 280 },
  lg: { width: 380, height: 380 }
};

function GlassCardIOS({ className, bgImage, size = "md", customWidth, children }: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const specularRef = useRef<HTMLDivElement>(null);
  const edgeGlowRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const currentSize = sizeMap[size];
  const finalWidth = customWidth ? customWidth * 100 : currentSize.width;
  const finalHeight = currentSize.height;

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) return;
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const normalX = x / rect.width;
    const normalY = y / rect.height;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;

    cardRef.current.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`;

    if (specularRef.current) {
      specularRef.current.style.background = `radial-gradient(
        ellipse 60% 50% at ${normalX * 100}% ${normalY * 100}%, 
        rgba(255, 255, 255, 0.15) 0%, 
        rgba(255, 255, 255, 0.04) 30%, 
        transparent 70%
      )`;
    }

    if (edgeGlowRef.current) {
      const angle = Math.atan2(normalY - 0.5, normalX - 0.5) * (180 / Math.PI) + 180;
      edgeGlowRef.current.style.background = `conic-gradient(
        from ${angle}deg, 
        rgba(255, 255, 255, 0.35) 0deg,
        rgba(255, 255, 255, 0.12) 40deg,
        transparent 120deg,
        transparent 240deg,
        rgba(255, 255, 255, 0.12) 320deg,
        rgba(255, 255, 255, 0.35) 360deg
      )`;
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = `perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    if (specularRef.current) {
      specularRef.current.style.background = `radial-gradient(
        ellipse 80% 50% at 50% 0%, 
        rgba(255, 255, 255, 0.1) 0%, 
        rgba(255, 255, 255, 0.02) 40%, 
        transparent 70%
      )`;
    }
    if (edgeGlowRef.current) {
      edgeGlowRef.current.style.background = `conic-gradient(
        from 180deg, 
        rgba(255, 255, 255, 0.2) 0deg,
        rgba(255, 255, 255, 0.06) 60deg,
        transparent 150deg,
        transparent 210deg,
        rgba(255, 255, 255, 0.06) 300deg,
        rgba(255, 255, 255, 0.2) 360deg
      )`;
    }
  }, []);

  return (
    <div className={cn("relative w-full h-full rounded-2xl overflow-hidden flex items-center justify-center", className)}
      style={{ background: "linear-gradient(145deg, #1a1a2e, #0d0d1a, #16213e)" }}
    >
      <div className="absolute inset-0 pointer-events-none">
        {bgImage ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={bgImage} alt="Background" className="w-full h-full object-cover" />
        ) : (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src="/coconut-leaf-bg.png" alt="Tropical Background" className="w-full h-full object-cover" />
        )}
      </div>

      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={() => setIsHovered(true)}
        className="relative z-10 flex flex-col items-center justify-center transition-transform duration-300 ease-out will-change-transform"
        style={{
          width: `${finalWidth}px`,
          height: `${finalHeight}px`,
          borderRadius: "24px",
          transformStyle: "preserve-3d",
        }}
      >
        {/* Edge glow border layer */}
        <div
          ref={edgeGlowRef}
          className="absolute -inset-[0.5px] rounded-[24px] pointer-events-none transition-all duration-300"
          style={{
            background: `conic-gradient(
              from 180deg, 
              rgba(255, 255, 255, 0.2) 0deg,
              rgba(255, 255, 255, 0.06) 60deg,
              transparent 150deg,
              transparent 210deg,
              rgba(255, 255, 255, 0.06) 300deg,
              rgba(255, 255, 255, 0.2) 360deg
            )`,
            mask: `linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)`,
            maskComposite: "xor",
            WebkitMaskComposite: "xor",
            padding: "1px",
          }}
        />

        {/* Main glass surface */}
        <div
          className="absolute inset-0 rounded-[24px] overflow-hidden"
          style={{
            background: "rgba(255, 255, 255, 0.005)",
            backdropFilter: "blur(8px) saturate(1.3) brightness(1.03)",
            WebkitBackdropFilter: "blur(8px) saturate(1.3) brightness(1.03)",
            boxShadow: `
              0 2px 16px rgba(0, 0, 0, 0.03),
              inset 0 0.5px 0 rgba(255, 255, 255, 0.06)
            `,
          }}
        />

        {/* Specular highlight layer — moves with mouse */}
        <div
          ref={specularRef}
          className="absolute inset-0 rounded-[24px] pointer-events-none transition-all duration-200 ease-out"
          style={{
            background: `radial-gradient(
              ellipse 80% 50% at 50% 0%, 
              rgba(255, 255, 255, 0.1) 0%, 
              rgba(255, 255, 255, 0.02) 40%, 
              transparent 70%
            )`,
          }}
        />

        {/* Inner refraction edge — top caustic line */}
        <div
          className="absolute top-0 left-[10%] right-[10%] h-[1px] rounded-full pointer-events-none"
          style={{
            background: "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.35), rgba(255, 255, 255, 0.2), transparent)",
            filter: "blur(0.5px)",
          }}
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center p-8 w-full h-full">
          {children}
        </div>
      </div>
    </div>
  );
}

function GlassCard2D({ className, bgImage, size = "md", customWidth, children }: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const currentSize = sizeMap[size];
  const finalWidth = customWidth ? customWidth * 100 : currentSize.width;
  const finalHeight = currentSize.height;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) return;
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -12; 
    const rotateY = ((x - centerX) / centerX) * 12;
    
    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg)`;
  };

  return (
    <div className={cn("relative w-full h-full rounded-2xl overflow-hidden bg-[#0f172a] flex items-center justify-center", className)}>
      <div className="absolute inset-0 pointer-events-none">
        {bgImage ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={bgImage} alt="Background" className="w-full h-full object-cover opacity-90" />
        ) : (
          <div className="relative w-full h-full flex items-center justify-center">
            <div className="absolute w-[180px] h-[180px] bg-fuchsia-600 rounded-full blur-2xl opacity-80 -translate-x-20 -translate-y-16" />
            <div className="absolute w-[220px] h-[220px] bg-blue-500 rounded-full blur-2xl opacity-80 translate-x-20 translate-y-12" />
          </div>
        )}
      </div>

      <div 
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative z-10 flex flex-col items-center justify-center p-8 text-white rounded-3xl transition-transform duration-200 ease-out"
        style={{
          width: `${finalWidth}px`,
          height: `${finalHeight}px`,
          background: "linear-gradient(135deg, rgba(234, 243, 255, 0.15), rgba(234, 243, 255, 0.05))",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid rgba(255, 255, 255, 0.15)",
          borderTop: "1px solid rgba(255, 255, 255, 0.35)",
          borderLeft: "1px solid rgba(255, 255, 255, 0.25)",
          boxShadow: "0 10px 40px -10px rgba(0,0,0,0.4), inset 0 0 20px rgba(255,255,255,0.08)"
        }}
      >
        {children}
      </div>
    </div>
  );
}

export function GlassCard(props: GlassCardProps) {
  if (props.variant === "2d") {
    return <GlassCard2D {...props} />;
  }
  return <GlassCardIOS {...props} />;
}
