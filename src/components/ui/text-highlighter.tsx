"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export interface TextHighlighterProps extends React.HTMLAttributes<HTMLSpanElement> {
  
  children: React.ReactNode;
  
  color?: string;
  
  colorTo?: string;
  
  duration?: number;
  
  delay?: number;
  
  thickness?: "sm" | "md" | "lg" | "full";
  
  animationStyle?: "draw" | "grow";
  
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
        start: "top 85%", 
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

export function YellowHighlighter(props: Omit<TextHighlighterProps, "color" | "colorTo">) {
  return (
    <TextHighlighter
      color="rgba(253, 224, 71, 0.8)" 
      {...props}
    />
  );
}

export function PinkHighlighter(props: Omit<TextHighlighterProps, "color" | "colorTo">) {
  return (
    <TextHighlighter
      color="rgba(244, 114, 182, 0.6)" 
      colorTo="rgba(219, 39, 119, 0.6)" 
      {...props}
    />
  );
}

export function GreenHighlighter(props: Omit<TextHighlighterProps, "color" | "colorTo">) {
  return (
    <TextHighlighter
      color="rgba(74, 222, 128, 0.6)" 
      {...props}
    />
  );
}

export function IonHighlighter(props: Omit<TextHighlighterProps, "color" | "colorTo">) {
  return (
    <TextHighlighter
      color="rgba(124, 107, 241, 0.8)" 
      colorTo="rgba(103, 86, 218, 0.8)" 
      {...props}
    />
  );
}
