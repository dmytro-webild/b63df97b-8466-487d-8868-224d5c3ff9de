import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import PorscheLogo from "./PorscheLogo";
import RevLogo from "./RevLogo";
import EpicDroneToursLogo from "./EpicDroneToursLogo";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type CoBrandedLogosProps = {
  variant?: "navbar" | "hero" | "footer" | "banner" | "compact";
  className?: string;
  size?: "sm" | "md" | "lg";
};

export default function CoBrandedLogos({ variant = "hero", className, size = "md" }: CoBrandedLogosProps) {
  if (variant === "navbar") {
    return (
      <div className={cn("inline-flex items-center gap-2 sm:gap-3 select-none flex-wrap", className)}>
        <PorscheLogo variant="combined" size="sm" />
        <span className="text-border font-mono text-xs">×</span>
        <RevLogo variant="inline" size="sm" />
        <span className="text-border font-mono text-xs">×</span>
        <EpicDroneToursLogo variant="inline" size="sm" />
      </div>
    );
  }

  if (variant === "compact") {
    return (
      <div className={cn("inline-flex items-center gap-2 select-none", className)}>
        <PorscheLogo variant="crest" size={size} />
        <span className="text-muted-foreground font-mono text-xs">×</span>
        <RevLogo variant="mark" size={size} />
        <span className="text-muted-foreground font-mono text-xs">×</span>
        <EpicDroneToursLogo variant="mark" size={size} />
      </div>
    );
  }

  if (variant === "footer") {
    return (
      <div className={cn("flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 py-2 border-y border-border/50", className)}>
        <PorscheLogo variant="combined" size="md" />
        <span className="hidden sm:inline-block text-border font-mono text-sm">|</span>
        <RevLogo variant="full" size="md" />
        <span className="hidden sm:inline-block text-border font-mono text-sm">|</span>
        <EpicDroneToursLogo variant="full" size="md" />
      </div>
    );
  }

  // Default: Hero / Banner display
  return (
    <div
      className={cn(
        "inline-flex flex-wrap items-center gap-4 sm:gap-6 rounded-[var(--radius-card)] bg-card/60 backdrop-blur-md px-4 sm:px-5 py-3 border border-border/80 shadow-lg",
        className
      )}
    >
      <div className="flex items-center gap-2">
        <PorscheLogo variant="crest" size="sm" />
        <span className="font-sans font-black text-xs sm:text-sm tracking-[0.2em] text-foreground uppercase">
          PORSCHE
        </span>
      </div>
      <span className="text-muted-foreground/60 font-serif italic text-sm font-normal">×</span>
      <RevLogo variant="inline" size="sm" />
      <span className="text-muted-foreground/60 font-serif italic text-sm font-normal">×</span>
      <EpicDroneToursLogo variant="inline" size="sm" />
    </div>
  );
}
