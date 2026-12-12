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
          "inline-flex items-center gap-1.5 sm:gap-2.5 select-none bg-card/60 backdrop-blur-md px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full border border-border/60 shadow-xs flex-nowrap shrink-0 max-w-full overflow-hidden",
          className
        )}
      >
        <PorscheLogo variant="crest" size="sm" className="h-4 sm:h-5.5 shrink-0" />
        <span className="font-serif italic text-accent/80 text-xs sm:text-sm select-none shrink-0 leading-none">×</span>
        <RevLogo variant="full" size="sm" className="h-4 sm:h-5.5 shrink-0" />
        <span className="font-serif italic text-accent/80 text-xs sm:text-sm select-none shrink-0 leading-none">×</span>
        <EpicDroneToursLogo size="sm" className="h-4 sm:h-5.5 shrink-0" />
      </div>
    );
  }

  if (variant === "compact") {
    return (
      <div className={cn("inline-flex items-center gap-2 sm:gap-3 select-none py-1 flex-nowrap max-w-full shrink-0", className)}>
        <PorscheLogo variant="crest" size="sm" className="h-4 sm:h-5 shrink-0" />
        <span className="font-serif italic text-accent/80 text-xs sm:text-sm shrink-0 leading-none">×</span>
        <RevLogo variant="full" size="sm" className="h-4 sm:h-5 shrink-0" />
        <span className="font-serif italic text-accent/80 text-xs sm:text-sm shrink-0 leading-none">×</span>
        <EpicDroneToursLogo size="sm" className="h-4 sm:h-5 shrink-0" />
      </div>
    );
  }

  if (variant === "footer") {
    return (
      <div
        className={cn(
          "inline-flex items-center justify-center gap-2.5 sm:gap-5 py-2 px-3.5 sm:px-5 select-none max-w-full flex-nowrap bg-card/40 backdrop-blur-sm rounded-full border border-border/60 shadow-xs shrink-0",
          className
        )}
      >
        <PorscheLogo variant="crest" size="md" className="h-5 sm:h-8 lg:h-10 shrink-0" />
        <span className="font-serif italic text-accent/90 text-sm sm:text-base font-normal shrink-0 leading-none">×</span>
        <RevLogo variant="full" size="md" className="h-5 sm:h-8 lg:h-10 shrink-0" />
        <span className="font-serif italic text-accent/90 text-sm sm:text-base font-normal shrink-0 leading-none">×</span>
        <EpicDroneToursLogo size="md" className="h-5 sm:h-8 lg:h-10 shrink-0" />
      </div>
    );
  }

  // Default: Hero / Banner display
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 sm:gap-3.5 py-1.5 px-3 sm:px-4 select-none bg-card/50 backdrop-blur-md rounded-full border border-border/60 shadow-xs flex-nowrap shrink-0 max-w-full overflow-x-auto no-scrollbar",
        className
      )}
    >
      <PorscheLogo variant="crest" size={size} className="h-4.5 sm:h-6 shrink-0" />
      <span className="font-serif italic text-accent/90 text-xs sm:text-sm select-none shrink-0 leading-none">×</span>
      <RevLogo variant="full" size={size} className="h-4.5 sm:h-6 shrink-0" />
      <span className="font-serif italic text-accent/90 text-xs sm:text-sm select-none shrink-0 leading-none">×</span>
      <EpicDroneToursLogo size={size} className="h-4.5 sm:h-6 shrink-0" />
    </div>
  );
}
