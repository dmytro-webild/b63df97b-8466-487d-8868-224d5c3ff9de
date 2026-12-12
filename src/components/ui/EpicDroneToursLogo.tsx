import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type EpicDroneToursLogoProps = {
  variant?: "mark" | "full" | "inline";
  className?: string;
  size?: "sm" | "md" | "lg";
};

export default function EpicDroneToursLogo({ variant = "full", className, size = "md" }: EpicDroneToursLogoProps) {
  const sizeClasses = {
    sm: "h-5",
    md: "h-7",
    lg: "h-10",
  }[size];

  if (variant === "mark") {
    return (
      <svg
        viewBox="0 0 100 100"
        fill="none"
        aria-label="Epic Drone Tours Mark"
        className={cn("w-auto h-7 shrink-0", sizeClasses, className)}
      >
        {/* Drone Crosshair / Quad Wings Icon */}
        <circle cx="50" cy="50" r="16" stroke="currentColor" strokeWidth="6" />
        <circle cx="50" cy="50" r="6" fill="#D5001C" />
        {/* Rotor blades / wings */}
        <path d="M22 22 L38 38 M78 22 L62 38 M22 78 L38 62 M78 78 L62 62" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <circle cx="20" cy="20" r="8" stroke="currentColor" strokeWidth="4" />
        <circle cx="80" cy="20" r="8" stroke="currentColor" strokeWidth="4" />
        <circle cx="20" cy="80" r="8" stroke="currentColor" strokeWidth="4" />
        <circle cx="80" cy="80" r="8" stroke="currentColor" strokeWidth="4" />
      </svg>
    );
  }

  if (variant === "inline") {
    return (
      <div className={cn("inline-flex items-center gap-2 select-none", className)}>
        <svg
          viewBox="0 0 100 100"
          fill="none"
          aria-hidden="true"
          className={cn("w-auto h-5 shrink-0 text-foreground", sizeClasses)}
        >
          <circle cx="50" cy="50" r="16" stroke="currentColor" strokeWidth="6" />
          <circle cx="50" cy="50" r="6" fill="#D5001C" />
          <path d="M22 22 L38 38 M78 22 L62 38 M22 78 L38 62 M78 78 L62 62" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
          <circle cx="20" cy="20" r="8" stroke="currentColor" strokeWidth="4" />
          <circle cx="80" cy="20" r="8" stroke="currentColor" strokeWidth="4" />
          <circle cx="20" cy="80" r="8" stroke="currentColor" strokeWidth="4" />
          <circle cx="80" cy="80" r="8" stroke="currentColor" strokeWidth="4" />
        </svg>
        <span className="font-sans font-black tracking-[0.2em] uppercase text-xs lg:text-sm text-foreground">
          EPIC <span className="font-light text-muted-foreground text-[0.8em]">DRONE TOURS</span>
        </span>
      </div>
    );
  }

  return (
    <div className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        aria-label="Epic Drone Tours Logo"
        className={cn("w-auto h-7 shrink-0 text-foreground", sizeClasses)}
      >
        <circle cx="50" cy="50" r="16" stroke="currentColor" strokeWidth="6" />
        <circle cx="50" cy="50" r="6" fill="#D5001C" />
        <path d="M22 22 L38 38 M78 22 L62 38 M22 78 L38 62 M78 78 L62 62" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <circle cx="20" cy="20" r="8" stroke="currentColor" strokeWidth="4" />
        <circle cx="80" cy="20" r="8" stroke="currentColor" strokeWidth="4" />
        <circle cx="20" cy="80" r="8" stroke="currentColor" strokeWidth="4" />
        <circle cx="80" cy="80" r="8" stroke="currentColor" strokeWidth="4" />
      </svg>
      <div className="flex flex-col leading-none">
        <span className="font-sans font-black tracking-[0.22em] text-foreground uppercase text-xs lg:text-sm">
          EPIC DRONE TOURS
        </span>
        <span className="font-mono text-[9px] tracking-[0.3em] text-muted-foreground uppercase mt-0.5 font-medium">
          AERIAL CINEMATOGRAPHY
        </span>
      </div>
    </div>
  );
}
