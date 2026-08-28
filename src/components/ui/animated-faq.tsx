"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FAQItem {
  question: string;
  answer: string | React.ReactNode;
}

export function AnimatedFAQ({
  items,
  className,
}: {
  items: FAQItem[];
  className?: string;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <div className={cn("w-full max-w-3xl mx-auto flex flex-col gap-4", className)}>
      {items.map((item, index) => {
        const isActive = activeIndex === index;
        return (
          <motion.div
            key={index}
            className={cn(
              "relative overflow-hidden rounded-2xl border backdrop-blur-md transition-colors duration-300",
              isActive 
                ? "border-ion-500/30 bg-ion-500/5 shadow-[0_0_30px_-5px_rgba(124,107,241,0.15)]" 
                : "border-border/40 bg-card/20 hover:border-border/80 hover:bg-card/40"
            )}
          >
            <button
              onClick={() => setActiveIndex(isActive ? null : index)}
              className="flex w-full items-center justify-between px-6 py-5 text-left"
            >
              <div className="flex items-center gap-4">
                <div
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-all duration-300",
                    isActive 
                      ? "bg-gradient-to-br from-ion-400 to-ion-600 text-white shadow-md shadow-ion-500/20" 
                      : "bg-card text-muted-foreground"
                  )}
                >
                  <Sparkles className="h-4 w-4" />
                </div>
                <span className={cn(
                  "font-display font-medium text-[1.1rem] transition-colors duration-300",
                  isActive ? "text-foreground" : "text-foreground/80"
                )}>
                  {item.question}
                </span>
              </div>
              
              <motion.div
                animate={{ rotate: isActive ? 180 : 0 }}
                transition={{ type: "spring", damping: 20, stiffness: 200 }}
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300",
                  isActive ? "bg-ion-500/10 text-ion-500" : "bg-transparent text-muted-foreground"
                )}
              >
                <ChevronDown className="h-5 w-5" />
              </motion.div>
            </button>
            <AnimatePresence initial={false}>
              {isActive && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ type: "spring", duration: 0.4, bounce: 0 }}
                >
                  <div className="px-6 pb-6 pt-0 sm:pl-[4.75rem]">
                    <div className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                      {item.answer}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}
