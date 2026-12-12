import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export const PORSCHE_OFFICIAL_LOGO_SRC =
  "https://storage.googleapis.com/webild/users/user_3NM2eO7m13OxaOLC7OOLN7mfm4p/uploaded-1797108697165-b73gcqhk.jpg";

type PorscheLogoProps = {
  variant?: "crest" | "wordmark" | "combined";
  className?: string;
  size?: "sm" | "md" | "lg";
};

export default function PorscheLogo({ variant = "combined", className, size = "md" }: PorscheLogoProps) {
  const heightClass = {
    sm: "h-4.5 sm:h-6",
    md: "h-6 sm:h-8",
    lg: "h-8 sm:h-11",
  }[size];

  if (variant === "combined") {
    return (
      <div className={cn("inline-flex items-center gap-2 select-none shrink-0", className)}>
        <img
          src={PORSCHE_OFFICIAL_LOGO_SRC}
          alt="Porsche Official Logo"
          decoding="async"
          className={cn("w-auto object-contain select-none mix-blend-screen contrast-125 brightness-110 shrink-0", heightClass)}
        />
        <span className="font-sans font-black tracking-[0.25em] text-foreground uppercase text-xs lg:text-sm">
          PORSCHE
        </span>
      </div>
    );
  }

  return (
    <img
      src={PORSCHE_OFFICIAL_LOGO_SRC}
      alt="Porsche Official Logo"
      decoding="async"
      className={cn("w-auto object-contain select-none mix-blend-screen contrast-125 brightness-110 shrink-0", heightClass, className)}
    />
  );
}
