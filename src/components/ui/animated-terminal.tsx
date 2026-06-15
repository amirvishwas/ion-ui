"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Copy, Check } from "lucide-react";

export interface TerminalLine {
  text: string;
  isCommand?: boolean;
  delay?: number;
  typingSpeed?: number;
  className?: string;
}

interface AnimatedTerminalProps {
  lines: TerminalLine[];
  title?: string;
  className?: string;
  restartOnClick?: boolean;
  prompt?: string;
  promptClassName?: string;
}

export function AnimatedTerminal({
  lines,
  title = "bash",
  className,
  restartOnClick = true,
  prompt = "$",
  promptClassName = "text-ion-400",
}: AnimatedTerminalProps) {
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [copied, setCopied] = useState(false);
  const [key, setKey] = useState(0);

  const handleRestart = () => {
    if (!restartOnClick) return;
    setCurrentLineIndex(0);
    setCurrentCharIndex(0);
    setIsTyping(false);
    setKey((prev) => prev + 1);
  };

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    const textToCopy = lines
      .filter((line) => line.isCommand)
      .map((line) => line.text)
      .join("\n");
    
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    if (currentLineIndex >= lines.length) return;

    const currentLine = lines[currentLineIndex];

    if (currentLine.isCommand) {
      if (!isTyping) {
        const delayTimeout = setTimeout(() => {
          setIsTyping(true);
        }, currentLine.delay || 0);
        return () => clearTimeout(delayTimeout);
      } else {
        if (currentCharIndex < currentLine.text.length) {
          const typeTimeout = setTimeout(() => {
            setCurrentCharIndex((prev) => prev + 1);
          }, currentLine.typingSpeed || 40);
          return () => clearTimeout(typeTimeout);
        } else {
          const nextLineTimeout = setTimeout(() => {
            setIsTyping(false);
            setCurrentCharIndex(0);
            setCurrentLineIndex((prev) => prev + 1);
          }, 300);
          return () => clearTimeout(nextLineTimeout);
        }
      }
    } else {
      const delayTimeout = setTimeout(() => {
        setCurrentLineIndex((prev) => prev + 1);
      }, currentLine.delay || 500);
      return () => clearTimeout(delayTimeout);
    }
  }, [currentLineIndex, currentCharIndex, isTyping, lines, key]);

  return (
    <div 
      key={key}
      onClick={handleRestart}
      className={cn(
        "w-full max-w-2xl rounded-xl border border-border/50 bg-black/80 backdrop-blur-xl shadow-2xl overflow-hidden font-mono text-sm group",
        restartOnClick && "cursor-pointer",
        className
      )}
    >
      <div className="flex items-center px-4 py-3 border-b border-border/40 bg-white/[0.02]">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
        <div className="flex-1 text-center text-xs font-medium text-muted-foreground">
          {title}
        </div>
        <button 
          onClick={handleCopy}
          className="text-muted-foreground hover:text-foreground transition-colors opacity-0 group-hover:opacity-100"
          aria-label="Copy commands"
        >
          {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
        </button>
      </div>

      <div className="p-5 flex flex-col gap-1.5 h-[240px] overflow-y-auto font-mono">
        <AnimatePresence>
          {lines.slice(0, currentLineIndex + 1).map((line, index) => {
            const isCurrentLine = index === currentLineIndex;

            if (isCurrentLine && line.isCommand && !isTyping) {
              return null;
            }

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="flex items-start gap-3 leading-relaxed"
              >
                {line.isCommand ? (
                  <>
                    <span className={cn("shrink-0 select-none", promptClassName)}>
                      {prompt}
                    </span>
                    <span className={cn("text-foreground", line.className)}>
                      {isCurrentLine
                        ? line.text.substring(0, currentCharIndex)
                        : line.text}
                      {isCurrentLine && (
                        <motion.span
                          animate={{ opacity: [1, 0] }}
                          transition={{ repeat: Infinity, duration: 0.8 }}
                          className="inline-block w-2 h-4 bg-foreground ml-1 align-middle"
                        />
                      )}
                    </span>
                  </>
                ) : (
                  <span className={cn("text-muted-foreground", line.className)}>
                    {line.text}
                  </span>
                )}
              </motion.div>
            );
          })}
          
          {currentLineIndex >= lines.length && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-3 mt-1"
            >
              <span className={cn("shrink-0 select-none", promptClassName)}>
                {prompt}
              </span>
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="inline-block w-2 h-4 bg-foreground align-middle"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
