"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function LogoMarquee({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex overflow-hidden whitespace-nowrap relative w-full", className)}>
      {/* We duplicate the children and animate to -50% to create a seamless infinite loop.
        The gap is applied inside the flex container, and we add padding right to match the gap. */}
      <motion.div
        initial={{ x: "0%" }}
        animate={{ x: "-50%" }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 35,
        }}
        className="flex min-w-max shrink-0 items-center gap-24 pr-24"
      >
        {children}
        {children}
      </motion.div>
    </div>
  );
}
