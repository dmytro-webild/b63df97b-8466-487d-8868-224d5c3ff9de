import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Question = { title: string; description: string };

type FaqHairlineIndexProps = {
  tag?: string;
  title?: string;
  items?: Question[];
  ariaLabel?: string;
  className?: string;
};

const EASE: [number, number, number, number] = [0.65, 0.05, 0, 1];

const DEFAULT_ITEMS: Question[] = [
  {
    title: "FAA Part 107 certification and airspace authorization?",
    description: "All commercial drone work is planned and executed with a Part 107-certified pilot. Before production, we confirm pilot certificate currency, property permission, and any required airspace authorizations. No flights over guests or moving vehicles."
  },
  {
    title: "How will dealership operations be protected?",
    description: "We schedule an estimated 5–6 hour low-traffic window to minimize disruption to staff and visiting clients, maintaining controlled camera movement at all times."
  },
  {
    title: "What is the delivery timeline for final deliverables?",
    description: "For Option 1 (Capture Only), native-resolution original footage is handed off within 2–3 business days. For Option 2 (Capture + Editing), the first cut master is delivered within 7–10 business days."
  },
  {
    title: "How are subtle wayfinding labels styled?",
    description: "Wayfinding labels appear briefly only at key decision points ('Guest Parking', 'Service', 'Coffee', 'Sales') using clean, minimalist typography that keeps the visual focus entirely on the vehicles and facility."
  },
  {
    title: "What is included in the two revision rounds?",
    description: "Option 2 includes two consolidated rounds of client feedback to refine pacing, color correction, stabilization, and instrumental music placement before final master delivery."
  }
];

const FaqHairlineIndex = ({
  tag = "06 / LOGISTICS FAQ",
  title = "Dealership production FAQs",
  items = DEFAULT_ITEMS,
  ariaLabel,
  className,
}: FaqHairlineIndexProps) => {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();
  const id = useId();

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-[clamp(2.5rem,5vw,4rem)] lg:grid-cols-[5fr_7fr]">
        <div className="flex flex-col items-start gap-[clamp(1rem,1.6vw,1.5rem)] lg:sticky lg:top-[clamp(6rem,12vh,8rem)] lg:self-start">
          {tag && (
            <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground font-semibold">
              {tag}
            </span>
          )}
          <JetexTitle heavy="DEALERSHIP PRODUCTION," serif="faqs" />
          <p className="max-w-[24rem] text-[length:var(--text-body-lg)] leading-[1.4] text-muted-foreground">
            Clear guidelines on flight authorization, dealership safety, revision rounds, and turnaround times.
          </p>
        </div>
        <ColorBlockReveal flow direction="right" colorClassName="bg-current" className="self-start rounded-[var(--radius-card)]" contentClassName="kit-card">
          <ul className="px-[clamp(1.25rem,2.5vw,2.25rem)]">
            {items.map((item, index) => {
              const isOpen = open === index;
              return (
                <li key={index} className="border-b border-border last:border-b-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${id}-${index}`}
                    onClick={() => setOpen(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-[var(--gap)] py-[clamp(1.25rem,2.2vw,1.75rem)] text-left group"
                  >
                    <h3 className="text-[length:var(--text-h3)] font-sans font-extrabold uppercase tracking-tight [overflow-wrap:anywhere] transition-colors group-hover:text-accent">
                      {item.title}
                    </h3>
                    <div aria-hidden className={cn("relative grid size-10 shrink-0 place-items-center rounded-[var(--radius-button)] border border-border transition-transform duration-[0.6s] ease-[cubic-bezier(0.65,0.05,0,1)]", isOpen && "rotate-45")}>
                      <div className="absolute h-px w-3.5 bg-current" />
                      <div className="absolute h-3.5 w-px bg-current" />
                    </div>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`${id}-${index}`}
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: reduce ? 0 : 0.6, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[40rem] pb-[clamp(1.25rem,2.2vw,1.75rem)] pr-12 text-[length:var(--text-body-lg)] font-light leading-[1.5] text-muted-foreground">
                          {item.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </ColorBlockReveal>
      </div>
    </section>
  );
};

export default FaqHairlineIndex;
