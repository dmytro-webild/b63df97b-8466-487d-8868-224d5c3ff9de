import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export const EPIC_OFFICIAL_LOGO_SRC =
  "https://storage.googleapis.com/webild/users/user_3NM2eO7m13OxaOLC7OOLN7mfm4p/uploaded-1797108697164-pby6gw1p.png";

type EpicDroneToursLogoProps = {
  variant?: "mark" | "full" | "inline";
  className?: string;
  size?: "sm" | "md" | "lg";
  badgeBg?: boolean;
};

export default function EpicDroneToursLogo({ className, size = "md" }: EpicDroneToursLogoProps) {
  const heightClass = {
    sm: "h-4.5 sm:h-6",
    md: "h-6 sm:h-8",
    lg: "h-8 sm:h-11",
  }[size];

  return (
    <img
      src={EPIC_OFFICIAL_LOGO_SRC}
      alt="Epic Drone Tours Official Logo"
      decoding="async"
      className={cn("w-auto object-contain select-none mix-blend-screen contrast-125 brightness-110 shrink-0", heightClass, className)}
    />
  );
}
