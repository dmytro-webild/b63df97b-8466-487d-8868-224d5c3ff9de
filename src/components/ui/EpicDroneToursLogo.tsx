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

export default function EpicDroneToursLogo({ className, size = "md", badgeBg = true }: EpicDroneToursLogoProps) {
  const heightClass = {
    sm: "h-5",
    md: "h-7",
    lg: "h-9",
  }[size];

  const imgElement = (
    <img
      src={EPIC_OFFICIAL_LOGO_SRC}
      alt="Epic Drone Tours Official Logo"
      decoding="async"
      className={cn("w-auto object-contain select-none", heightClass, className)}
    />
  );

  if (badgeBg) {
    return (
      <div className="bg-white px-2 py-1 rounded flex items-center justify-center shadow-sm shrink-0">
        {imgElement}
      </div>
    );
  }

  return imgElement;
}
