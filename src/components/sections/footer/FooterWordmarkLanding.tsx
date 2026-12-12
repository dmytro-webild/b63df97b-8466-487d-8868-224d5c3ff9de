import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import ContourLinesBackground from "@/components/backgrounds/ContourLinesBackground";
import CoBrandedLogos from "@/components/ui/CoBrandedLogos";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Link = { text: string; href?: string };

type FooterWordmarkLandingProps = {
  brand?: string;
  links?: Link[];
  tagline?: string;
  copyright?: string;
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_LINKS: Link[] = [
  { text: "Guest Route (01–08)", href: "#route" },
  { text: "Production Plan", href: "#plan" },
  { text: "Investment Options", href: "#options" },
  { text: "REV Portfolio", href: "https://www.revvideoproductions.com/" },
];

export default function FooterWordmarkLanding({
  brand = "Rev Productions × Porsche",
  links = DEFAULT_LINKS,
  tagline = "Sophisticated luxury multiplied by exceptional performance. Prepared December 10, 2026.",
  copyright = "© 2026 REV Productions. Proposal Draft for Ismail's Review · Porsche San Diego.",
  ariaLabel = "Footer",
  className,
}: FooterWordmarkLandingProps) {
  const brandParts = brand.split(" × ");
  const heavy = brandParts[0] ? brandParts[0] : brand;
  const serif = brandParts[1] ? `× ${brandParts[1]}` : undefined;

  return (
    <footer aria-label={ariaLabel} className={cn("relative bg-secondary px-[0.8125rem] pb-[0.8125rem] pt-[clamp(2rem,4vw,3.5rem)] text-secondary-foreground", className)}>
      <div className="relative isolate overflow-hidden rounded-[var(--radius-card)] bg-deep text-foreground border border-border">
        <div aria-hidden="true" className="kit-pattern !absolute">
          <ContourLinesBackground className="text-foreground/10" seed={12} />
        </div>
        <div className="relative overflow-hidden py-[clamp(3.5rem,7vw,5.5rem)] text-foreground">
          <div className="relative mx-auto flex w-[var(--container)] flex-col items-center">
            <div className="mb-6">
              <CoBrandedLogos variant="footer" size="md" />
            </div>
            <JetexTitle heavy={heavy} serif={serif} align="center" className="text-[length:var(--text-display)]" />

            {links.length > 0 && (
              <nav aria-label="Footer links" className="mt-[clamp(2rem,4vw,3.5rem)] flex flex-wrap justify-center gap-x-8 gap-y-3">
                {links.map((link, index) => (
                  <a
                    key={index}
                    href={link.href ?? "#"}
                    className="font-sans text-[length:var(--text-h3)] font-extrabold uppercase leading-[1.05] tracking-tight [font-stretch:78%] transition-opacity duration-300 hover:text-accent hover:opacity-100"
                  >
                    {link.text}
                  </a>
                ))}
              </nav>
            )}

            {(tagline || copyright) && (
              <div className="mt-[clamp(3rem,6vw,5rem)] flex w-full flex-col items-center gap-3 border-t border-border/40 pt-6 text-center text-[length:var(--text-small)] text-muted-foreground">
                {tagline && <p className="max-w-[36rem] text-balance font-serif italic text-muted-foreground/80">{tagline}</p>}
                {copyright && <p className="font-mono text-xs uppercase tracking-wider">{copyright}</p>}
              </div>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
