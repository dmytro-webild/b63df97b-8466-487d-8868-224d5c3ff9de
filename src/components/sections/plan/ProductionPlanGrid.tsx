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
          <div className="max-w-[26rem]">
            <p className="text-[length:var(--text-body-lg)] text-muted-foreground">
              The recommendation is a <strong className="text-foreground font-semibold">45-second hero film</strong>, within the requested 30–60 second range.
            </p>
          </div>
        </div>

        {/* Deliverable Comparison Cards */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Capture Only */}
          <ColorBlockReveal flow direction="right" colorClassName="bg-current" delay={0.1} className="rounded-[var(--radius-card)]" contentClassName="kit-card p-8 h-full flex flex-col justify-between border border-border">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase text-muted-foreground font-semibold">Delivery Package A</span>
                <span className="font-serif italic text-xs text-muted-foreground">RAW FOOTAGE</span>
              </div>
              <h3 className="mt-3 text-2xl font-extrabold uppercase tracking-tight font-sans">Capture Only</h3>
              <ul className="mt-6 space-y-4 text-sm text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="text-accent font-serif">✦</span>
                  <span>On-site filming with required camera and drone equipment and production crew.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent font-serif">✦</span>
                  <span>All usable original footage, delivered in native resolution and frame rate.</span>
                </li>
                <li className="flex items-start gap-3 opacity-60">
                  <span>•</span>
                  <span>No edit, music, graphics or baked-in effects.</span>
                </li>
              </ul>
            </div>
            <div className="mt-8 pt-4 border-t border-border/50 flex items-center justify-between font-mono text-xs">
              <span className="text-muted-foreground uppercase">Handoff Estimate</span>
              <span className="text-foreground font-medium">2–3 business days after filming</span>
            </div>
          </ColorBlockReveal>

          {/* Capture + Editing */}
          <ColorBlockReveal flow direction="right" colorClassName="bg-current" delay={0.2} className="rounded-[var(--radius-card)]" contentClassName="kit-card p-8 h-full flex flex-col justify-between border-2 border-accent/40 bg-accent/5">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase text-accent font-semibold">Delivery Package B (Recommended)</span>
                <span className="font-serif italic text-xs text-accent">FULL MASTER</span>
              </div>
              <h3 className="mt-3 text-2xl font-extrabold uppercase tracking-tight font-sans">Capture + Editing</h3>
              <ul className="mt-6 space-y-4 text-sm text-foreground/90">
                <li className="flex items-start gap-3">
                  <span className="text-accent font-serif">✦</span>
                  <span>One polished high-resolution master with stabilization, color correction and concealed transitions.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent font-serif">✦</span>
                  <span>Licensed instrumental music and subtle wayfinding labels.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent font-serif">✦</span>
                  <span>Two consolidated revision rounds included.</span>
                </li>
              </ul>
            </div>
            <div className="mt-8 pt-4 border-t border-border/50 flex items-center justify-between font-mono text-xs">
              <span className="text-muted-foreground uppercase">First Cut Estimate</span>
              <span className="text-accent font-medium">7–10 business days after filming</span>
            </div>
          </ColorBlockReveal>
        </div>

        {/* Key Logistics Specifications Table */}
        <div className="mt-16">
          <h3 className="font-mono text-xs uppercase text-accent tracking-wider font-semibold">Production Operations & Safety</h3>
          <div className="mt-6 divide-y divide-border border-y border-border">
            {/* Row 1 */}
            <div className="py-5 grid grid-cols-1 gap-2 lg:grid-cols-4 lg:items-center">
              <span className="font-mono text-xs uppercase text-muted-foreground">Target Window</span>
              <p className="lg:col-span-3 text-sm text-foreground">
                Late December 2026 / early January 2027; exact date to be confirmed with dealership and crew schedules.
              </p>
            </div>
            {/* Row 2 */}
            <div className="py-5 grid grid-cols-1 gap-2 lg:grid-cols-4 lg:items-center">
              <span className="font-mono text-xs uppercase text-muted-foreground">On-Site Time</span>
              <p className="lg:col-span-3 text-sm text-foreground">
                Estimated 5–6 hours for the route, setup and filming; schedule a low-traffic window to reduce disruption.
              </p>
            </div>
            {/* Row 3 */}
            <div className="py-5 grid grid-cols-1 gap-2 lg:grid-cols-4 lg:items-center">
              <span className="font-mono text-xs uppercase text-muted-foreground">Safety & Access</span>
              <p className="lg:col-span-3 text-sm text-foreground leading-relaxed">
                Commercial drone work is planned with a Part 107-certified pilot. Before production, confirm certificate currency, property permission and any required airspace authorization. No flight over guests or moving vehicles.
              </p>
            </div>
            {/* Row 4 */}
            <div className="py-5 grid grid-cols-1 gap-2 lg:grid-cols-4 lg:items-center">
              <span className="font-mono text-xs uppercase text-muted-foreground">Additional Costs</span>
              <p className="lg:col-span-3 text-sm text-muted-foreground">
                Any permit, venue-control, overtime or alternate-format costs will be identified and approved before work begins.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
