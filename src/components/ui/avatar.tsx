import * as React from "react";
import { cn } from "@/lib/utils";

const Avatar = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "group relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-ion-500/20",
      className
    )}
    {...props}
  >
    {/* Animated gradient ring on hover */}
    <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-ion-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 group-hover:animate-spin-slow" />
    <div className="absolute inset-[2px] rounded-full bg-background z-10" />
    <div className="relative z-20 h-full w-full overflow-hidden rounded-full">
      {props.children}
    </div>
  </div>
));
Avatar.displayName = "Avatar";

const AvatarImage = React.forwardRef<
  HTMLImageElement,
  React.ImgHTMLAttributes<HTMLImageElement>
>(({ className, ...props }, ref) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    ref={ref}
    className={cn("aspect-square h-full w-full object-cover transition-transform duration-500 group-hover:scale-110", className)}
    alt={props.alt || "avatar"}
    {...props}
  />
));
AvatarImage.displayName = "AvatarImage";

const AvatarFallback = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex h-full w-full items-center justify-center rounded-full bg-muted text-sm font-semibold tracking-wide transition-colors duration-300 group-hover:bg-transparent",
      className
    )}
    {...props}
  />
));
AvatarFallback.displayName = "AvatarFallback";

export { Avatar, AvatarImage, AvatarFallback };
