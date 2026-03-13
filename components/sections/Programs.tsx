"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { PROGRAMS } from "@/lib/constants";
import { scaleBlur, EASING } from "@/lib/animations";

export default function Programs() {
  const [active, setActive] = useState<"football" | "basketball">("football");
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const program = active === "football" ? PROGRAMS.football : PROGRAMS.basketball;

  return (
    <section
      id="programs"
      className="py-20 md:py-32 px-6 md:px-10"
      style={{ background: "var(--navy-mid)" }}
    >
      <div ref={ref} className="max-w-[1400px] mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="section-label">{PROGRAMS.label}</span>
          <h2
            className="font-[family-name:var(--font-barlow)] font-900 text-4xl md:text-6xl uppercase tracking-tight mt-3"
            style={{ color: "var(--cream)" }}
          >
            {PROGRAMS.heading}
          </h2>
        </motion.div>

        {/* Tab toggle — two sport buttons */}
        <div className="flex gap-4 mb-10">
          {(["football", "basketball"] as const).map((sport) => (
            <button
              key={sport}
              onClick={() => setActive(sport)}
              className="font-[family-name:var(--font-space-mono)] text-[0.75rem] uppercase tracking-widest px-6 py-3 transition-all duration-300"
              style={{
                background:
                  active === sport ? "var(--gold)" : "transparent",
                color:
                  active === sport ? "var(--navy-deep)" : "var(--cream)",
                border:
                  active === sport
                    ? "1px solid var(--gold)"
                    : "1px solid rgba(201, 151, 0, 0.2)",
                fontWeight: active === sport ? 700 : 400,
              }}
            >
              {sport}
            </button>
          ))}
        </div>

        {/* Program card — scaleBlur entrance */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            variants={scaleBlur}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="relative p-8 md:p-12"
            style={{
              background: "rgba(12, 35, 64, 0.6)",
              border: "1px solid rgba(201, 151, 0, 0.1)",
              backdropFilter: "blur(8px)",
            }}
          >
            {/* Label — monospace like FreeGame */}
            <div
              className="font-[family-name:var(--font-space-mono)] text-[0.7rem] uppercase tracking-widest mb-4"
              style={{ color: "var(--gold)" }}
            >
              {program.label}
            </div>

            {/* Title */}
            <h3
              className="font-[family-name:var(--font-barlow)] font-900 text-3xl md:text-4xl uppercase tracking-tight mb-4"
              style={{ color: "var(--cream)" }}
            >
              {program.title}
            </h3>

            {/* Description */}
            <p
              className="font-[family-name:var(--font-inter)] text-sm md:text-base leading-relaxed max-w-2xl mb-8"
              style={{ color: "var(--text-on-dark)", opacity: 0.7 }}
            >
              {program.description}
            </p>

            {/* Divider */}
            <div className="divider-line mb-8" />

            {/* Features grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {program.features.map((feature, i) => (
                <motion.div
                  key={feature}
                  initial={{ x: i % 2 === 0 ? -30 : 30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{
                    delay: 0.1 + i * 0.06,
                    duration: 0.5,
                    ease: EASING.snappy,
                  }}
                  className="flex items-start gap-3"
                >
                  <span
                    className="mt-1 w-2 h-2 shrink-0"
                    style={{ background: "var(--gold)", transform: "rotate(45deg)" }}
                  />
                  <span
                    className="font-[family-name:var(--font-space-mono)] text-[0.75rem] uppercase tracking-wide"
                    style={{ color: "var(--text-on-dark)", opacity: 0.65 }}
                  >
                    {feature}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
