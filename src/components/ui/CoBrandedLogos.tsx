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
      <div
        className={cn(
          "inline-flex items-center gap-2 sm:gap-3 select-none bg-background/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-border/80 shadow-md",
          className
        )}
      >
        <PorscheLogo variant="crest" size="sm" />
        <span className="text-muted-foreground/60 font-mono text-xs select-none">×</span>
        <RevLogo variant="full" size="sm" />
        <span className="text-muted-foreground/60 font-mono text-xs select-none">×</span>
        <EpicDroneToursLogo size="sm" badgeBg={true} />
      </div>
    );
  }

  if (variant === "compact") {
    return (
      <div className={cn("inline-flex items-center gap-2.5 select-none bg-card/80 p-1.5 rounded-lg border border-border/60", className)}>
        <PorscheLogo variant="crest" size="sm" />
        <span className="text-muted-foreground font-mono text-xs">×</span>
        <RevLogo variant="full" size="sm" />
        <span className="text-muted-foreground font-mono text-xs">×</span>
        <EpicDroneToursLogo size="sm" badgeBg={true} />
      </div>
    );
  }

  if (variant === "footer") {
    return (
      <div
        className={cn(
          "flex flex-wrap items-center justify-center gap-4 sm:gap-6 py-3 px-5 rounded-2xl bg-card/95 border border-border/80 shadow-lg select-none",
          className
        )}
      >
        <PorscheLogo variant="crest" size="lg" />
        <span className="text-border font-mono text-base font-bold">×</span>
        <RevLogo variant="full" size="lg" />
        <span className="text-border font-mono text-base font-bold">×</span>
        <EpicDroneToursLogo size="lg" badgeBg={true} />
      </div>
    );
  }

  // Default: Hero / Banner display
  return (
    <div
      className={cn(
        "inline-flex flex-wrap items-center gap-3 sm:gap-4 rounded-[var(--radius-card)] bg-card/95 backdrop-blur-md px-4 sm:px-5 py-2.5 border border-border/90 shadow-xl select-none",
        className
      )}
    >
      <PorscheLogo variant="crest" size={size} />
      <span className="text-muted-foreground/70 font-serif italic text-base font-normal">×</span>
      <RevLogo variant="full" size={size} />
      <span className="text-muted-foreground/70 font-serif italic text-base font-normal">×</span>
      <EpicDroneToursLogo size={size} badgeBg={true} />
    </div>
  );
}
