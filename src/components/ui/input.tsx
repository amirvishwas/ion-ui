import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const inputVariants = cva(
  "flex w-full rounded-lg px-3 py-2 text-sm transition-all duration-300 file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground/70 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "border border-input bg-background focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:border-ring",
        filled:
          "border-2 border-transparent bg-muted/50 hover:bg-muted focus-visible:bg-background focus-visible:border-primary",
        underline:
          "border-0 border-b-2 border-input bg-transparent px-0 rounded-none focus-visible:border-primary",
        glow:
          "border border-input bg-background focus-visible:border-ion-500 focus-visible:shadow-[0_0_15px_rgba(66,88,161,0.3)] dark:focus-visible:shadow-[0_0_15px_rgba(143,160,211,0.3)]",
        neobrutal:
          "border-2 border-foreground bg-background shadow-[2px_2px_0_0_currentColor] focus-visible:translate-y-[2px] focus-visible:translate-x-[2px] focus-visible:shadow-none",
      },
      inputSize: {
        default: "h-10",
        sm: "h-8 px-2 text-xs",
        lg: "h-12 px-4 text-base",
      }
    },
    defaultVariants: {
      variant: "default",
      inputSize: "default",
    },
  }
);

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">,
    VariantProps<typeof inputVariants> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, variant, inputSize, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(inputVariants({ variant, inputSize, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input, inputVariants };