import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import JetexTitle from "@/components/kit/JetexTitle";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";

type RouteStep = {
  id: string;
  number: string;
  title: string;
  description: string;
  label?: string;
};

const routeSteps: RouteStep[] = [
  {
    id: "01",
    number: "01",
    title: "Welcome & exterior",
    description: "Establish the location, entrance and first impression.",
  },
  {
    id: "02",
    number: "02",
    title: "Guest parking",
    description: "Show where visitors should park on arrival.",
    label: "Guest Parking",
  },
  {
    id: "03",
    number: "03",
    title: "Service reception",
    description: "Guide guests to the service entrance and assistance point.",
    label: "Service",
  },
  {
    id: "04",
    number: "04",
    title: "Lower showroom",
    description: "Introduce the vehicle displays and layout.",
  },
  {
    id: "05",
    number: "05",
    title: "Coffee & amenities",
    description: "Show the hospitality touchpoints that make the visit comfortable.",
    label: "Coffee",
  },
  {
    id: "06",
    number: "06",
    title: "Restrooms",
    description: "Make essential guest facilities easy to identify.",
  },
  {
    id: "07",
    number: "07",
    title: "New-car showroom",
    description: "Reveal the vehicles and the main showroom environment.",
  },
  {
    id: "08",
    number: "08",
    title: "Sales offices",
    description: "Finish at the place guests can meet the dealership team.",
    label: "Sales",
  },
];

const FLIGHT_PATH = "M20 380 C140 360 200 250 300 230 C420 206 430 330 540 300 C660 268 640 120 760 96 C860 76 930 130 980 40";

export default function GuestRouteSection() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const draw = useTransform(scrollYProgress, [0.1, 0.75], reduce ? [1, 1] : [0, 1]);

  return (
    <section ref={ref} aria-label="The Guest Route" className="relative py-[var(--section-space)] text-foreground">
      <svg
        aria-hidden="true"
        viewBox="0 0 1000 420"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-[12%] h-[76%] w-full stroke-current opacity-[0.09]"
      >
        <motion.path d={FLIGHT_PATH} strokeWidth={14} strokeLinecap="round" vectorEffect="non-scaling-stroke" style={{ pathLength: draw }} />
      </svg>

      <div className="relative mx-auto w-[var(--container)]">
        {/* Header */}
        <div className="mb-[clamp(2.5rem,5vw,4.5rem)] flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-border pb-8">
          <div>
            <div className="flex items-center gap-3 font-mono text-[length:var(--text-label)] uppercase text-muted-foreground mb-4">
              <span>01 / EXPERIENCE</span>
              <span>•</span>
              <span className="font-serif italic text-accent font-normal">Porsche San Diego</span>
            </div>
            <JetexTitle heavy="A CLEAR ROUTE," serif="in one fluid experience" />
          </div>
          <p className="max-w-[26rem] text-[length:var(--text-body-lg)] text-muted-foreground">
            The camera leads guests from arrival to the point where they can meet the Porsche team.
          </p>
        </div>

        {/* 8-Step Process List */}
        <ol className="flex flex-col">
          {routeSteps.map((step, i) => (
            <li key={step.id} className="relative grid grid-cols-[3rem_minmax(0,1fr)] gap-x-[var(--gap)] gap-y-3 py-[clamp(1.25rem,2.5vw,2rem)] lg:grid-cols-[4rem_minmax(0,4fr)_minmax(0,5fr)] lg:items-baseline">
              <motion.div
                aria-hidden="true"
                initial={reduce ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.75, ease: [0.65, 0.05, 0, 1], delay: i * 0.06 }}
                className="absolute inset-x-0 top-0 h-px origin-left bg-border"
              />
              <p aria-hidden="true" className="font-serif text-[length:var(--text-h3)] italic leading-none text-accent">
                {step.number}
              </p>
              <div className="flex flex-col gap-1 lg:flex-row lg:items-baseline lg:gap-3">
                <h3 className="font-sans text-[length:var(--text-h3)] font-extrabold uppercase tracking-tight [font-stretch:78%]">
                  {step.title}
                </h3>
                {step.label && (
                  <span className="font-serif italic text-xs text-accent">
                    Label: “{step.label}”
                  </span>
                )}
              </div>
              <p className="col-start-2 max-w-[30em] text-[length:var(--text-body)] leading-[1.45] text-muted-foreground lg:col-start-3">
                {step.description}
              </p>
            </li>
          ))}
        </ol>

        {/* Technical Strategy Callout Cards */}
        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <ColorBlockReveal flow direction="right" colorClassName="bg-current" delay={0.1} className="rounded-[var(--radius-card)]" contentClassName="kit-card p-8 h-full flex flex-col justify-between border border-border">
            <div>
              <span className="font-mono text-xs uppercase text-accent tracking-wider font-semibold">Recommended Camera Approach</span>
              <h3 className="mt-3 text-2xl font-extrabold uppercase tracking-tight font-sans">Precision Stabilized & FPV Motion</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Use a stabilized camera for tighter interior areas, with controlled FPV movement only in open, cleared spaces where the dealership approves it. Use an exterior drone shot only after the pilot, site and airspace checks.
              </p>
            </div>
            <p className="mt-6 text-xs leading-relaxed text-muted-foreground italic border-t border-border/50 pt-4 font-serif">
              “Concealed edits at natural turns can create a continuous feel without promising a single take. Keep movement smooth and measured.”
            </p>
          </ColorBlockReveal>

          <ColorBlockReveal flow direction="right" colorClassName="bg-current" delay={0.2} className="rounded-[var(--radius-card)]" contentClassName="kit-card p-8 h-full flex flex-col justify-between border border-border">
            <div>
              <span className="font-mono text-xs uppercase text-muted-foreground tracking-wider font-semibold">Wayfinding That Stays Subtle</span>
              <h3 className="mt-3 text-2xl font-extrabold uppercase tracking-tight font-sans">Restrained Area Labeling</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Use brief area labels only at decision points: <strong className="text-foreground font-semibold">“Guest Parking,”</strong> <strong className="text-foreground font-semibold">“Service,”</strong> <strong className="text-foreground font-semibold">“Coffee,”</strong> and <strong className="text-foreground font-semibold">“Sales.”</strong> Let the facility and vehicles carry the visual story.
              </p>
            </div>
            <p className="mt-6 text-xs leading-relaxed text-muted-foreground italic border-t border-border/50 pt-4 font-serif">
              “The visual direction is premium and restrained: clean framing, considered motion and no dramatic or high-speed maneuvers.”
            </p>
          </ColorBlockReveal>
        </div>
      </div>
    </section>
  );
}
