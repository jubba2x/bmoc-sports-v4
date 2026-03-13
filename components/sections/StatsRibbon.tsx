"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { HERO } from "@/lib/constants";
import { countUpTo } from "@/lib/animations";

function AnimatedStat({ value, label }: { value: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState("0");
  const numericMatch = value.match(/(\d+)/);
  const suffix = value.replace(/\d+/, "");

  useEffect(() => {
    if (isInView && numericMatch) {
      const target = parseInt(numericMatch[1]);
      countUpTo(target, 1.5, (val) => setDisplay(String(val)));
    } else if (isInView) {
      setDisplay(value);
    }
  }, [isInView, value, numericMatch]);

  return (
    <div ref={ref} className="text-center py-4 md:py-0">
      <div
        className="font-[family-name:var(--font-barlow)] font-900 text-3xl md:text-4xl leading-none"
        style={{ color: "var(--gold-bright)" }}
      >
        {numericMatch ? display + suffix : display}
      </div>
      <div
        className="font-[family-name:var(--font-space-mono)] text-[0.6rem] uppercase tracking-[0.2em] mt-2"
        style={{ color: "var(--text-on-dark)", opacity: 0.5 }}
      >
        {label}
      </div>
    </div>
  );
}

export default function StatsRibbon() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 0.6 }}
      className="relative py-8 md:py-10"
      style={{
        background: "var(--navy-mid)",
        borderTop: "1px solid rgba(201, 151, 0, 0.3)",
        borderBottom: "1px solid rgba(201, 151, 0, 0.3)",
      }}
    >
      {/* Scan-line texture — broadcast feel */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 1px, rgba(201, 151, 0, 0.015) 1px, rgba(201, 151, 0, 0.015) 2px)",
        }}
      />

      <div className="max-w-[1400px] mx-auto px-6 md:px-10 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-0 relative">
        {HERO.stats.map((stat, i) => (
          <div
            key={i}
            style={{
              borderRight:
                i < HERO.stats.length - 1
                  ? "1px solid rgba(201, 151, 0, 0.12)"
                  : "none",
            }}
          >
            <AnimatedStat value={stat.value} label={stat.label} />
          </div>
        ))}
      </div>
    </motion.section>
  );
}
