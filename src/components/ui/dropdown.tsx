"use client";

import React, { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence, Variants } from "framer-motion";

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

  const variants: Record<string, Variants> = {
    scale: {
      hidden: { opacity: 0, scale: 0.9, y: -10 },
      visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 20 } },
      exit: { opacity: 0, scale: 0.9, y: -10, transition: { duration: 0.15 } }
    },
    slide: {
      hidden: { opacity: 0, y: -20 },
      visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 20 } },
      exit: { opacity: 0, y: -20, transition: { duration: 0.15 } }
    },
    perspective: {
      hidden: { opacity: 0, rotateX: -25, y: -10, perspective: 1000 },
      visible: { opacity: 1, rotateX: 0, y: 0, transition: { type: "spring", stiffness: 200, damping: 20 } },
      exit: { opacity: 0, rotateX: -25, y: -10, transition: { duration: 0.15 } }
    }
  };

  return (
    <div className="relative inline-block w-full max-w-[200px]" ref={dropdownRef}>
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between rounded-xl border border-border/50 bg-card/60 backdrop-blur-sm px-4 py-2.5 text-sm font-medium transition-colors hover:bg-card hover:border-border shadow-sm focus:outline-none focus:ring-2 focus:ring-ion-500/50"
      >
        <span>{triggerLabel}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, type: "spring", stiffness: 200, damping: 20 }}
        >
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </motion.div>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={variants[variant]}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="absolute left-0 top-[calc(100%+8px)] w-full min-w-[200px] rounded-xl border border-border/50 bg-card/80 backdrop-blur-md p-1.5 shadow-2xl z-50 origin-top overflow-hidden"
          >
            <div className="flex flex-col gap-1">
              {items.map((item, index) => (
                <motion.button
                  key={item.label}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => { item.onClick?.(); setIsOpen(false); }}
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm text-foreground/80 hover:bg-ion-500/10 hover:text-ion-400 transition-colors group"
                >
                  <span className="text-muted-foreground group-hover:text-ion-400 transition-colors">
                    {item.icon}
                  </span>
                  {item.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}