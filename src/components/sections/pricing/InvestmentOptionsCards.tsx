import JetexTitle from "@/components/kit/JetexTitle";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import RevLogo from "@/components/ui/RevLogo";
import EpicDroneToursLogo from "@/components/ui/EpicDroneToursLogo";

export default function InvestmentOptionsCards() {
  return (
    <section id="pricing" aria-label="Proposal Investment and Division of Labor" className="relative py-[var(--section-space)] text-foreground">
      <div className="mx-auto w-[var(--container)]">
        {/* Header */}
        <div className="mb-[clamp(2.5rem,5vw,4.5rem)] flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-border pb-8">
          <div>
            <div className="flex items-center gap-3 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-4">
              <span>05 / INVESTMENT</span>
              <span>•</span>
              <span className="font-serif italic text-accent font-normal">Pricing & Team Scope</span>
            </div>
            <JetexTitle heavy="PROPOSAL INVESTMENT," serif="built with total clarity" />
          </div>
          <div className="max-w-[24rem]">
            <p className="text-[length:var(--text-body-lg)] leading-[1.45] text-muted-foreground">
              Two transparent production tiers tailored for Porsche San Diego, accompanied by a clear division of team responsibilities.
            </p>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Option 1: Capture Only ($5,000) */}
          <ColorBlockReveal
            flow
            direction="right"
            colorClassName="bg-current"
            delay={0.1}
            className="rounded-[var(--radius-card)]"
            contentClassName="kit-card p-6 lg:p-8 border border-border flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between border-b border-border/50 pb-4">
                <div>
                  <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground font-semibold">Option 1</span>
                  <h3 className="mt-1 text-2xl font-extrabold uppercase tracking-tight font-sans">Video Capture Only</h3>
                </div>
                <div className="text-right">
                  <span className="font-sans text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight">$5,000</span>
                  <p className="font-serif italic text-xs text-muted-foreground">RAW MEDIA HANDOFF</p>
                </div>
              </div>

              <p className="mt-4 text-xs text-muted-foreground leading-relaxed">
                Complete on-site dual camera & FPV flight filming delivering native-resolution unedited 4K 10-bit raw files.
              </p>

              <ul className="mt-6 space-y-3 text-xs text-muted-foreground">
                <li className="flex items-start gap-2.5">
                  <span className="text-accent font-serif text-sm">✦</span>
                  <span>Comprehensive on-site FPV drone and ground camera capture</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-accent font-serif text-sm">✦</span>
                  <span>Delivery of all unedited 4K 10-bit camera & drone files</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-accent font-serif text-sm">✦</span>
                  <span>FAA Part 107 flight authorization & site safety compliance</span>
                </li>
                <li className="flex items-start gap-2.5 opacity-60">
                  <span>•</span>
                  <span>Unedited media handoff without post-production graphics or sound design</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-border/50 flex items-center justify-between font-mono text-xs">
              <span className="text-muted-foreground uppercase tracking-wider">Footage Delivery</span>
              <span className="text-foreground font-semibold">2–3 business days</span>
            </div>
          </ColorBlockReveal>

          {/* Option 2: Capture + Editing ($7,500) */}
          <ColorBlockReveal
            flow
            direction="right"
            colorClassName="bg-current"
            delay={0.2}
            className="rounded-[var(--radius-card)]"
            contentClassName="kit-card p-6 lg:p-8 border-2 border-accent/40 bg-accent/5 flex flex-col justify-between relative overflow-hidden"
          >
            <div>
              <div className="flex items-center justify-between border-b border-border/50 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-bold">Option 2</span>
                    <span className="rounded-full bg-accent/20 px-2 py-0.5 font-mono text-[10px] text-accent font-bold uppercase tracking-wider">
                      Recommended
                    </span>
                  </div>
                  <h3 className="mt-1 text-2xl font-extrabold uppercase tracking-tight font-sans">Video Capture + Editing</h3>
                </div>
                <div className="text-right">
                  <span className="font-sans text-3xl lg:text-4xl font-extrabold text-accent tracking-tight">$7,500</span>
                  <p className="font-serif italic text-xs text-accent">FULL MASTER HERO FILM</p>
                </div>
              </div>

              <p className="mt-4 text-xs text-foreground/90 leading-relaxed">
                Full end-to-end production: complete on-site FPV capture paired with professional editing, color grading, licensed audio, and Porsche dealership wayfinding.
              </p>

              <ul className="mt-6 space-y-3 text-xs text-foreground/90">
                <li className="flex items-start gap-2.5">
                  <span className="text-accent font-serif text-sm">✦</span>
                  <span>Complete on-site FPV drone & camera production</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-accent font-serif text-sm">✦</span>
                  <span>30–60 second polished cinematic master film</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-accent font-serif text-sm">✦</span>
                  <span>DaVinci Resolve color grading & digital video stabilization</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-accent font-serif text-sm">✦</span>
                  <span>Licensed soundtrack & subtle Porsche guest wayfinding graphics</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-accent font-serif text-sm">✦</span>
                  <span>Includes 2 consolidated client feedback revision rounds</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-border/50 flex items-center justify-between font-mono text-xs">
              <span className="text-muted-foreground uppercase tracking-wider">First Cut Delivery</span>
              <span className="text-accent font-bold">7–10 business days</span>
            </div>
          </ColorBlockReveal>
        </div>

        {/* Division of Labor & Team Responsibilities Section */}
        <div className="mt-14">
          <div className="mb-6 border-b border-border pb-4">
            <h3 className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-bold">
              Division of Labor & Partner Scope
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Clear breakdown of operational roles between joint production partners.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* REV Productions Responsibility */}
            <ColorBlockReveal
              flow
              direction="right"
              colorClassName="bg-current"
              delay={0.3}
              className="rounded-[var(--radius-card)]"
              contentClassName="kit-card p-6 border border-border flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 border-b border-border/50 pb-4">
                  <RevLogo size="md" className="h-6 sm:h-8 shrink-0" />
                  <div>
                    <h4 className="font-sans font-bold text-sm uppercase tracking-tight">REV Productions</h4>
                    <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">Project Oversight & Post-Production</p>
                  </div>
                </div>
                <ul className="mt-4 space-y-2.5 text-xs text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-accent font-serif">✦</span>
                    <div>
                      <strong className="text-foreground font-semibold">Project Management:</strong> Overall project coordination, client communication, and production timeline alignment.
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent font-serif">✦</span>
                    <div>
                      <strong className="text-foreground font-semibold">Post-Production & Editing:</strong> Master editing, DaVinci Resolve color grading, audio assembly, and wayfinding graphics (Option 2).
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent font-serif">✦</span>
                    <div>
                      <strong className="text-foreground font-semibold">On-Site Logistics:</strong> Operational scheduling, property access logistics, and on-site client coordination.
                    </div>
                  </li>
                </ul>
              </div>
            </ColorBlockReveal>

            {/* Epic Drone Tours Responsibility */}
            <ColorBlockReveal
              flow
              direction="right"
              colorClassName="bg-current"
              delay={0.4}
              className="rounded-[var(--radius-card)]"
              contentClassName="kit-card p-6 border border-border flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 border-b border-border/50 pb-4">
                  <EpicDroneToursLogo size="md" className="h-6 sm:h-8 shrink-0" />
                  <div>
                    <h4 className="font-sans font-bold text-sm uppercase tracking-tight">Epic Drone Tours</h4>
                    <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">FPV Flight Operations & Filming</p>
                  </div>
                </div>
                <ul className="mt-4 space-y-2.5 text-xs text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-accent font-serif">✦</span>
                    <div>
                      <strong className="text-foreground font-semibold">FPV Flight Planning:</strong> Indoor & outdoor flight path design, waypoint mapping, and safety line-of-sight planning.
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent font-serif">✦</span>
                    <div>
                      <strong className="text-foreground font-semibold">Flight Execution & Safety:</strong> FAA Part 107 airspace compliance, property safety protocols, and precision piloting.
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent font-serif">✦</span>
                    <div>
                      <strong className="text-foreground font-semibold">Cinematic Filming:</strong> Dynamic FPV aerial footage capture and high-speed precision camera maneuvering.
                    </div>
                  </li>
                </ul>
              </div>
            </ColorBlockReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
