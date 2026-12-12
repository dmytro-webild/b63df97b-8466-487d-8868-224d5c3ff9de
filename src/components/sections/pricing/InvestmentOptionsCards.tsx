import JetexTitle from "@/components/kit/JetexTitle";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";

export default function InvestmentOptionsCards() {
  return (
    <section aria-label="Investment Options" className="relative py-[var(--section-space)] text-foreground">
      <div className="mx-auto w-[var(--container)]">
        {/* Header */}
        <div className="mb-[clamp(2.5rem,5vw,4.5rem)] flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-border pb-8">
          <div>
            <div className="flex items-center gap-3 font-mono text-[length:var(--text-label)] uppercase text-muted-foreground mb-4">
              <span>03 / OPTIONS</span>
              <span>•</span>
              <span className="font-serif italic text-accent font-normal">Proposed Investment</span>
            </div>
            <JetexTitle heavy="TWO WAYS TO BRING" serif="the experience to life" />
          </div>
          <p className="max-w-[26rem] text-[length:var(--text-body-lg)] text-muted-foreground">
            Both options cover the same guest route. Choose capture only for your internal creative team, or the finished film for playback.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* OPTION 1 */}
          <ColorBlockReveal flow direction="right" colorClassName="bg-current" delay={0.1} className="rounded-[var(--radius-card)]" contentClassName="kit-card flex flex-col justify-between p-8 border border-border h-full relative">
            <div className="absolute inset-x-0 top-0 h-px bg-current opacity-25" />
            <div>
              <div className="flex items-start justify-between">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground font-semibold">Option 1</span>
                  <h3 className="mt-1 text-2xl font-extrabold uppercase tracking-tight font-sans">Video capture only</h3>
                </div>
                <div className="text-right">
                  <span className="text-3xl lg:text-4xl font-extrabold tracking-tight font-sans text-foreground">$3,000</span>
                  <p className="text-[10px] font-mono text-muted-foreground uppercase mt-0.5">proposed project fee · USD</p>
                </div>
              </div>

              <div className="mt-8 border-t border-border/60 pt-4">
                <p className="font-mono text-[11px] text-muted-foreground uppercase pb-2 tracking-wider">
                  Included Deliverables
                </p>
                <ul className="space-y-3 text-sm text-foreground/90">
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-serif">✦</span>
                    <span>Complete on-site FPV aerial & micro drone camera filming of guest route (up to 6 hours).</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-serif">✦</span>
                    <span>Full pre-production flight planning, safety protocols, and FAA compliance.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-serif">✦</span>
                    <span>Native-resolution 10-bit RAW footage handoff within 2–3 business days.</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8 border-t border-border pt-4">
              <div className="flex justify-between items-center font-mono text-sm font-semibold text-foreground">
                <span>Total · original footage only</span>
                <span className="text-foreground">$3,000</span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground border-t border-border/30 pt-3">
                Unedited RAW footage delivered directly to your internal creative team without graphics, music, or baked-in color grades.
              </p>
            </div>
          </ColorBlockReveal>

          {/* OPTION 2 */}
          <ColorBlockReveal flow direction="right" colorClassName="bg-current" delay={0.2} className="rounded-[var(--radius-card)]" contentClassName="kit-card flex flex-col justify-between p-8 border-2 border-accent/60 bg-accent/5 h-full relative">
            <div className="absolute inset-x-0 top-0 h-[2px] bg-accent opacity-90" />
            <div>
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs uppercase tracking-wider text-accent font-semibold">Option 2</span>
                    <span className="font-serif italic text-xs text-accent font-normal">
                      RECOMMENDED
                    </span>
                  </div>
                  <h3 className="mt-1 text-2xl font-extrabold uppercase tracking-tight font-sans">Video capture + editing</h3>
                </div>
                <div className="text-right">
                  <span className="text-3xl lg:text-4xl font-extrabold tracking-tight font-sans text-accent">$6,000</span>
                  <p className="text-[10px] font-mono text-muted-foreground uppercase mt-0.5">proposed project fee · USD</p>
                </div>
              </div>

              <div className="mt-8 border-t border-border/60 pt-4">
                <p className="font-mono text-[11px] text-accent uppercase pb-2 tracking-wider">
                  Included Deliverables
                </p>
                <ul className="space-y-3 text-sm text-foreground/90">
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-serif">✦</span>
                    <span>Complete capture-only package with full on-site FPV production.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-serif">✦</span>
                    <span>Cinema-grade post-production: DaVinci color grading, stabilization, and seamless invisible transitions.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-serif">✦</span>
                    <span>Licensed commercial score, subtle typographic wayfinding labels, and two consolidated revision rounds.</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8 border-t border-border pt-4">
              <div className="flex justify-between items-center font-mono text-sm font-semibold text-foreground">
                <span>Total · finished master film</span>
                <span className="text-accent text-lg">$6,000</span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground border-t border-border/30 pt-3">
                Turnkey cinematic welcome video ready for immediate digital and showroom display. Delivery within 7–10 business days.
              </p>
            </div>
          </ColorBlockReveal>
        </div>
      </div>
    </section>
  );
}
