"use client";

import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import CharacterStaggerButton from "@/components/library/osmo/buttons/CharacterStaggerButton";
import CoBrandedLogos from "@/components/ui/CoBrandedLogos";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Button = { text: string; href: string };

type HeroShapeSplitProps = {
  tag?: string;
  title?: string;
  description?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  scrollLabel?: string;
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

const HeroShapeSplit = ({
  tag = "PORSCHE SAN DIEGO · PROJECT PROPOSAL",
  title = "A guided welcome through Porsche San Diego",
  description = "A smooth, cinematic route that helps guests understand the dealership before they arrive, while making every touchpoint feel considered.",
  primaryButton = { text: "Review options", href: "#options" },
  secondaryButton = { text: "The Guest Route", href: "#route" },
  scrollLabel = "Scroll to discover proposal",
  introDelay = 0,
  ariaLabel,
  className,
}: HeroShapeSplitProps) => {
  const reduce = useReducedMotion() ?? false;

  // Split title into heavy title and serif subtitle if suitable
  const titleParts = title.split(" through ");
  const heavy = titleParts[0] ? `${titleParts[0]} THROUGH` : title;
  const serif = titleParts[1] ? titleParts[1] : undefined;

  return (
    <section aria-label={ariaLabel ?? "Intro"} className={cn("relative text-foreground py-[clamp(5rem,10vh,8rem)]", className)}>
      <div className="relative mx-auto flex min-h-[85vh] w-[var(--container)] flex-col justify-between pt-[clamp(4rem,10vh,7rem)] pb-[clamp(2rem,5vh,4rem)]">
        <div className="flex flex-col items-start max-w-[54rem]">
          {tag && (
            <ColorBlockReveal flow direction="right" colorClassName="bg-current" delay={introDelay + 0.1} inViewMargin="0px" className="mb-[clamp(1rem,2vw,1.5rem)] w-fit max-w-full">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <CoBrandedLogos variant="hero" size="sm" />
                <p className="text-[length:var(--text-label)] font-mono font-medium uppercase leading-[1.2] tracking-[var(--label-tracking)] text-muted-foreground">
                  {tag}
                </p>
              </div>
            </ColorBlockReveal>
          )}

          <JetexTitle heavy={heavy} serif={serif} as="h1" delay={introDelay + 0.2} className="text-balance text-[length:calc(var(--text-display)*1.05)] leading-[0.88]" />

          {description && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EXPO_OUT, delay: introDelay + 0.4 }}
              className="mt-[clamp(1.5rem,3vw,2.5rem)] max-w-[34rem] text-balance text-[length:var(--text-body-lg)] leading-[1.45] text-muted-foreground"
            >
              {description}
            </motion.p>
          )}

          {(primaryButton || secondaryButton) && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EXPO_OUT, delay: introDelay + 0.5 }}
              className="mt-[clamp(2rem,4vw,3rem)] flex flex-wrap items-center gap-4"
            >
              {primaryButton && (
                <CharacterStaggerButton unstyled text={primaryButton.text} href={primaryButton.href} className="btn-primary min-h-[3rem] px-6" />
              )}
              {secondaryButton && (
                <CharacterStaggerButton unstyled text={secondaryButton.text} href={secondaryButton.href} className="btn-secondary min-h-[3rem] px-6" />
              )}
            </motion.div>
          )}
        </div>

        {scrollLabel && (
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, ease: EXPO_OUT, delay: introDelay + 0.6 }}
            className="mt-[clamp(3rem,6vh,5rem)] flex items-center gap-[0.75rem] font-mono text-[length:var(--text-label)] uppercase leading-[1.5] text-muted-foreground"
          >
            <svg aria-hidden="true" viewBox="0 0 12 12" fill="none" className="size-[0.75rem]">
              <path d="M6 1.5v9M2.5 7L6 10.5 9.5 7" stroke="currentColor" strokeWidth="1" />
            </svg>
            <p className="whitespace-nowrap">{scrollLabel}</p>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default HeroShapeSplit;
