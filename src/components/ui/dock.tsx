"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

export interface DockProps {
  items: {
    icon: React.ReactNode;
    label: string;
    onClick?: () => void;
  }[];
  className?: string;
  itemClassName?: string;
}

export function Dock({ items, className, itemClassName }: DockProps) {
  const mouseX = useMotionValue(Infinity);

  return (
    <motion.div
      onMouseMove={(e) => {
        if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) return;
        mouseX.set(e.pageX);
      }}
      onMouseLeave={() => {
        if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) return;
        mouseX.set(Infinity);
      }}
      className={cn(
        "mx-auto flex h-[72px] items-end gap-3 rounded-[32px] bg-[#0a0a0b]/80 border border-white/[0.08] px-4 pb-3 backdrop-blur-xl shadow-2xl shadow-black/50 ring-1 ring-white/[0.02]",
        className
      )}
    >
      {items.map((item, i) => (
        <DockIcon 
          mouseX={mouseX} 
          key={i} 
          icon={item.icon}
          label={item.label}
          onClick={item.onClick}
          className={itemClassName} 
        />
      ))}
    </motion.div>
  );
}

function DockIcon({
  mouseX,
  icon,
  label,
  onClick,
  className,
}: {
  mouseX: any;
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const distance = useTransform(mouseX, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  // More dramatic scale effect
  const widthSync = useTransform(distance, [-150, 0, 150], [48, 86, 48]);
  const width = useSpring(widthSync, { mass: 0.1, stiffness: 150, damping: 12 });

  const iconScaleSync = useTransform(distance, [-150, 0, 150], [1, 1.5, 1]);
  const iconScale = useSpring(iconScaleSync, { mass: 0.1, stiffness: 150, damping: 12 });

  // Floating up effect on hover
  const ySync = useTransform(distance, [-150, 0, 150], [0, -8, 0]);
  const y = useSpring(ySync, { mass: 0.1, stiffness: 150, damping: 12 });

  return (
    <motion.div
      ref={ref}
      style={{ width, height: width, y }}
      onClick={onClick}
      className={cn(
        "cursor-pointer rounded-[20px] bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.06] flex items-center justify-center relative group overflow-visible transition-colors shadow-sm",
        className
      )}
    >
      <span className="sr-only">{label}</span>
      <motion.div 
        className="text-white/80 group-hover:text-white flex items-center justify-center transition-colors"
        style={{ scale: iconScale }}
      >
        {icon}
      </motion.div>
      <div className="absolute -top-12 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 px-3 py-1.5 bg-black/80 backdrop-blur-md text-white/90 text-xs rounded-xl border border-white/10 whitespace-nowrap pointer-events-none shadow-xl transform translate-y-2 group-hover:translate-y-0">
        {label}
      </div>
    </motion.div>
  );
}
