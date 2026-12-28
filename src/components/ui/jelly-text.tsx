"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const SPRING_TRANSITION = "transform 420ms cubic-bezier(0.34, 1.56, 0.64, 1)";

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export type JellyWordVariant = "default" | "muted" | "gradient" | "pill";

const variantClasses: Record<JellyWordVariant, string> = {
  default: "text-zinc-100",
  muted: "text-white/20",
  gradient:
    "bg-[linear-gradient(100deg,#e0e7ff,#a5b4fc_45%,#c4b5fd)] bg-clip-text text-transparent",
  pill:
    "bg-[linear-gradient(100deg,#c7d2fe_0%,#a5b4fc_35%,#8b7cf0_70%,#e9d5ff_100%)] text-zinc-950 rounded-xl sm:rounded-2xl px-3 py-0.5 sm:px-4 sm:py-1 shadow-[0_18px_60px_rgba(139,124,240,.55)]",
};

export interface JellyWordProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  /** Word or phrase content inside the jelly spring wrapper */
  children: React.ReactNode;
  /** Visual styling variant */
  variant?: JellyWordVariant;
  /** Classes applied to the innermost text span */
  className?: string;
  /** Classes applied to the outer magnetic drift span */
  wrapperClassName?: string;
  /** Maximum horizontal cursor drift in px */
  driftX?: number;
  /** Maximum vertical cursor drift in px */
  driftY?: number;
  /** Maximum cursor tilt angle in degrees */
  maxTilt?: number;
}

export const JellyWord = React.forwardRef<HTMLSpanElement, JellyWordProps>(
  (
    {
      children,
      variant = "default",
      className,
      wrapperClassName,
      driftX = 5,
      driftY = 4,
      maxTilt = 1.6,
      style,
      onPointerEnter,
      onPointerMove,
      onPointerLeave,
      onPointerCancel,
      ...props
    },
    ref
  ) => {
    const [offset, setOffset] = useState({ x: 0, y: 0, r: 0 });
    const [jiggling, setJiggling] = useState(false);
    const rafRef = useRef<number | null>(null);

    useEffect(() => {
      return () => {
        if (rafRef.current !== null) {
          cancelAnimationFrame(rafRef.current);
        }
      };
    }, []);

    const handlePointerEnter = useCallback(
      (e: React.PointerEvent<HTMLSpanElement>) => {
        onPointerEnter?.(e);
        if (prefersReducedMotion()) return;

        if (rafRef.current !== null) {
          cancelAnimationFrame(rafRef.current);
        }
        setJiggling(false);
        rafRef.current = requestAnimationFrame(() => {
          rafRef.current = null;
          setJiggling(true);
        });
      },
      [onPointerEnter]
    );

    const handlePointerMove = useCallback(
      (e: React.PointerEvent<HTMLSpanElement>) => {
        onPointerMove?.(e);
        if (e.pointerType === "touch") return;
        if (prefersReducedMotion()) return;

        const rect = e.currentTarget.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;

        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / (rect.width / 2)));
        const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / (rect.height / 2)));

        setOffset({
          x: nx * driftX,
          y: ny * driftY,
          r: nx * maxTilt,
        });
      },
      [driftX, driftY, maxTilt, onPointerMove]
    );

    const handlePointerLeave = useCallback(
      (e: React.PointerEvent<HTMLSpanElement>) => {
        onPointerLeave?.(e);
        setOffset((prev) =>
          prev.x === 0 && prev.y === 0 && prev.r === 0 ? prev : { x: 0, y: 0, r: 0 }
        );
      },
      [onPointerLeave]
    );

    const handlePointerCancel = useCallback(
      (e: React.PointerEvent<HTMLSpanElement>) => {
        onPointerCancel?.(e);
        setOffset((prev) =>
          prev.x === 0 && prev.y === 0 && prev.r === 0 ? prev : { x: 0, y: 0, r: 0 }
        );
      },
      [onPointerCancel]
    );

    return (
      <span
        ref={ref}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerCancel={handlePointerCancel}
        className={cn(
          "jelly-word inline-block cursor-default will-change-transform",
          wrapperClassName
        )}
        style={{
          ...style,
          transform: `translate3d(${offset.x}px, ${offset.y}px, 0) rotate(${offset.r}deg)`,
          transition: SPRING_TRANSITION,
        }}
        {...props}
      >
        <span
          onPointerEnter={handlePointerEnter}
          onAnimationEnd={(e) => {
            if (e.target === e.currentTarget) {
              setJiggling(false);
            }
          }}
          className={cn(
            "inline-block",
            variantClasses[variant],
            jiggling && "jelly-active",
            className
          )}
        >
          {children}
        </span>
      </span>
    );
  }
);
JellyWord.displayName = "JellyWord";

export interface JellyLineProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Line content composed of JellyWord elements */
  children: React.ReactNode;
  className?: string;
}

