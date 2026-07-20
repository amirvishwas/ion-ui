"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

interface BlurRevealTextProps {
  text: string;
  className?: string;
  delay?: number;
  wordDelay?: number;
}

export function BlurRevealText({ text, className, delay = 0, wordDelay = 0.04 }: BlurRevealTextProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const words = text.split(" ");

  return (
    <div ref={ref} className={cn("", className)}>
      <motion.div
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: wordDelay, delayChildren: delay },
          },
        }}
      >
        {words.map((word, i) => (
          <motion.span
            key={i}
            variants={{
              hidden: { opacity: 0, filter: "blur(12px)", y: 15 },
              visible: { 
                opacity: 1, 
                filter: "blur(0px)", 
                y: 0,
                transition: { duration: 0.6, ease: [0.2, 0.65, 0.3, 0.9] }
              },
            }}
            className="inline-block mr-[0.25em]"
          >
            {word}
          </motion.span>
        ))}
      </motion.div>
    </div>
  );
}
