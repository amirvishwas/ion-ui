import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { motion, useMotionValue, useSpring, useTransform, HTMLMotionProps } from "framer-motion";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        ion: "bg-gradient-to-r from-ion-500 to-ion-600 text-white hover:from-ion-600 hover:to-ion-700 shadow-lg shadow-ion-500/25",
        glass: "bg-black/5 dark:bg-white/10 backdrop-blur-md border border-black/10 dark:border-white/20 text-foreground hover:bg-black/10 dark:hover:bg-white/20 shadow-sm",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        xl: "h-14 rounded-xl px-10 text-lg",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export interface MotionButtonProps extends HTMLMotionProps<"button"> {
  children?: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }), "active:scale-[0.98] transition-transform")}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

// --------------------------------------------------------------------------------
// 1. Premium Linear-style Glow Button
// --------------------------------------------------------------------------------
const PremiumGlowButton = React.forwardRef<HTMLButtonElement, MotionButtonProps>(
  ({ className, children, ...props }, ref) => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
      if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) return;
      const { left, top } = currentTarget.getBoundingClientRect();
      mouseX.set(clientX - left);
      mouseY.set(clientY - top);
    }

    return (
      <motion.button
        ref={ref}
        onMouseMove={handleMouseMove}
        className={cn(
          "group relative overflow-hidden rounded-full bg-[#09090b] px-8 py-3 text-sm font-medium text-zinc-300 transition-all duration-300 hover:text-white active:scale-[0.98]",
          className
        )}
        {...props}
      >
        <motion.div
          className="pointer-events-none absolute -inset-px rounded-full opacity-0 transition duration-500 group-hover:opacity-100"
          style={{
            background: useTransform(
              [mouseX, mouseY],
              ([x, y]) => `radial-gradient(60px circle at ${x}px ${y}px, rgba(255,255,255,0.4), transparent 100%)`
            ),
          }}
        />
        <div className="absolute inset-0 rounded-full border border-white/10" />
        <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/[0.08] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        
        <span className="relative z-10 flex items-center gap-2 drop-shadow-sm">
          {children}
        </span>
      </motion.button>
    );
  }
);
PremiumGlowButton.displayName = "PremiumGlowButton";

// --------------------------------------------------------------------------------
// 2. Liquid Fluid Background Button
// --------------------------------------------------------------------------------
const FluidButton = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ className, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "group relative inline-flex h-12 w-48 items-center justify-center overflow-hidden rounded-full bg-zinc-950 font-medium text-white shadow-lg transition-transform active:scale-95",
          className
        )}
        {...props}
      >
        <div className="absolute inset-0 h-full w-full opacity-80 mix-blend-screen transition-opacity duration-500 group-hover:opacity-100">
          <div className="absolute -left-1/2 top-0 h-[200%] w-[200%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_0deg_at_50%_50%,rgba(124,107,241,1)_0%,rgba(236,72,153,1)_33%,rgba(6,182,212,1)_66%,rgba(124,107,241,1)_100%)] opacity-30 blur-[20px]" />
        </div>
        <span className="relative z-10 text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] tracking-wide">
          {children}
        </span>
        <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/10" />
      </button>
    );
  }
);
FluidButton.displayName = "FluidButton";

// --------------------------------------------------------------------------------
// 3. Immersive Glass Reflection Button
// --------------------------------------------------------------------------------
const GlassReflectionButton = React.forwardRef<HTMLButtonElement, MotionButtonProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        whileHover="hover"
        whileTap="tap"
        initial="initial"
        variants={{
          initial: { scale: 1 },
          hover: { scale: 1.02 },
          tap: { scale: 0.96 }
        }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className={cn(
          "group relative flex h-12 items-center justify-center overflow-hidden rounded-2xl bg-white/[0.03] px-8 font-medium text-white shadow-[0_4px_24px_-8px_rgba(0,0,0,0.5)] backdrop-blur-xl border border-white/10 transition-colors hover:bg-white/[0.08]",
          className
        )}
        {...props}
      >
        <motion.div
          variants={{
            initial: { left: "-100%" },
            hover: { left: "200%" }
          }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="absolute top-0 h-full w-12 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent"
        />
        
        <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-50" />
        
        <span className="relative z-10 flex items-center gap-2">
          {children}
        </span>
      </motion.button>
    );
  }
);
GlassReflectionButton.displayName = "GlassReflectionButton";

// --------------------------------------------------------------------------------
// 4. Elastic Physics Button
// --------------------------------------------------------------------------------
const ElasticButton = React.forwardRef<HTMLButtonElement, MotionButtonProps>(
  ({ className, children, ...props }, ref) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const xSpring = useSpring(x, { stiffness: 300, damping: 10 });
    const ySpring = useSpring(y, { stiffness: 300, damping: 10 });

    const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const hX = (e.clientX - rect.left - rect.width / 2) * 0.4;
      const hY = (e.clientY - rect.top - rect.height / 2) * 0.4;
      x.set(hX);
      y.set(hY);
    };

    const handleMouseLeave = () => {
      x.set(0);
      y.set(0);
    };

    return (
      <motion.button
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ x: xSpring, y: ySpring }}
        whileTap={{ scale: 0.9 }}
        className={cn(
          "relative inline-flex h-14 items-center justify-center rounded-full bg-[#E5E7EB] px-8 font-semibold text-[#030712] shadow-sm transition-colors hover:bg-white",
          className
        )}
        {...props}
      >
        <div className="absolute inset-0 rounded-full shadow-[inset_0_-4px_8px_rgba(0,0,0,0.1),inset_0_4px_8px_rgba(255,255,255,0.8)] pointer-events-none" />
        <span className="relative z-10 pointer-events-none">{children}</span>
      </motion.button>
    );
  }
);
ElasticButton.displayName = "ElasticButton";

// --------------------------------------------------------------------------------
// 5. Holographic Iridescent Button
// --------------------------------------------------------------------------------
const HolographicButton = React.forwardRef<HTMLButtonElement, MotionButtonProps>(
  ({ className, children, ...props }, ref) => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const xPos = (e.clientX - rect.left) / rect.width;
      const yPos = (e.clientY - rect.top) / rect.height;
      mouseX.set(xPos);
      mouseY.set(yPos);
    };

    const handleMouseLeave = () => {
      mouseX.set(0.5);
      mouseY.set(0.5);
    };

    const backgroundRotate = useTransform([mouseX, mouseY], ([x, y]) => {
      const deg = Math.round((x as number) * 180 + (y as number) * 180);
      return `conic-gradient(from ${deg}deg at 50% 50%, #ff0080, #7928ca, #0070f3, #00dfd8, #ff0080)`;
    });

    return (
      <motion.button
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileTap={{ scale: 0.95 }}
        className={cn(
          "group relative flex h-12 w-48 items-center justify-center overflow-hidden rounded-full font-bold text-white shadow-2xl transition-shadow hover:shadow-[0_0_40px_rgba(121,40,202,0.4)]",
          className
        )}
        {...props}
      >
        <motion.div
          className="absolute inset-0 opacity-80 saturate-200 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: backgroundRotate }}
        />
        <div className="absolute inset-[2px] rounded-full bg-black/80 backdrop-blur-md transition-colors group-hover:bg-black/60" />
        <span className="relative z-10 tracking-wider mix-blend-screen">{children}</span>
      </motion.button>
    );
  }
);
HolographicButton.displayName = "HolographicButton";

export { 
  Button, 
  buttonVariants,
  PremiumGlowButton,
  FluidButton,
  GlassReflectionButton,
  ElasticButton,
  HolographicButton
};