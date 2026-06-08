"use client";

import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export type Card = {
  id: number;
  name: string;
  designation: string;
  content: React.ReactNode;
};

export const CardStack = ({
  items,
  offset = 12,
  scaleFactor = 0.06,
  interval = 3000,
  className,
}: {
  items: Card[];
  offset?: number;
  scaleFactor?: number;
  interval?: number;
  className?: string;
}) => {
  const [cards, setCards] = useState<Card[]>(items);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const advance = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCards((prev) => {
      const next = [...prev];
      next.push(next.shift()!);
      return next;
    });
    setTimeout(() => setIsAnimating(false), 500);
  }, [isAnimating]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(advance, interval);
    return () => clearInterval(timer);
  }, [advance, interval, isPaused]);

  const activeId = cards[0].id;

  return (
    <div
      className={cn("flex flex-col items-center gap-6", className)}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        className="relative cursor-pointer"
        style={{ width: 384, height: 220 }}
        onClick={advance}
      >
        {[...cards].reverse().map((card) => {
          const stackIndex = cards.findIndex((c) => c.id === card.id);
          const isTop = stackIndex === 0;

          return (
            <motion.div
              key={card.id}
              className={cn(
                "absolute left-0 right-0 rounded-2xl border p-6",
                "flex flex-col justify-between",
                "bg-[#111113] border-white/8",
                isTop && "cursor-pointer select-none"
              )}
              style={{ height: 200 }}
              animate={{
                top: stackIndex * offset,
                scale: 1 - stackIndex * scaleFactor,
                zIndex: cards.length - stackIndex,
                opacity: 1 - stackIndex * 0.18,
                filter: isTop ? "none" : `blur(${stackIndex * 0.4}px)`,
              }}
              transition={{
                type: "spring",
                stiffness: 280,
                damping: 28,
                mass: 0.8,
              }}
              whileHover={isTop ? { y: -4 } : {}}
            >
              {isTop && (
                <div className="absolute inset-0 rounded-2xl pointer-events-none overflow-hidden">
                  <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-500/8 rounded-full blur-2xl" />
                </div>
              )}

              <div className="text-[15px] leading-relaxed text-zinc-300 font-normal relative z-10">
                {card.content}
              </div>

              <div className="flex items-center justify-between relative z-10 pt-3 border-t border-white/6">
                <div>
                  <p className="text-sm font-semibold text-white">{card.name}</p>
                  <p className="text-xs text-zinc-500 mt-0.5">{card.designation}</p>
                </div>
                {isTop && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-6 h-6 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  </motion.div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      <div
        className="flex items-center gap-2"
        style={{ marginTop: (cards.length - 1) * offset }}
      >
        {items.map((item) => {
          const isActive = item.id === activeId;
          return (
            <motion.button
              key={item.id}
              onClick={(e) => {
                e.stopPropagation();
                if (isActive) return;
                setCards((prev) => {
                  const next = [...prev];
                  const idx = next.findIndex((c) => c.id === item.id);
                  const [target] = next.splice(idx, 1);
                  next.unshift(target);
                  return next;
                });
              }}
              animate={{
                width: isActive ? 20 : 6,
                opacity: isActive ? 1 : 0.35,
              }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className={cn(
                "h-1.5 rounded-full transition-colors",
                isActive ? "bg-emerald-400" : "bg-zinc-600 hover:bg-zinc-400"
              )}
            />
          );
        })}
      </div>
    </div>
  );
};