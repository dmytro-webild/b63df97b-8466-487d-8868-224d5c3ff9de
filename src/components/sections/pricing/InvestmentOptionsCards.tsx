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
            <div className="flex items-center gap-3 font-mono text-[length:var(--text-label)] uppercase text-muted-foreground mb-4">
              <span>03 / PROPOSAL OPTIONS</span>
              <span>•</span>
              <span className="font-serif italic text-accent font-normal">Porsche San Diego Collaboration</span>
            </div>
            <JetexTitle heavy="PRODUCTION PROPOSAL," serif="co-branded options" />
            <div className="mt-4">
              <CoBrandedLogos variant="hero" size="sm" />
            </div>
          </div>
          
          <div className="flex flex-col items-start lg:items-end gap-3">
            {/* Version Toggle Control */}
            <div className="inline-flex items-center rounded-[var(--radius-button)] bg-card p-1 border border-border shadow-sm">
              <button
                type="button"
                onClick={() => setViewMode("priced")}
                className={`px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider rounded-[var(--radius-button)] transition-colors duration-300 ${
                  viewMode === "priced"
                    ? "bg-accent text-accent-foreground font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                With Pricing ($5k / $7.5k)
              </button>
              <button
                type="button"
                onClick={() => setViewMode("unpriced")}
                className={`px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider rounded-[var(--radius-button)] transition-colors duration-300 ${
                  viewMode === "unpriced"
                    ? "bg-accent text-accent-foreground font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Scope Only
              </button>
            </div>
          </div>
        </div>

        {/* Team Responsibilities & Division */}
        <div className="mb-8 kit-card border border-border p-5 md:p-6 rounded-[var(--radius-card)]">
          <h4 className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-4 font-semibold flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
            Co-Production Division
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* REV Productions */}
            <div className="flex flex-col gap-2 rounded-[var(--radius-card)] border border-border/60 bg-background/50 p-4">
              <div className="flex items-center justify-between border-b border-border/50 pb-2">
                <span className="font-sans font-extrabold uppercase text-xs tracking-tight text-foreground flex items-center gap-1.5">
                  <span className="text-accent font-serif">✦</span> REV Productions
                </span>
                <span className="font-mono text-[10px] text-accent uppercase font-semibold">
                  Management & Post-Production
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Overall project management, master editing, color grading, sound design, and on-site logistics.
              </p>
            </div>

            {/* Epic Drone Tours */}
            <div className="flex flex-col gap-2 rounded-[var(--radius-card)] border border-border/60 bg-background/50 p-4">
              <div className="flex items-center justify-between border-b border-border/50 pb-2">
                <span className="font-sans font-extrabold uppercase text-xs tracking-tight text-foreground flex items-center gap-1.5">
                  <span className="text-accent font-serif">✦</span> Epic Drone Tours
                </span>
                <span className="font-mono text-[10px] text-accent uppercase font-semibold">
                  Flight & Filming Ops
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                FPV flight planning, Part 107 flight execution, airspace authorization, and aerial filming.
              </p>
            </div>
          </div>
        </div>

        {/* Pricing / Proposal Cards Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* OPTION 1 */}
          <ColorBlockReveal
            flow
            direction="right"
            colorClassName="bg-current"
            delay={0.1}
            className="rounded-[var(--radius-card)]"
            contentClassName="kit-card flex flex-col justify-between p-6 border border-border h-full relative rounded-[var(--radius-card)]"
          >
            <div>
              <div className="flex items-start justify-between">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                    Scope 01
                  </span>
                  <h3 className="mt-1 text-xl font-extrabold uppercase tracking-tight font-sans">
                    Video Capture Only
                  </h3>
                  <p className="font-mono text-[10px] text-muted-foreground uppercase mt-0.5">
                    REV × Epic Drone Tours
                  </p>
                </div>
                <div className="text-right">
                  {viewMode === "priced" ? (
                    <span className="text-3xl font-extrabold tracking-tight font-sans text-foreground">
                      $5,000
                    </span>
                  ) : (
                    <span className="inline-block px-2.5 py-0.5 bg-muted border border-border text-foreground font-mono text-xs uppercase font-bold rounded-[var(--radius-button)]">
                      Raw Handoff
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-6 border-t border-border/60 pt-3">
                <ul className="space-y-2 text-xs text-foreground/90">
                  <li className="flex items-start gap-2">
                    <span className="text-accent font-serif">✦</span>
                    <span>FPV flight planning, execution & filming by Epic Drone Tours.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent font-serif">✦</span>
                    <span>On-site logistics and project management by REV Productions.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent font-serif">✦</span>
                    <span>10-bit 4K RAW footage handoff in 2–3 business days.</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-6 border-t border-border pt-3 flex items-center justify-between font-mono text-xs text-muted-foreground">
              <span>Unedited RAW footage delivery</span>
              <span className="font-semibold text-foreground">{viewMode === "priced" ? "$5,000" : "Raw Handoff"}</span>
            </div>
          </ColorBlockReveal>

          {/* OPTION 2 */}
          <ColorBlockReveal
            flow
            direction="right"
            colorClassName="bg-current"
            delay={0.2}
            className="rounded-[var(--radius-card)]"
            contentClassName="kit-card flex flex-col justify-between p-6 border-2 border-accent/40 bg-accent/5 h-full relative rounded-[var(--radius-card)]"
          >
            <div>
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                      Scope 02
                    </span>
                    <span className="font-serif italic text-xs text-accent">
                      RECOMMENDED
                    </span>
                  </div>
                  <h3 className="mt-1 text-xl font-extrabold uppercase tracking-tight font-sans">
                    Video Capture + Editing
                  </h3>
                  <p className="font-mono text-[10px] text-accent uppercase mt-0.5 font-medium">
                    REV × Epic Drone Tours
                  </p>
                </div>
                <div className="text-right">
                  {viewMode === "priced" ? (
                    <span className="text-3xl font-extrabold tracking-tight font-sans text-accent">
                      $7,500
                    </span>
                  ) : (
                    <span className="inline-block px-2.5 py-0.5 bg-accent/20 border border-accent/40 text-accent font-mono text-xs uppercase font-bold rounded-[var(--radius-button)]">
                      Turnkey Master
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-6 border-t border-border/60 pt-3">
                <ul className="space-y-2 text-xs text-foreground/90">
                  <li className="flex items-start gap-2">
                    <span className="text-accent font-serif">✦</span>
                    <span>FPV flight execution & filming by Epic Drone Tours.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent font-serif">✦</span>
                    <span>Full post-production edit, DaVinci color grading & sound by REV.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent font-serif">✦</span>
                    <span>Subtle wayfinding overlays & 2 revision rounds included.</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-6 border-t border-border pt-3 flex items-center justify-between font-mono text-xs text-muted-foreground">
              <span>Finished film master in 7–10 days</span>
              <span className="font-semibold text-accent">{viewMode === "priced" ? "$7,500" : "Master Delivery"}</span>
            </div>
          </ColorBlockReveal>
        </div>
      </div>
    </section>
  );
}