export const JellyLine = React.forwardRef<HTMLDivElement, JellyLineProps>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "flex flex-wrap items-baseline justify-center gap-x-[0.24em] gap-y-[0.16em]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
);
JellyLine.displayName = "JellyLine";

export interface JellyToken {
  text: string;
  variant?: JellyWordVariant;
  className?: string;
}

export type JellyLineInput = string | JellyToken[];

export interface JellyTextProps extends React.HTMLAttributes<HTMLElement> {
  /** Semantic element tag for the outer container */
  as?: "div" | "h1" | "h2" | "h3" | "h4" | "p";
  /** Plain text string (supports newlines) rendered as interactive JellyWords */
  text?: string;
  /** Structured lines of strings or token definitions with per-word variants */
  lines?: JellyLineInput[];
  /** Compositional children (<JellyLine> / <JellyWord>) or plain text */
  children?: React.ReactNode;
  /** Default word variant when using `text` or string lines */
  variant?: JellyWordVariant;
  className?: string;
  /** Additional classes applied to generated <JellyLine> containers */
  lineClassName?: string;
  /** Additional classes applied to generated <JellyWord> inner spans */
  wordClassName?: string;
  /** Maximum horizontal magnetic drift in px */
  driftX?: number;
  /** Maximum vertical magnetic drift in px */
  driftY?: number;
  /** Maximum cursor tilt angle in degrees */
  maxTilt?: number;
}

export const JellyText = React.forwardRef<HTMLElement, JellyTextProps>(
  (
    {
      as = "div",
      text,
      lines,
      children,
      variant = "default",
      className,
      lineClassName,
      wordClassName,
      driftX = 5,
      driftY = 4,
      maxTilt = 1.6,
      ...props
    },
    ref
  ) => {
    const Component = as as React.ElementType;

    const renderStringLines = (value: string) =>
      value
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line, lineIdx) => (
          <JellyLine key={lineIdx} className={lineClassName}>
            {line
              .split(/\s+/)
              .filter(Boolean)
              .map((word, wordIdx) => (
                <JellyWord
                  key={`${lineIdx}-${wordIdx}`}
                  variant={variant}
                  className={wordClassName}
                  driftX={driftX}
                  driftY={driftY}
                  maxTilt={maxTilt}
                >
                  {word}
                </JellyWord>
              ))}
          </JellyLine>
        ));

    let content: React.ReactNode = null;

    if (lines && lines.length > 0) {
      content = lines.map((line, lineIdx) => {
        if (typeof line === "string") {
          const words = line.trim().split(/\s+/).filter(Boolean);
          return (
            <JellyLine key={lineIdx} className={lineClassName}>
              {words.map((word, wordIdx) => (
                <JellyWord
                  key={`${lineIdx}-${wordIdx}`}
                  variant={variant}
                  className={wordClassName}
                  driftX={driftX}
                  driftY={driftY}
                  maxTilt={maxTilt}
                >
                  {word}
                </JellyWord>
              ))}
            </JellyLine>
          );
        }

        return (
          <JellyLine key={lineIdx} className={lineClassName}>
            {line.map((token, tokenIdx) => (
              <JellyWord
                key={`${lineIdx}-${tokenIdx}`}
                variant={token.variant ?? variant}
                className={cn(wordClassName, token.className)}
                driftX={driftX}
                driftY={driftY}
                maxTilt={maxTilt}
              >
                {token.text}
              </JellyWord>
            ))}
          </JellyLine>
        );
      });
    } else if (typeof text === "string") {
      content = renderStringLines(text);
    } else if (typeof children === "string") {
      content = renderStringLines(children);
    } else {
      const childArray = React.Children.toArray(children);
      const hasLines = childArray.some(
        (child) => React.isValidElement(child) && child.type === JellyLine
      );
      if (hasLines) {
        content = children;
      } else {
        const normalizedChildren = childArray.flatMap((child, idx) => {
          if (typeof child === "string" || typeof child === "number") {
            return String(child)
              .trim()
              .split(/\s+/)
              .filter(Boolean)
              .map((word, wordIdx) => (
                <JellyWord
                  key={`text-${idx}-${wordIdx}`}
                  variant={variant}
                  className={wordClassName}
                  driftX={driftX}
                  driftY={driftY}
                  maxTilt={maxTilt}
                >
                  {word}
                </JellyWord>
              ));
          }
          return child;
        });
        content = <JellyLine className={lineClassName}>{normalizedChildren}</JellyLine>;
      }
    }

    return (
      <Component
        ref={ref}
        className={cn(
          "flex flex-col items-center justify-center gap-y-[0.18em] text-center font-sans font-semibold tracking-tight leading-[1.08] text-[2.05rem] min-[400px]:text-[2.4rem] sm:text-6xl/[1.08] lg:text-7xl/[1.08] select-none",
          className
        )}
        {...props}
      >
        {content}
      </Component>
    );
  }
);
JellyText.displayName = "JellyText";
