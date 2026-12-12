"use client";

import { useState } from "react";
import JetexTitle from "@/components/kit/JetexTitle";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import CoBrandedLogos from "@/components/ui/CoBrandedLogos";

export default function InvestmentOptionsCards() {
  const [viewMode, setViewMode] = useState<"priced" | "unpriced">("priced");

  return (
    <section aria-label="Investment Options & Production Scope" className="relative py-[var(--section-space)] text-foreground">
      <div className="mx-auto w-[var(--container)]">
        {/* Header */}
        <div className="mb-[clamp(2.5rem,5vw,4.5rem)] flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-border pb-8">
          <div>
            <div className="flex flex-wrap items-center gap-3 font-mono text-[length:var(--text-label)] uppercase text-muted-foreground mb-4">
              <span>03 / PROPOSAL OPTIONS</span>
              <span>•</span>
              <span className="font-serif italic text-accent font-normal">Porsche San Diego Collaboration</span>
            </div>
            <JetexTitle heavy="PRODUCTION PROPOSAL" serif="co-branded options" />
            <div className="mt-4">
              <CoBrandedLogos variant="hero" size="sm" />
            </div>
          </div>
          
          <div className="flex flex-col items-start lg:items-end gap-4">
            <p className="max-w-[28rem] text-[length:var(--text-body-lg)] text-muted-foreground lg:text-right">
              Presented jointly by REV Productions &amp; Epic Drone Tours. Toggle between the pricing-inclusive proposal and the deliverables-only proposal.
            </p>

            {/* Version Toggle Control */}
            <div className="inline-flex items-center rounded-full bg-card p-1 border border-border/80 shadow-md">
              <button
                type="button"
                onClick={() => setViewMode("priced")}
                className={`px-4 py-2 text-xs font-mono font-semibold uppercase tracking-wider rounded-full transition-all duration-300 ${
                  viewMode === "priced"
                    ? "bg-primary text-primary-foreground shadow"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Version 1: With Pricing ($3k / $6k)
              </button>
              <button
                type="button"
                onClick={() => setViewMode("unpriced")}
                className={`px-4 py-2 text-xs font-mono font-semibold uppercase tracking-wider rounded-full transition-all duration-300 ${
                  viewMode === "unpriced"
                    ? "bg-primary text-primary-foreground shadow"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Version 2: Scope Only (No Price Points)
              </button>
            </div>
          </div>
        </div>

        {/* Status Badge */}
        <div className="mb-8 flex items-center justify-between font-mono text-xs text-muted-foreground uppercase tracking-widest border-l-2 border-accent pl-4 py-1">
          <span>
            {viewMode === "priced"
              ? "Showing Version 1 — Standard Investment Breakdown ($3,000 / $6,000)"
              : "Showing Version 2 — Deliverables & Scope Proposal (Price Points Excluded)"}
          </span>
          <span className="hidden sm:inline text-accent font-serif italic text-sm font-normal">
            REV PRODUCTIONS × EPIC DRONE TOURS
          </span>
        </div>

        {/* Pricing / Proposal Cards Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* OPTION 1 */}
          <ColorBlockReveal
            flow
            direction="right"
            colorClassName="bg-current"
            delay={0.1}
            className="rounded-[var(--radius-card)]"
            contentClassName="kit-card flex flex-col justify-between p-8 border border-border h-full relative"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-current opacity-25" />
            <div>
              <div className="flex items-start justify-between">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                    Proposal Scope 01
                  </span>
                  <h3 className="mt-1 text-2xl font-extrabold uppercase tracking-tight font-sans">
                    Video Capture Only
                  </h3>
                  <p className="font-mono text-[11px] text-muted-foreground uppercase mt-1">
                    Joint Production: REV × Epic Drone Tours
                  </p>
                </div>
                <div className="text-right">
                  {viewMode === "priced" ? (
                    <>
                      <span className="text-3xl lg:text-4xl font-extrabold tracking-tight font-sans text-foreground">
                        $3,000
                      </span>
                      <p className="text-[10px] font-mono text-muted-foreground uppercase mt-0.5">
                        project fee · USD
                      </p>
                    </>
                  ) : (
                    <>
                      <span className="inline-block px-3 py-1 bg-muted border border-border text-foreground font-mono text-xs uppercase font-bold tracking-wider rounded">
                        Raw Handoff
                      </span>
                      <p className="text-[10px] font-mono text-muted-foreground uppercase mt-1">
                        Turnkey Flight Scope
                      </p>
                    </>
                  )}
                </div>
              </div>

              <div className="mt-8 border-t border-border/60 pt-4">
                <p className="font-mono text-[11px] text-muted-foreground uppercase pb-2 tracking-wider">
                  Included Production Deliverables
                </p>
                <ul className="space-y-3 text-sm text-foreground/90">
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-serif">✦</span>
                    <span>
                      Complete on-site FPV aerial &amp; micro drone camera filming of guest route led by REV &amp; Epic Drone Tours (up to 6 hours).
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-serif">✦</span>
                    <span>
                      Dual-pilot operation: FAA Part 107 certification, local San Diego airspace authorization, and facility safety compliance.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-serif">✦</span>
                    <span>
                      Native-resolution 10-bit RAW 4K high-bitrate footage handoff delivered within 2–3 business days.
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8 border-t border-border pt-4">
              <div className="flex justify-between items-center font-mono text-sm font-semibold text-foreground">
                <span>Deliverable Summary</span>
                <span>{viewMode === "priced" ? "$3,000" : "Raw Media Handoff"}</span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground border-t border-border/30 pt-3">
                Unedited RAW footage delivered directly to Porsche’s internal creative team without graphics, music, or baked-in color grades.
              </p>
            </div>
          </ColorBlockReveal>

          {/* OPTION 2 */}
          <ColorBlockReveal
            flow
            direction="right"
            colorClassName="bg-current"
            delay={0.2}
            className="rounded-[var(--radius-card)]"
            contentClassName="kit-card flex flex-col justify-between p-8 border-2 border-accent/60 bg-accent/5 h-full relative"
          >
            <div className="absolute inset-x-0 top-0 h-[2px] bg-accent opacity-90" />
            <div>
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                      Proposal Scope 02
                    </span>
                    <span className="font-serif italic text-xs text-accent font-normal">
                      RECOMMENDED
                    </span>
                  </div>
                  <h3 className="mt-1 text-2xl font-extrabold uppercase tracking-tight font-sans">
                    Video Capture + Editing
                  </h3>
                  <p className="font-mono text-[11px] text-accent uppercase mt-1 font-medium">
                    Full Master Production: REV × Epic Drone Tours
                  </p>
                </div>
                <div className="text-right">
                  {viewMode === "priced" ? (
                    <>
                      <span className="text-3xl lg:text-4xl font-extrabold tracking-tight font-sans text-accent">
                        $6,000
                      </span>
                      <p className="text-[10px] font-mono text-muted-foreground uppercase mt-0.5">
                        project fee · USD
                      </p>
                    </>
                  ) : (
                    <>
                      <span className="inline-block px-3 py-1 bg-accent/20 border border-accent/40 text-accent font-mono text-xs uppercase font-bold tracking-wider rounded">
                        Turnkey Master
                      </span>
                      <p className="text-[10px] font-mono text-muted-foreground uppercase mt-1">
                        Full Post-Production
                      </p>
                    </>
                  )}
                </div>
              </div>

              <div className="mt-8 border-t border-border/60 pt-4">
                <p className="font-mono text-[11px] text-accent uppercase pb-2 tracking-wider">
                  Included Master Deliverables
                </p>
                <ul className="space-y-3 text-sm text-foreground/90">
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-serif">✦</span>
                    <span>
                      Complete joint FPV drone production package with dual-pilot coverage from REV &amp; Epic Drone Tours.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-serif">✦</span>
                    <span>
                      Cinema-grade post-production: DaVinci color grading matched to Porsche luxury vehicle finishes, gyro stabilization, and invisible speed ramps.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-serif">✦</span>
                    <span>
                      Licensed commercial sound design, subtle Porsche dealership wayfinding overlays, and two consolidated revision rounds.
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8 border-t border-border pt-4">
              <div className="flex justify-between items-center font-mono text-sm font-semibold text-foreground">
                <span>Deliverable Summary</span>
                <span className="text-accent text-lg">{viewMode === "priced" ? "$6,000" : "Finished Film Master"}</span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground border-t border-border/30 pt-3">
                Turnkey cinematic welcome video ready for immediate digital, website, and showroom display. Delivery within 7–10 business days.
              </p>
            </div>
          </ColorBlockReveal>
        </div>
      </div>
    </section>
  );
}
