"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { LEGACY } from "@/lib/constants";
import { clipWipeBottom, staggerContainer } from "@/lib/animations";

function ScrollWord({
  word,
  index,
  total,
  scrollYProgress,
}: {
  word: string;
  index: number;
  total: number;
  scrollYProgress: import("framer-motion").MotionValue<number>;
}) {
  const start = index / total;
  const end = (index + 1) / total;
  const opacity = useTransform(scrollYProgress, [start, end], [0.12, 1]);
  const y = useTransform(scrollYProgress, [start, end], [6, 0]);

  const isHighlight = LEGACY.quoteHighlights.some(
    (h: string) =>
      word.replace(/[^a-zA-Z]/g, "").toUpperCase() === h.toUpperCase()
  );

  return (
    <motion.span
      style={{ opacity, y, display: "inline-block" }}
      className={`mr-[0.3em] ${isHighlight ? "font-700" : ""}`}
    >
      <span
        style={{
          color: isHighlight ? "var(--gold-bright)" : "var(--text-on-light)",
        }}
      >
        {word}
      </span>
    </motion.span>
  );
}

function ParallaxGenCard({
  gen,
  index,
  scrollYProgress,
}: {
  gen: (typeof LEGACY.generations)[number];
  index: number;
  scrollYProgress: import("framer-motion").MotionValue<number>;
}) {
  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    [30 + index * 15, -20 - index * 10]
  );

  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      style={{ y: parallaxY }}
      variants={clipWipeBottom}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ delay: index * 0.15 }}
      className="p-8 md:p-10 relative"
      whileHover={{
        borderColor: "rgba(201, 151, 0, 0.4)",
        transition: { duration: 0.3 },
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          background: "var(--navy-deep)",
          border: "1px solid rgba(201, 151, 0, 0.15)",
        }}
      />

      <div className="relative">
        {/* Badge — NFL / FOUNDER / ACTIVE */}
        <div
          className="absolute top-0 right-0 font-[family-name:var(--font-space-mono)] text-[0.6rem] uppercase tracking-widest px-3 py-1"
          style={{
            border: "1px solid var(--gold-muted)",
            color: "var(--gold)",
          }}
        >
          {gen.badge}
        </div>

        {/* Generation label */}
        <div
          className="font-[family-name:var(--font-space-mono)] text-[0.65rem] uppercase tracking-widest mb-4"
          style={{ color: "var(--gold-muted)" }}
        >
          {gen.gen}
        </div>

        {/* Name */}
        <h4
          className="font-[family-name:var(--font-barlow)] font-900 text-2xl uppercase mb-2"
          style={{ color: "var(--cream)" }}
        >
          {gen.name}
        </h4>

        {/* League + Team */}
        <div
          className="font-[family-name:var(--font-space-mono)] text-[0.7rem] uppercase tracking-wider mb-4"
          style={{ color: "var(--gold-bright)" }}
        >
          {gen.league} — {gen.team}
        </div>

        {/* Description */}
        <p
          className="font-[family-name:var(--font-inter)] text-sm leading-relaxed"
          style={{ color: "var(--text-on-dark)", opacity: 0.65 }}
        >
          {gen.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function Legacy() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const words = LEGACY.quote.split(" ");

  return (
    <section
      id="legacy"
      ref={sectionRef}
      className="py-20 md:py-32 px-6 md:px-10"
      style={{ background: "var(--cream)" }}
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Section header */}
        <div className="mb-6">
          <span className="section-label-light">{LEGACY.label}</span>
        </div>

        {/* Heading */}
        <h2
          className="font-[family-name:var(--font-barlow)] font-900 text-4xl md:text-6xl lg:text-7xl uppercase tracking-tight mb-16 md:mb-24"
          style={{ color: "var(--navy-deep)" }}
        >
          {LEGACY.heading}
        </h2>

        {/* FreeGame-style layout: heading left, scroll quote right */}
        <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-8 md:gap-16 mb-20">
          <div>
            <div
              className="font-[family-name:var(--font-barlow)] font-900 text-2xl md:text-3xl uppercase italic"
              style={{ color: "var(--navy-deep)" }}
            >
              THE FOUNDER
            </div>
            <div
              className="h-px mt-4 w-full"
              style={{ background: "var(--navy-deep)", opacity: 0.15 }}
            />
          </div>

          {/* Scroll-driven word-by-word quote */}
          <div className="text-xl md:text-2xl leading-relaxed font-[family-name:var(--font-inter)]">
            {words.map((word, i) => (
              <ScrollWord
                key={i}
                word={word}
                index={i}
                total={words.length}
                scrollYProgress={scrollYProgress}
              />
            ))}
          </div>
        </div>

        {/* Torn edge divider */}
        <div className="torn-edge mb-16" style={{ height: 0 }} />

        {/* Three generations — parallax float cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LEGACY.generations.map((gen, i) => (
            <ParallaxGenCard
              key={i}
              gen={gen}
              index={i}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
