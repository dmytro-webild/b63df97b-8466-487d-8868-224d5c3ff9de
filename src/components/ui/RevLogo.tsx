import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type RevLogoProps = {
  variant?: "mark" | "full" | "inline";
  className?: string;
  size?: "sm" | "md" | "lg";
};

export default function RevLogo({ variant = "full", className, size = "md" }: RevLogoProps) {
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
        aria-label="REV Productions Mark"
        className={cn("w-auto h-7 shrink-0", sizeClasses, className)}
      >
        {/* Sleek REV geometric speed R logo mark */}
        <polygon points="15,15 55,15 75,50 50,50 35,30 35,85 15,85" fill="currentColor" />
        <polygon points="52,55 78,55 90,85 68,85" fill="#D5001C" />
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
          <polygon points="15,15 55,15 75,50 50,50 35,30 35,85 15,85" fill="currentColor" />
          <polygon points="52,55 78,55 90,85 68,85" fill="#D5001C" />
        </svg>
        <span className="font-sans font-black tracking-[0.2em] uppercase text-xs lg:text-sm text-foreground">
          REV <span className="font-light text-muted-foreground text-[0.8em]">PRODUCTIONS</span>
        </span>
      </div>
    );
  }

  return (
    <div className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        aria-label="REV Logo"
        className={cn("w-auto h-7 shrink-0 text-foreground", sizeClasses)}
      >
        <polygon points="15,15 55,15 75,50 50,50 35,30 35,85 15,85" fill="currentColor" />
        <polygon points="52,55 78,55 90,85 68,85" fill="#D5001C" />
      </svg>
      <div className="flex flex-col leading-none">
        <span className="font-sans font-black tracking-[0.22em] text-foreground uppercase text-xs lg:text-sm">
          REV
        </span>
        <span className="font-mono text-[9px] tracking-[0.3em] text-muted-foreground uppercase mt-0.5 font-medium">
          PRODUCTIONS
        </span>
      </div>
    </div>
  );
}
