import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium ring-offset-background transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border-2 border-input bg-transparent hover:bg-accent hover:text-accent-foreground text-foreground shadow-sm",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        ion: "bg-gradient-to-r from-ion-500 to-ion-600 text-white hover:from-ion-600 hover:to-ion-700 shadow-lg shadow-ion-500/25",
        glass: "bg-black/5 dark:bg-white/10 backdrop-blur-md border border-black/10 dark:border-white/20 text-foreground hover:bg-black/10 dark:hover:bg-white/20 shadow-sm",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-12 rounded-lg px-8 text-base",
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

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

const RippleButton = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "ion", size, onClick, children, ...props }, ref) => {
    const [ripples, setRipples] = React.useState<{ x: number; y: number; id: number }[]>([]);

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const id = Date.now();
      
      setRipples((prev) => [...prev, { x, y, id }]);
      if (onClick) onClick(e);

      setTimeout(() => {
        setRipples((prev) => prev.filter((ripple) => ripple.id !== id));
      }, 600);
    };

    return (
      <button
        className={cn(buttonVariants({ variant, size, className }), "relative overflow-hidden")}
        ref={ref}
        onClick={handleClick}
        {...props}
      >
        {ripples.map((ripple) => (
          <span
            key={ripple.id}
            className="absolute bg-white/30 rounded-full animate-ripple pointer-events-none"
            style={{
              left: ripple.x,
              top: ripple.y,
              width: 100,
              height: 100,
              transform: "translate(-50%, -50%) scale(0)",
            }}
          />
        ))}
        <span className="relative z-10">{children}</span>
      </button>
    );
  }
);
RippleButton.displayName = "RippleButton";

const ExpandButton = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "group relative inline-flex h-10 items-center justify-center overflow-hidden rounded-lg bg-zinc-800 dark:bg-zinc-800 px-6 font-medium text-white transition-all duration-300",
          className
        )}
        {...props}
      >
        <span className="absolute z-0 h-0 w-0 rounded-full bg-ion-500 transition-all duration-500 ease-out group-hover:h-56 group-hover:w-56" />
        <span className="relative z-10">{children}</span>
      </button>
    );
  }
);
ExpandButton.displayName = "ExpandButton";

const LiftButton = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "relative inline-flex h-10 items-center justify-center rounded-xl border-2 border-[#d9a5b3] bg-[#fce4ec] px-6 font-semibold text-[#5c3a45] shadow-[0_4px_0_0_#d9a5b3] transition-all active:translate-y-[4px] active:shadow-none",
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);
LiftButton.displayName = "LiftButton";

const PillButton = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "group flex h-10 items-center justify-center gap-3 rounded-full bg-[#c6f10c] px-5 font-bold text-black transition-colors hover:bg-[#d4f542]",
          className
        )}
        {...props}
      >
        <span>{children}</span>
        <span className="flex h-6 w-6 items-center justify-center rounded-full border border-black transition-transform group-hover:translate-x-1">
          <ArrowRight className="h-3 w-3" />
        </span>
      </button>
    );
  }
);
PillButton.displayName = "PillButton";

export { Button, RippleButton, ExpandButton, LiftButton, PillButton, buttonVariants };