import JetexTitle from "@/components/kit/JetexTitle";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import Media from "@/components/kit/Media";
import CharacterStaggerButton from "@/components/library/osmo/buttons/CharacterStaggerButton";

export default function PortfolioShowcase() {
  return (
    <section aria-label="Selected Work & Portfolio" className="relative py-[var(--section-space)] text-foreground">
      <div className="mx-auto w-[var(--container)]">
        {/* Header */}
        <div className="mb-[clamp(2.5rem,5vw,4.5rem)] flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-border pb-8">
          <div>
            <div className="flex items-center gap-3 font-mono text-[length:var(--text-label)] uppercase text-muted-foreground mb-4">
              <span>04 / SELECTED WORK</span>
              <span>•</span>
              <span className="font-serif italic text-accent font-normal">REV Productions Portfolio</span>
            </div>
            <JetexTitle heavy="CINEMATIC PROPERTY," serif="and aerial drone work" />
          </div>
          <div className="flex flex-wrap gap-4">
            <CharacterStaggerButton
              unstyled
              text="Visit revvideoproductions.com"
              href="https://www.revvideoproductions.com/"
              className="btn-primary"
            />
            <CharacterStaggerButton
              unstyled
              text="Instagram @revvideoproductions"
              href="https://www.instagram.com/revvideoproductions/"
              className="btn-secondary"
            />
          </div>
        </div>

        {/* Video & Feature Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-8">
            <ColorBlockReveal
              flow
              direction="right"
              colorClassName="bg-current"
              delay={0.1}
              className="rounded-[var(--radius-card)] h-full"
              contentClassName="relative aspect-video w-full overflow-hidden rounded-[var(--radius-image)] border border-border bg-card shadow-2xl h-full min-h-[18rem]"
            >
              <Media
                src="https://www.dropbox.com/scl/fi/5h8hwg0dyc66ginycuqti/282-Neptune-Av-_-FPV-Cinematic-Video-2nd-video-v5_2_prob4.mp4?rlkey=sl9jzx95hd5tr9psfoq5kmk54&st=cvm7u7nn&raw=1"
                alt="REV Productions FPV Drone Flythrough & Luxury Property Video"
                className="size-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end p-6 lg:p-8">
                <span className="font-mono text-xs uppercase text-accent tracking-widest font-semibold">
                  Cinematic Precision In Motion
                </span>
                <h3 className="text-xl lg:text-2xl font-extrabold uppercase text-white mt-1 font-sans">
                  FPV Drone & High-End Luxury Property Reels
                </h3>
                <p className="text-sm text-gray-300 mt-2 max-w-xl leading-relaxed">
                  Smooth, stabilized indoor navigation combined with high-speed aerial exterior fly-throughs.
                </p>
              </div>
            </ColorBlockReveal>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-between gap-4">
            <ColorBlockReveal flow direction="right" colorClassName="bg-current" delay={0.15} className="rounded-[var(--radius-card)] flex-1" contentClassName="kit-card p-6 border border-border h-full flex flex-col justify-center">
              <span className="font-mono text-xs uppercase text-accent font-semibold">01 / Proximity Flight</span>
              <h4 className="mt-2 text-lg font-extrabold uppercase font-sans">Indoor & Outdoor Seamless Flow</h4>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                Navigating tight interior spaces, showrooms, and service areas with custom lightweight micro-drones.
              </p>
            </ColorBlockReveal>

            <ColorBlockReveal flow direction="right" colorClassName="bg-current" delay={0.25} className="rounded-[var(--radius-card)] flex-1" contentClassName="kit-card p-6 border border-border h-full flex flex-col justify-center">
              <span className="font-mono text-xs uppercase text-muted-foreground font-semibold">02 / Dynamic Framing</span>
              <h4 className="mt-2 text-lg font-extrabold uppercase font-sans">Restrained & Elegant Motion</h4>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                Clean framing with concealed edits at natural turns to maintain a single continuous guest journey.
              </p>
            </ColorBlockReveal>

            <ColorBlockReveal flow direction="right" colorClassName="bg-current" delay={0.35} className="rounded-[var(--radius-card)] flex-1" contentClassName="kit-card p-6 border border-border h-full flex flex-col justify-center">
              <span className="font-mono text-xs uppercase text-accent font-semibold">03 / Color & Master</span>
              <h4 className="mt-2 text-lg font-extrabold uppercase font-sans">DaVinci Color Grade</h4>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                Custom color pipeline engineered to match Porsche luxury vehicle paint finishes and lighting environment.
              </p>
            </ColorBlockReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
