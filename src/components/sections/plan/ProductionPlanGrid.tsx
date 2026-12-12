import JetexTitle from "@/components/kit/JetexTitle";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";

export default function ProductionPlanGrid() {
  return (
    <section aria-label="Production Plan" className="relative py-[var(--section-space)] text-foreground">
      <div className="mx-auto w-[var(--container)]">
        {/* Header */}
        <div className="mb-[clamp(2.5rem,5vw,4.5rem)] flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-border pb-8">
          <div>
            <div className="flex items-center gap-3 font-mono text-[length:var(--text-label)] uppercase text-muted-foreground mb-4">
              <span>02 / DELIVERY</span>
              <span>•</span>
              <span className="font-serif italic text-accent font-normal">Production Plan</span>
            </div>
            <JetexTitle heavy="A FOCUSED PRODUCTION," serif="built around the visit" />
          </div>
          <div className="max-w-[24rem]">
            <p className="text-[length:var(--text-body-lg)] text-muted-foreground">
              A 45-second cinematic hero film built around the guest experience.
            </p>
          </div>
        </div>

        {/* Deliverable Comparison Cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Capture Only */}
          <ColorBlockReveal flow direction="right" colorClassName="bg-current" delay={0.1} className="rounded-[var(--radius-card)]" contentClassName="kit-card p-6 border border-border flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase text-muted-foreground font-semibold">Package A</span>
                <span className="font-serif italic text-xs text-muted-foreground">RAW MEDIA</span>
              </div>
              <h3 className="mt-2 text-xl font-extrabold uppercase tracking-tight font-sans">Capture Only</h3>
              <ul className="mt-4 space-y-2 text-xs text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-accent font-serif">✦</span>
                  <span>On-site filming with dual-pilot camera & FPV drone equipment.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent font-serif">✦</span>
                  <span>All original 4K 10-bit RAW footage handoff.</span>
                </li>
                <li className="flex items-start gap-2 opacity-60">
                  <span>•</span>
                  <span>Unedited raw media without post-production graphics.</span>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-3 border-t border-border/50 flex items-center justify-between font-mono text-xs">
              <span className="text-muted-foreground uppercase">Handoff</span>
              <span className="text-foreground font-medium">2–3 business days</span>
            </div>
          </ColorBlockReveal>

          {/* Capture + Editing */}
          <ColorBlockReveal flow direction="right" colorClassName="bg-current" delay={0.2} className="rounded-[var(--radius-card)]" contentClassName="kit-card p-6 border-2 border-accent/40 bg-accent/5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase text-accent font-semibold">Package B (Recommended)</span>
                <span className="font-serif italic text-xs text-accent">FULL MASTER</span>
              </div>
              <h3 className="mt-2 text-xl font-extrabold uppercase tracking-tight font-sans">Capture + Editing</h3>
              <ul className="mt-4 space-y-2 text-xs text-foreground/90">
                <li className="flex items-start gap-2">
                  <span className="text-accent font-serif">✦</span>
                  <span>Polished master film with stabilization & DaVinci color grade.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent font-serif">✦</span>
                  <span>Licensed music track & subtle wayfinding labels.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent font-serif">✦</span>
                  <span>Includes two consolidated revision rounds.</span>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-3 border-t border-border/50 flex items-center justify-between font-mono text-xs">
              <span className="text-muted-foreground uppercase">First Cut</span>
              <span className="text-accent font-medium">7–10 business days</span>
            </div>
          </ColorBlockReveal>
        </div>

        {/* Key Logistics Specifications Table */}
        <div className="mt-12">
          <h3 className="font-mono text-xs uppercase text-accent tracking-wider font-semibold">Production Operations</h3>
          <div className="mt-4 divide-y divide-border border-y border-border">
            <div className="py-4 grid grid-cols-1 gap-1 lg:grid-cols-4 lg:items-center">
              <span className="font-mono text-xs uppercase text-muted-foreground">Target Window</span>
              <p className="lg:col-span-3 text-xs text-foreground">
                Late December 2026 / Early January 2027 (aligned with dealership schedule).
              </p>
            </div>
            <div className="py-4 grid grid-cols-1 gap-1 lg:grid-cols-4 lg:items-center">
              <span className="font-mono text-xs uppercase text-muted-foreground">On-Site Time</span>
              <p className="lg:col-span-3 text-xs text-foreground">
                5–6 hours on-site during low-traffic window.
              </p>
            </div>
            <div className="py-4 grid grid-cols-1 gap-1 lg:grid-cols-4 lg:items-center">
              <span className="font-mono text-xs uppercase text-muted-foreground">Safety & Permits</span>
              <p className="lg:col-span-3 text-xs text-foreground">
                FAA Part 107 certified operations; full property permission & airspace clearances.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}