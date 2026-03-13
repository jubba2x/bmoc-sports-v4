"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { TESTIMONIALS } from "@/lib/constants";
import { slideFromLeft, slideFromRight, staggerContainer } from "@/lib/animations";

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      id="testimonials"
      className="py-20 md:py-32 px-6 md:px-10 overflow-hidden"
      style={{ background: "var(--navy-deep)" }}
    >
      <div ref={ref} className="max-w-[1400px] mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="section-label">{TESTIMONIALS.label}</span>
          <h2
            className="font-[family-name:var(--font-barlow)] font-900 text-4xl md:text-6xl uppercase tracking-tight mt-3"
            style={{ color: "var(--cream)" }}
          >
            {TESTIMONIALS.heading}
          </h2>
        </motion.div>

        {/* Testimonial cards — alternating slide L/R */}
        <motion.div
          variants={staggerContainer(0.12, 0.2)}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {TESTIMONIALS.items.map((testimonial, i) => (
            <motion.div
              key={i}
              variants={i % 2 === 0 ? slideFromLeft : slideFromRight}
              className="relative p-8 md:p-10"
              style={{
                background: "rgba(26, 58, 92, 0.3)",
                borderTop: "2px solid var(--gold)",
              }}
            >
              {/* Large quote mark — FreeGame minimal aesthetic */}
              <div
                className="absolute top-4 right-6 font-[family-name:var(--font-barlow)] font-900 text-6xl leading-none select-none"
                style={{ color: "var(--gold)", opacity: 0.08 }}
              >
                {"\u201C"}
              </div>

              {/* Quote */}
              <p
                className="font-[family-name:var(--font-inter)] text-sm md:text-base leading-relaxed mb-6 relative"
                style={{ color: "var(--text-on-dark)", opacity: 0.8 }}
              >
                {"\u201C"}{testimonial.quote}{"\u201D"}
              </p>

              {/* Attribution */}
              <div className="flex items-center justify-between">
                <div>
                  <div
                    className="font-[family-name:var(--font-barlow)] font-700 text-base uppercase"
                    style={{ color: "var(--cream)" }}
                  >
                    {testimonial.name}
                  </div>
                  <div
                    className="font-[family-name:var(--font-space-mono)] text-[0.65rem] uppercase tracking-wider mt-1"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {testimonial.role}
                  </div>
                </div>

                {/* Stat badge */}
                <div className="text-right">
                  <div
                    className="font-[family-name:var(--font-barlow)] font-900 text-lg"
                    style={{ color: "var(--gold-bright)" }}
                  >
                    {testimonial.stat}
                  </div>
                  <div
                    className="font-[family-name:var(--font-space-mono)] text-[0.55rem] uppercase tracking-wider"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {testimonial.statLabel} | {testimonial.period}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
