import { Variants } from "framer-motion";

// ============================================================
// BMOC V4 — ANIMATION SYSTEM
// Inspired by FreeGame Management's GSAP parallax + minimal aesthetic
// Signature: RaceLineSplitReveal hero + numbered principle cards
// NO fade-up defaults (AP-002)
// ============================================================

export const EASING = {
  snappy: [0.16, 1, 0.3, 1] as const,
  editorial: [0.76, 0, 0.24, 1] as const,
  bounce: [0.34, 1.56, 0.64, 1] as const,
  power: [0.7, 0, 0.84, 0] as const,
  cinematic: [0.65, 0, 0.35, 1] as const,
};

export const SPRING = {
  snappy: { type: "spring" as const, stiffness: 300, damping: 30 },
  smooth: { type: "spring" as const, stiffness: 100, damping: 20 },
  bouncy: { type: "spring" as const, stiffness: 400, damping: 25 },
  athletic: { type: "spring" as const, stiffness: 90, damping: 18 },
};

// ---- HERO: RaceLineSplitReveal ----

export const raceLineSplitLeft: Variants = {
  hidden: { x: -140, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { ...SPRING.athletic, delay: 0.2 },
  },
};

export const raceLineSplitRight: Variants = {
  hidden: { x: 140, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { ...SPRING.athletic, delay: 0.4 },
  },
};

export const timingLineDraw: Variants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 0.8, ease: EASING.editorial, delay: 0.6 },
  },
};

// ---- STATS: SlotMachine ----

export const slotDigitEnter: Variants = {
  hidden: { y: -20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.4, ease: EASING.snappy },
  },
};

// ---- PILLARS: FreeGame-style numbered cards ----

export const numberGhostFade: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 0.06,
    scale: 1,
    transition: { duration: 0.8, ease: EASING.editorial },
  },
};

export const clipWipeBottom: Variants = {
  hidden: { clipPath: "inset(100% 0 0 0)" },
  visible: {
    clipPath: "inset(0% 0 0 0)",
    transition: { duration: 0.7, ease: EASING.editorial },
  },
};

export const clipWipeLeft: Variants = {
  hidden: { clipPath: "inset(0 100% 0 0)" },
  visible: {
    clipPath: "inset(0 0% 0 0)",
    transition: { duration: 0.8, ease: EASING.editorial },
  },
};

// ---- PROGRAMS: scaleBlur ----

export const scaleBlur: Variants = {
  hidden: { scale: 0.92, opacity: 0, filter: "blur(10px)" },
  visible: {
    scale: 1,
    opacity: 1,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: EASING.snappy },
  },
};

// ---- TESTIMONIALS: horizontal slide ----

export const slideFromLeft: Variants = {
  hidden: { x: -60, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: EASING.snappy },
  },
};

export const slideFromRight: Variants = {
  hidden: { x: 60, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: EASING.snappy },
  },
};

// ---- LEGACY: blur reveal ----

export const blurReveal: Variants = {
  hidden: { opacity: 0, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: EASING.snappy },
  },
};

// ---- CTA: gold line expand ----

export const goldLineExpand: Variants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 0.8, ease: EASING.editorial },
  },
};

// ---- FOOTER: letter expand ----

export const letterExpand: Variants = {
  hidden: { letterSpacing: "0em", opacity: 0 },
  visible: {
    letterSpacing: "0.3em",
    opacity: 1,
    transition: { duration: 1.2, ease: EASING.editorial },
  },
};

// ---- SHARED: stagger container ----

export const staggerContainer = (
  stagger = 0.1,
  delay = 0
): Variants => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger,
      delayChildren: delay,
    },
  },
});

// ---- Count-up helper ----

export function countUpTo(
  target: number,
  duration: number,
  callback: (val: number) => void
) {
  const start = performance.now();
  const step = (now: number) => {
    const progress = Math.min((now - start) / (duration * 1000), 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    callback(Math.round(eased * target));
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
