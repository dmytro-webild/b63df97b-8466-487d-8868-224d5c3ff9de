import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import CharacterStaggerButton from "@/components/library/osmo/buttons/CharacterStaggerButton";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Word = { title: string };

type AboutStatementBandProps = {
  tag?: string;
  title?: string;
  description?: string;
  button?: { text: string; href: string };
  visionTag?: string;
  items?: Word[];
  line?: string;
  ariaLabel?: string;
  className?: string;
};

const clean = (word: string) => word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
const SERIF_KEYWORDS = ["sophisticated", "luxury", "performance", "precision", "experience", "exceptional"];

const AboutStatementBand = ({
  tag = "01 / EXPERIENCE",
  title = "Sophisticated luxury multiplied by exceptional performance.",
  description = "REV brings the Porsche experience into motion, pairing Porsche’s performance and precision with a warm, easy-to-follow guest journey.",
  button = { text: "Explore production plan", href: "#plan" },
  visionTag = "02 / PROPOSAL OBJECTIVE",
  items = [
    { title: "30–60 SEC FILM" },
    { title: "FPV & STABILIZED" },
    { title: "SUBTLE WAYFINDING" },
  ],
  line = "✦ Prepared December 10, 2026 · Draft for Ismail's Review",
  ariaLabel,
  className,
}: AboutStatementBandProps) => {
  const bandRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: bandRef, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-33.333%"]);

  return (
    <section
      aria-label={ariaLabel ?? tag}
      className={cn("relative py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(2rem,4vw,3.5rem)]">
        {tag && (
          <ColorBlockReveal flow direction="right" colorClassName="bg-current" delay={0.1} inViewMargin="0px" className="w-fit max-w-full">
            <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {tag}
            </p>
          </ColorBlockReveal>
        )}

        <h2 aria-label={title} className="flex max-w-[22ch] flex-wrap gap-x-[0.25em] gap-y-[0.04em] text-[length:var(--text-display)] leading-[0.92] [overflow-wrap:anywhere]">
          {title.split(" ").map((word, i, wordsArr) => {
            const isSerif = SERIF_KEYWORDS.includes(clean(word));
            return (
              <div key={i} aria-hidden="true" className="max-w-full">
                <ColorBlockReveal
                  flow
                  direction="right"
                  colorClassName="bg-current"
                  delay={i * 0.04}
                  className="max-w-full"
                  contentClassName={i < wordsArr.length - 1 ? "block pb-[0.08em] pr-[0.15em]" : "block pb-[0.08em]"}
                >
                  <div className={cn(isSerif ? "font-serif font-normal italic tracking-[-0.01em] text-accent opacity-90" : "font-sans font-[800] [font-stretch:78%]")}>
                    {word}
                  </div>
                </ColorBlockReveal>
              </div>
            );
          })}
        </h2>

        <div className="grid gap-[clamp(1.5rem,3vw,3rem)] lg:grid-cols-12 lg:gap-[var(--gap)] pt-4">
          {(description || button) && (
            <div className="flex flex-col items-start gap-[1.75rem] lg:col-span-8">
              {description && (
                <p className="max-w-[34em] text-[length:var(--text-body-lg)] leading-[1.45] text-muted-foreground">
                  {description}
                </p>
              )}
              {button && (
                <CharacterStaggerButton unstyled text={button.text} href={button.href} className="btn-secondary min-h-[2.75rem] px-5" />
              )}
            </div>
          )}
        </div>
      </div>

      <div ref={bandRef} className="flex flex-col gap-6 pt-[clamp(4rem,7vw,6rem)]">
        {visionTag && (
          <div className="mx-auto w-[var(--container)]">
            <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {visionTag}
            </p>
          </div>
        )}

        {items.length > 0 && (
          <div
            aria-label={items.map((item) => item.title).join(", ")}
            role="img"
            className="overflow-hidden border-y border-border py-4"
          >
            <motion.div style={reduce ? undefined : { x }} className="flex w-max items-center">
              {[0, 1, 2, 3].map((copy) =>
                items.map((item, index) => (
                  <div key={`${copy}-${index}`} aria-hidden="true" className="flex shrink-0 items-center">
                    <p className="whitespace-nowrap px-[clamp(1.5rem,3vw,3rem)] font-sans text-[length:var(--text-h2)] font-extrabold uppercase tracking-tight [font-stretch:78%]">
                      {item.title}
                    </p>
                    <span className="font-serif font-normal italic text-accent text-2xl">✦</span>
                  </div>
                )),
              )}
            </motion.div>
          </div>
        )}

        {line && (
          <div className="mx-auto w-[var(--container)]">
            <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {line}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default AboutStatementBand;
