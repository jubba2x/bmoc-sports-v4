"use client";

import { motion } from "framer-motion";
import { HERO, SITE } from "@/lib/constants";
import {
  raceLineSplitLeft,
  raceLineSplitRight,
  timingLineDraw,
  blurReveal,
  staggerContainer,
  EASING,
} from "@/lib/animations";

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col justify-end pb-16 md:pb-24 px-6 md:px-10 overflow-hidden"
      style={{ background: "var(--navy-deep)" }}
    >
      {/* Ghost watermark — FreeGame has massive text behind hero */}
      <div
        className="absolute top-1/2 right-0 -translate-y-1/2 select-none pointer-events-none font-[family-name:var(--font-barlow)] font-900 uppercase leading-none"
        style={{
          fontSize: "clamp(20rem, 50vw, 50rem)",
          color: "var(--cream)",
          opacity: 0.03,
          transform: "translateY(-50%) translateX(15%)",
        }}
      >
        B
      </div>

      {/* Tagline top-left — FreeGame style */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="absolute top-24 left-6 md:left-10 font-[family-name:var(--font-space-mono)] text-[0.65rem] uppercase tracking-[0.25em]"
        style={{ color: "var(--gold)" }}
      >
        <span
          className="inline-block mr-3"
          style={{
            width: 24,
            height: 1,
            background: "var(--gold)",
            verticalAlign: "middle",
          }}
        />
        ELITE YOUTH ATHLETIC DEVELOPMENT · DETROIT
      </motion.div>

      <div className="max-w-[1400px] mx-auto w-full">
        {/* "OWN YOUR" tagline — FreeGame's "OWN YOUR Game" with script italic */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-4 flex items-baseline gap-3"
        >
          <span
            className="font-[family-name:var(--font-space-mono)] text-sm md:text-base uppercase tracking-[0.15em]"
            style={{ color: "var(--gold)" }}
          >
            BUILT FROM
          </span>
          <span
            className="italic text-2xl md:text-3xl"
            style={{
              fontFamily: "Georgia, 'Times New Roman', serif",
              color: "var(--gold-bright)",
            }}
          >
            Legacy
          </span>
        </motion.div>

        {/* SIGNATURE: RaceLineSplitReveal — BMOC flies from left, SPORTS from right */}
        <div className="mb-2">
          <div className="overflow-hidden">
            <motion.h1
              variants={raceLineSplitLeft}
              initial="hidden"
              animate="visible"
              className="font-[family-name:var(--font-barlow)] font-900 uppercase leading-[0.85]"
              style={{
                fontSize: "clamp(5rem, 14vw, 14rem)",
                letterSpacing: "-0.02em",
                color: "var(--cream)",
              }}
            >
              {HERO.headline[0]}
            </motion.h1>
          </div>

          {/* Gold timing line — draws left to right after both lines settle */}
          <motion.div
            variants={timingLineDraw}
            initial="hidden"
            animate="visible"
            className="my-2 md:my-3"
            style={{
              height: 3,
              background:
                "linear-gradient(90deg, var(--gold), var(--gold-bright), var(--gold))",
              transformOrigin: "left",
            }}
          />

          <div className="overflow-hidden">
            <motion.h1
              variants={raceLineSplitRight}
              initial="hidden"
              animate="visible"
              className="font-[family-name:var(--font-barlow)] font-900 uppercase leading-[0.85]"
              style={{
                fontSize: "clamp(5rem, 14vw, 14rem)",
                letterSpacing: "-0.02em",
                color: "var(--gold)",
              }}
            >
              {HERO.headline[1]}
            </motion.h1>
          </div>
        </div>

        {/* Subtitle — blur reveal */}
        <motion.p
          variants={blurReveal}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.8 }}
          className="font-[family-name:var(--font-space-mono)] text-[0.8rem] md:text-[0.85rem] uppercase tracking-[0.02em] max-w-xl mt-6 md:mt-8"
          style={{ color: "var(--text-on-dark)", opacity: 0.7, lineHeight: 1.7 }}
        >
          {HERO.subtitle}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.0 }}
          className="flex flex-wrap gap-4 mt-8"
        >
          <a
            href="#enroll"
            className="inline-flex items-center px-8 py-3.5 font-[family-name:var(--font-space-mono)] text-[0.75rem] font-700 uppercase tracking-[0.15em] transition-transform duration-300 hover:scale-105"
            style={{ background: "var(--gold)", color: "var(--navy-deep)" }}
          >
            {HERO.cta} →
          </a>
          <a
            href="#enroll"
            className="inline-flex items-center px-8 py-3.5 font-[family-name:var(--font-space-mono)] text-[0.75rem] font-700 uppercase tracking-[0.15em] border transition-all duration-300 hover:bg-[var(--gold)] hover:text-[var(--navy-deep)] hover:border-[var(--gold)]"
            style={{
              borderColor: "var(--gold-muted)",
              color: "var(--cream)",
            }}
          >
            {HERO.ctaSecondary}
          </a>
        </motion.div>

        {/* Stats row — FreeGame style bottom */}
        <motion.div
          variants={staggerContainer(0.08, 1.1)}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 md:grid-cols-4 gap-0 mt-12 md:mt-16 pt-6 max-w-2xl"
          style={{ borderTop: "1px solid rgba(201, 151, 0, 0.15)" }}
        >
          {HERO.stats.map((stat, i) => (
            <motion.div
              key={i}
              variants={blurReveal}
              className="py-2 md:py-0"
              style={{
                borderRight:
                  i < HERO.stats.length - 1
                    ? "1px solid rgba(201, 151, 0, 0.1)"
                    : "none",
                paddingRight: "1.5rem",
                paddingLeft: i > 0 ? "1.5rem" : "0",
              }}
            >
              <div
                className="font-[family-name:var(--font-barlow)] font-800 text-2xl md:text-3xl leading-none"
                style={{ color: "var(--gold)" }}
              >
                {stat.value}
              </div>
              <div
                className="font-[family-name:var(--font-space-mono)] text-[0.55rem] uppercase tracking-[0.15em] mt-1.5"
                style={{ color: "var(--text-muted)" }}
              >
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
