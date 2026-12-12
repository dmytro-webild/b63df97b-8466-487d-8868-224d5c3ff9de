import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useImageReady, useKitMotion, usePreloadImages } from "@/components/kit/kitMotion";
import JetexTitle from "@/components/kit/JetexTitle";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Review = { quote: string; name: string; role?: string; imageSrc: string; imageAlt?: string };

type TestimonialPortraitQuoteProps = {
  label?: string;
  title?: string;
  items?: Review[];
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_ITEMS: Review[] = [
  {
    quote: "REV Productions delivered insane FPV drone tracking shots for our automotive shoot. The 10-bit RAW footage and precision framing at high speeds were unmatched.",
    name: "Jordan Hayes",
    role: "Executive Producer, Coastal Media",
    imageSrc: "https://img.b2bpic.net/free-photo/young-attractive-student-is-carrying-special-lamp-while-posing-photographer_613910-12972.jpg?_wi=1",
    imageAlt: "Portrait of Executive Producer Jordan Hayes"
  },
  {
    quote: "Working with REV Productions on high-velocity luxury sets gives us complete confidence. Their zero-downtime workflow and real-time FPV feed made live monitoring seamless.",
    name: "Olivia Henderson",
    role: "Creative Director, Apex Visuals",
    imageSrc: "https://img.b2bpic.net/free-photo/smiling-woman-using-digital-tablet-home-office_329181-4278.jpg?_wi=1",
    imageAlt: "Portrait of Creative Director Olivia Henderson"
  },
  {
    quote: "Their customized heavy-lift micro drones captured smooth interior dealership dynamics flawlessly. REV brings true high-performance cinematic motion to luxury commercial sets.",
    name: "Kevin Ramirez",
    role: "Commercial Director, Pacific Motion",
    imageSrc: "https://img.b2bpic.net/free-photo/confident-african-american-businessman-brown-classic-jacket-isolated-dark-background_613910-6622.jpg?_wi=1",
    imageAlt: "Portrait of Commercial Director Kevin Ramirez"
  }
];

type FanCardProps = {
  item: Review;
  offset: number;
  open: MotionValue<number>;
  widen: MotionValue<number>;
  turn: number;
};

const FanCard = ({ item, offset, open, widen, turn }: FanCardProps) => {
  const kit = useKitMotion();
  const reduce = useReducedMotion();
  const active = offset === 0;
  const slot = useMotionValue(offset);
  const rotate = useTransform(() => slot.get() * 8 * open.get() * widen.get());
  const x = useTransform(() => `${slot.get() * 14 * open.get() * widen.get()}%`);
  const y = useTransform(() => {
    const distance = Math.abs(slot.get());
    return -distance * 25 + (distance * 20 + distance * 25) * open.get();
  });

  useEffect(() => {
    if (reduce) {
      slot.set(offset);
      return;
    }
    const controls = animate(slot, offset, { duration: kit.base, ease: kit.ease });
    return () => controls.stop();
  }, [offset, reduce, slot, kit.base, kit.ease]);

  return (
    <motion.div
      animate={{ scale: active ? 1.08 : 1 }}
      transition={{ duration: kit.base, ease: kit.ease }}
      style={{ rotate, x, y, zIndex: active ? 30 : 20 - Math.round(Math.abs(offset) * 2), transformOrigin: "50% 160%" }}
      className={cn(
        "absolute left-1/2 top-[2.25rem] -ml-[calc(var(--fan-w)/2)] block aspect-[5/7] w-[var(--fan-w)] overflow-hidden rounded-[var(--radius-image)] shadow-[0_1.5rem_3rem_-1.5rem_color-mix(in_srgb,var(--secondary-foreground)_45%,transparent)] lg:top-[3.25rem]",
        Math.abs(offset) > 2 && "hidden lg:block",
      )}
    >
      <Media src={item.imageSrc} alt={item.imageAlt ?? item.name} loading="lazy" decoding="async" draggable={false} className="h-full w-full object-cover" />
      {active && turn > 0 && (
        <ColorBlockReveal key={turn} src={item.imageSrc} alt="" direction="right" colorClassName="bg-current" inViewMargin="0px" draggable={false} className="absolute inset-0" />
      )}
    </motion.div>
  );
};

export default function TestimonialPortraitQuote({
  label = "05 / CLIENT ENDORSEMENTS",
  title = "Trusted by luxury visual directors",
  items = DEFAULT_ITEMS,
  ariaLabel,
  className,
}: TestimonialPortraitQuoteProps) {
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef, "150%");
  const fanRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const list = items.slice(0, 9);
  const count = list.length;
  const [active, setActive] = useState(0);
  const [turn, setTurn] = useState(0);
  const inView = useInView(fanRef, { once: true, margin: "0px 0px -30% 0px" });
  const fanReady = useImageReady(fanRef, inView);
  const onScreen = useInView(fanRef);
  const open = useSpring(reduce ? 1 : 0, { stiffness: 200, damping: 22 });
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const scrollWiden = useTransform(scrollYProgress, [0.35, 0.75], [1, 1.15], { clamp: true });
  const still = useTransform(scrollYProgress, () => 1);
  const widen = reduce ? still : scrollWiden;

  useEffect(() => {
    if ((inView && fanReady) || reduce) open.set(1);
  }, [inView, fanReady, reduce, open]);

  useEffect(() => {
    if (reduce || !onScreen || count < 2) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setActive((value) => (value + 1) % count);
      setTurn((value) => value + 1);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [reduce, onScreen, count]);

  const current = list[active] ?? list[0];
  if (!current) return null;

  return (
    <section
      ref={sectionRef}
      aria-label={ariaLabel ?? title}
      className={cn("relative overflow-x-clip bg-secondary py-[var(--section-space)] text-secondary-foreground", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col items-center">
        <div className="flex flex-col items-center gap-[clamp(0.75rem,1.4vw,1.25rem)] text-center">
          {label && <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-secondary-foreground/60">{label}</p>}
          <JetexTitle heavy="TRUSTED BY" serif="luxury visual directors" align="center" />
        </div>
        <div
          ref={fanRef}
          className="relative mt-[clamp(1rem,2vw,1.5rem)] h-[calc(var(--fan-w)*1.4+6.25rem)] w-full [--fan-w:clamp(7.5rem,30vw,10rem)] lg:h-[calc(var(--fan-w)*1.4+9.25rem)] lg:[--fan-w:clamp(10rem,18vw,16.5rem)]"
        >
          {list.map((item, index) => {
            const relative = (((index - active) % count) + count) % count;
            return <FanCard key={index} item={item} offset={relative > count / 2 ? relative - count : relative} open={open} widen={widen} turn={turn} />;
          })}
        </div>
        <div aria-live="polite" className="mt-[clamp(1.5rem,3vw,2.5rem)] grid w-full max-w-[36rem] text-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.figure
              key={active}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 1 } : { opacity: 0, y: -8 }}
              transition={{ duration: kit.fast, ease: kit.ease }}
              className="flex flex-col items-center gap-[clamp(1rem,2vw,1.5rem)]"
            >
              <blockquote className="text-balance font-serif text-[length:var(--text-h3)] leading-[1.2] tracking-[-0.01em] [overflow-wrap:anywhere] text-secondary-foreground">
                <p>“{current.quote}”</p>
              </blockquote>
              <figcaption className="flex flex-col items-center gap-1">
                <p className="text-[length:var(--text-small)] font-extrabold uppercase tracking-wide [font-stretch:80%] text-secondary-foreground">{current.name}</p>
                {current.role && <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-secondary-foreground/60">{current.role}</p>}
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
