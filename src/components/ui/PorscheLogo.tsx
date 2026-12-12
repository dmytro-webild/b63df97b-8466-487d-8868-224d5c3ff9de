import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type PorscheLogoProps = {
  variant?: "crest" | "wordmark" | "combined";
  className?: string;
  size?: "sm" | "md" | "lg";
};

export default function PorscheLogo({ variant = "combined", className, size = "md" }: PorscheLogoProps) {
  const sizeClasses = {
    sm: "h-5",
    md: "h-7",
    lg: "h-10",
  }[size];

  if (variant === "wordmark") {
    return (
      <svg
        viewBox="0 0 440 40"
        fill="currentColor"
        aria-label="Porsche"
        className={cn("w-auto h-5 tracking-widest text-foreground", sizeClasses, className)}
      >
        <g textAnchor="middle" transform="translate(0, 30)">
          <text
            x="220"
            y="0"
            fontFamily="'Mona Sans', system-ui, -apple-system, sans-serif"
            fontWeight="900"
            fontSize="30"
            letterSpacing="0.45em"
            fill="currentColor"
          >
            PORSCHE
          </text>
        </g>
      </svg>
    );
  }

  if (variant === "crest") {
    return (
      <svg
        viewBox="0 0 100 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Porsche Crest"
        className={cn("w-auto h-7 shrink-0", sizeClasses, className)}
      >
        {/* Shield outline */}
        <path
          d="M50 5 L90 5 C90 5 93 65 50 115 C7 65 10 5 10 5 Z"
          fill="#D4AF37"
          stroke="currentColor"
          strokeWidth="2"
        />
        {/* Top banner with PORSCHE */}
        <path d="M14 14 H86 V30 H14 Z" fill="#111111" />
        <text x="50" y="26" textAnchor="middle" fill="#D4AF37" fontSize="10" fontWeight="900" letterSpacing="2.5">
          PORSCHE
        </text>

        {/* Top-left quadrant bars */}
        <path d="M15 34 H48 V65 H15 Z" fill="#D4AF37" />
        <path d="M17 37 H46 V43 H17 Z" fill="#CC0000" />
        <path d="M17 46 H46 V52 H17 Z" fill="#111111" />
        <path d="M17 55 H46 V61 H17 Z" fill="#CC0000" />

        {/* Top-right quadrant bars */}
        <path d="M52 34 H85 V65 H52 Z" fill="#D4AF37" />
        <path d="M54 37 H83 V43 H54 Z" fill="#111111" />
        <path d="M54 46 H83 V52 H54 Z" fill="#CC0000" />
        <path d="M54 55 H83 V61 H54 Z" fill="#111111" />

        {/* Bottom-left quadrant bars */}
        <path d="M15 67 H48 V94 L38 102 H15 Z" fill="#D4AF37" />
        <path d="M17 70 H46 V76 H17 Z" fill="#111111" />
        <path d="M17 79 H46 V85 H17 Z" fill="#CC0000" />
        <path d="M17 88 H41 V94 H17 Z" fill="#111111" />

        {/* Bottom-right quadrant bars */}
        <path d="M52 67 H85 V94 L62 102 H52 Z" fill="#D4AF37" />
        <path d="M54 70 H83 V76 H54 Z" fill="#CC0000" />
        <path d="M54 79 H83 V85 H54 Z" fill="#111111" />
        <path d="M54 88 H79 V94 H54 Z" fill="#CC0000" />

        {/* Center shield & Stuttgart horse */}
        <path d="M37 46 H63 V76 L50 85 L37 76 Z" fill="#D4AF37" stroke="#111111" strokeWidth="1.5" />
        <path
          d="M51 53 C49 53 47 55 46 57 C45 59 47 61 49 61 L51 63 C49 65 45 67 45 71 C45 74 48 75 51 73 C53 71 54 68 54 65 C54 62 53 59 54 56 Z"
          fill="#111111"
        />
      </svg>
    );
  }

  return (
    <div className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <PorscheLogo variant="crest" size={size} />
      <span className="font-sans font-black tracking-[0.25em] text-foreground uppercase text-xs lg:text-sm">
        PORSCHE
      </span>
    </div>
  );
}
