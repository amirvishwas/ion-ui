"use client";

import React, { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

export interface DropdownItem {
  label: string;
  icon?: React.ReactNode;
  onClick?: () => void;
}

export interface AnimatedDropdownProps {
  triggerLabel: string;
  items: DropdownItem[];
  variant?: "scale" | "slide" | "perspective";
}

export function AnimatedDropdown({ triggerLabel, items, variant = "scale" }: AnimatedDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const animationStyles = {
    scale: isOpen 
      ? "visible scale-100 opacity-100" 
      : "invisible scale-90 opacity-0",
    slide: isOpen 
      ? "visible translate-y-0 opacity-100" 
      : "invisible -translate-y-4 opacity-0",
    perspective: isOpen 
      ? "visible rotate-x-0 opacity-100" 
      : "invisible rotate-x-[-20deg] opacity-0",
  };

  return (
    <div className="relative inline-block w-full max-w-[200px]" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium transition-all hover:bg-accent focus:outline-none focus:ring-2 focus:ring-primary"
      >
        <span>{triggerLabel}</span>
        <ChevronDown className={cn("h-4 w-4 transition-transform duration-300", isOpen && "rotate-180")} />
      </button>

      <div
        className={cn(
          "absolute left-0 top-full mt-2 w-full min-w-[200px] rounded-lg border border-border bg-popover p-1 shadow-xl z-50 transition-all duration-300 ease-out transform",
          animationStyles[variant],
          variant === "perspective" && "origin-top [perspective:1000px] [transform-style:preserve-3d]"
        )}
      >
        <div className="flex flex-col gap-0.5">
          {items.map((item) => (
            <button
              key={item.label}
              onClick={() => { item.onClick?.(); setIsOpen(false); }}
              className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-popover-foreground hover:bg-accent transition-colors"
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}