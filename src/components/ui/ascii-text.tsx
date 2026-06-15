"use client";

import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface AsciiTextProps {
  /** The hidden text to reveal */
  text: string;
  /** Custom container class */
  className?: string;
  /** Number of rows in the binary matrix */
  rows?: number;
  /** Characters to use for the matrix */
  characters?: string;
  /** Whether to animate the matrix continuously */
  animate?: boolean;
}

export function AsciiText({
  text,
  className,
  rows = 11,
  characters = "01",
  animate = true,
  revealColor = "text-ion-400 drop-shadow-[0_0_10px_rgba(124,107,241,0.8)]",
}: AsciiTextProps & { revealColor?: string }) {
  const [matrix, setMatrix] = useState<string[]>([]);
  const [isHovered, setIsHovered] = useState(false);
  const [revealedIndices, setRevealedIndices] = useState<Set<number>>(new Set());
  
  const cols = Math.max(text.length + 40, 60);
  
  const textRow = Math.floor(rows / 2);
  const textCol = Math.floor((cols - text.length) / 2);

  useEffect(() => {
    const updateMatrix = () => {
      const newMatrix: string[] = [];
      for (let i = 0; i < rows; i++) {
        let rowStr = "";
        for (let j = 0; j < cols; j++) {
          rowStr += characters[Math.floor(Math.random() * characters.length)];
        }
        newMatrix.push(rowStr);
      }
      setMatrix(newMatrix);
    };

    updateMatrix();

    if (animate) {
      const interval = setInterval(updateMatrix, 50);
      return () => clearInterval(interval);
    }
  }, [rows, cols, characters, animate]);

  useEffect(() => {
    if (isHovered) {
      const interval = setInterval(() => {
        setRevealedIndices((prev) => {
          if (prev.size >= text.length) {
            clearInterval(interval);
            return prev;
          }
          const next = new Set(prev);
          next.add(prev.size);
          return next;
        });
      }, 40);
      return () => clearInterval(interval);
    } else {
      setRevealedIndices(new Set());
    }
  }, [isHovered, text.length]);

  return (
    <div 
      className={cn(
        "relative flex items-center justify-center overflow-hidden w-full", 
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={() => setIsHovered(true)}
      onTouchEnd={() => setIsHovered(false)}
    >
      <div className="font-mono leading-none tracking-[0.15em] sm:tracking-[0.2em] cursor-default select-none text-center transition-transform duration-500 hover:scale-105">
        {matrix.map((rowStr, i) => {
          if (i === textRow) {
            const pre = rowStr.substring(0, textCol);
            const post = rowStr.substring(textCol + text.length);
            
            return (
              <div key={i} className="flex justify-center whitespace-nowrap">
                <span className="text-muted-foreground/20">{pre}</span>
                <span className="flex">
                  {text.split("").map((char, j) => {
                    const isRevealed = revealedIndices.has(j);
                    const displayChar = char === " " 
                      ? " " 
                      : (isRevealed ? char : rowStr[textCol + j]);

                    return (
                      <span 
                        key={j} 
                        className={cn(
                          "transition-colors duration-100",
                          isRevealed && char !== " "
                            ? revealColor
                            : "text-muted-foreground/20"
                        )}
                      >
                        {displayChar}
                      </span>
                    );
                  })}
                </span>
                <span className="text-muted-foreground/20">{post}</span>
              </div>
            );
          }

          return (
            <div key={i} className="text-muted-foreground/20 whitespace-nowrap">
              {rowStr}
            </div>
          );
        })}
      </div>
    </div>
  );
}
