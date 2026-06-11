"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence, Variants } from "framer-motion";

interface TooltipProps {
  children: React.ReactNode;
}

interface TooltipTriggerProps extends React.HTMLAttributes<HTMLDivElement> {
  asChild?: boolean;
}

interface TooltipContentProps extends React.HTMLAttributes<HTMLDivElement> {
  side?: "top" | "bottom" | "left" | "right";
  sideOffset?: number;
}

const TooltipProvider = ({ children }: TooltipProps) => <>{children}</>;

const TooltipContext = React.createContext<{
  open: boolean;
  setOpen: (open: boolean) => void;
}>({ open: false, setOpen: () => {} });

const Tooltip = ({ children }: TooltipProps) => {
  const [open, setOpen] = React.useState(false);
  return (
    <TooltipContext.Provider value={{ open, setOpen }}>
      <div className="relative inline-flex">{children}</div>
    </TooltipContext.Provider>
  );
};

const TooltipTrigger = React.forwardRef<HTMLDivElement, TooltipTriggerProps>(
  ({ className, children, ...props }, ref) => {
    const { setOpen } = React.useContext(TooltipContext);
    const timeoutRef = React.useRef<NodeJS.Timeout>();

    const handleMouseEnter = () => {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setOpen(true), 150);
    };

    const handleMouseLeave = () => {
      clearTimeout(timeoutRef.current);
      setOpen(false);
    };

    return (
      <div
        ref={ref}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onFocus={handleMouseEnter}
        onBlur={handleMouseLeave}
        className={cn("inline-flex", className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);
TooltipTrigger.displayName = "TooltipTrigger";

const TooltipContent = React.forwardRef<HTMLDivElement, TooltipContentProps>(
  ({ className, side = "top", sideOffset = 8, children, ...props }, ref) => {
    const { open } = React.useContext(TooltipContext);

    const sideStyles = {
      top: "bottom-full left-1/2 -translate-x-1/2",
      bottom: "top-full left-1/2 -translate-x-1/2",
      left: "right-full top-1/2 -translate-y-1/2",
      right: "left-full top-1/2 -translate-y-1/2",
    };

    const motionVariants: Variants = {
      hidden: { 
        opacity: 0, 
        scale: 0.95, 
        y: side === "top" ? 5 : side === "bottom" ? -5 : 0,
        x: side === "left" ? 5 : side === "right" ? -5 : 0
      },
      visible: { 
        opacity: 1, 
        scale: 1, 
        y: 0, 
        x: 0,
        transition: { type: "spring", stiffness: 400, damping: 25 }
      },
    };

    return (
      <AnimatePresence>
        {open && (
          <motion.div
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={motionVariants}
            ref={ref}
            role="tooltip"
            className={cn(
              "absolute z-50 overflow-hidden rounded-md border border-border/50 bg-popover/90 backdrop-blur-md px-3 py-1.5 text-xs font-medium text-popover-foreground shadow-xl pointer-events-none whitespace-nowrap",
              sideStyles[side],
              className
            )}
            style={{ 
              marginBottom: side === "top" ? sideOffset : undefined,
              marginTop: side === "bottom" ? sideOffset : undefined,
              marginRight: side === "left" ? sideOffset : undefined,
              marginLeft: side === "right" ? sideOffset : undefined,
            }}
            {...props}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    );
  }
);
TooltipContent.displayName = "TooltipContent";

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider };
