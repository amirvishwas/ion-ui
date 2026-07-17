"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface BentoGridProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  variant?: "glass" | "neo-brutalism" | "solid";
}

export function BentoGrid({ children, className, variant = "glass", ...props }: BentoGridProps) {
  return (
    <div
      className={cn(
        "grid gap-4 w-full auto-rows-[minmax(180px,_1fr)] grid-cols-1 md:grid-cols-3 lg:grid-cols-4",
        className
      )}
      {...props}
    >
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child, { variant } as any);
        }
        return child;
      })}
    </div>
  );
}

interface BentoCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  index?: number;
  variant?: "glass" | "neo-brutalism" | "solid";
}

export function BentoCard({
  children,
  className,
  index = 0,
  variant = "glass",
  ...props
}: BentoCardProps) {
  
  if (variant === "neo-brutalism") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
        className={cn(
          "group relative overflow-hidden rounded-xl",
          "border-[3px] border-black dark:border-white",
          "bg-white dark:bg-zinc-950 text-black dark:text-white",
          "transition-all duration-200 ease-out",
          "hover:-translate-y-1 hover:-translate-x-1",
          "shadow-[4px_4px_0_0_#000] dark:shadow-[4px_4px_0_0_#fff]",
          "hover:shadow-[8px_8px_0_0_#000] dark:hover:shadow-[8px_8px_0_0_#fff]",
          className
        )}
        {...props}
      >
        <div className="relative z-10 flex flex-col h-full p-6">
          {children}
        </div>
      </motion.div>
    );
  }

  if (variant === "solid") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
        className={cn(
          "group relative overflow-hidden rounded-2xl",
          "bg-white dark:bg-zinc-900 border border-black/5 dark:border-white/5",
          "transition-all duration-200 ease-out",
          "hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-black/40",
          className
        )}
        {...props}
      >
        <div className="relative z-10 flex flex-col h-full p-6">
          {children}
        </div>
      </motion.div>
    );
  }

  // Default Glass Variant
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      className={cn(
        "group relative overflow-hidden rounded-2xl",
        "border border-white/[0.08] dark:border-white/[0.08]",
        "bg-gradient-to-br from-white/[0.04] to-white/[0.01]",
        "dark:from-white/[0.04] dark:to-white/[0.01]",
        "backdrop-blur-sm",
        "transition-all duration-500 ease-out",
        "hover:border-white/[0.15] hover:shadow-lg hover:shadow-ion-500/5",
        "hover:bg-gradient-to-br hover:from-white/[0.06] hover:to-white/[0.02]",
        className
      )}
      {...props}
    >
      {/* Hover glow effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
        <div className="absolute -top-24 -right-24 w-48 h-48 rounded-full bg-ion-500/10 blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full p-6">
        {children}
      </div>
    </motion.div>
  );
}
