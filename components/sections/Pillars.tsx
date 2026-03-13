"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { PILLARS } from "@/lib/constants";
import { clipWipeBottom, numberGhostFade, staggerContainer, EASING } from "@/lib/animations";

function PillarCard({
  item,
  index,
}: {
  item: (typeof PILLARS.items)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className="relative py-14 md:py-20"
      style={{
        borderBottom:
          index < PILLARS.items.length - 1
            ? "1px solid rgba(201, 151, 0, 0.1)"
            : "none",
      }}
    >
      {/* Ghost number — FreeGame massive background number */}
      <motion.div
        variants={numberGhostFade}
        className="absolute top-1/2 left-0 -translate-y-1/2 font-[family-name:var(--font-barlow)] font-900 uppercase leading-none select-none pointer-events-none"
        style={{
          fontSize: "clamp(6rem, 15vw, 12rem)",
          color: "var(--gold)",
          opacity: 0.05,
        }}
      >
        {item.number}
      </motion.div>

      {/* Content — reveals after ghost number */}
      <motion.div
        variants={clipWipeBottom}
        transition={{ delay: 0.15 }}
        className="relative grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-6 md:gap-16 items-start pl-4 md:pl-8"
      >
        {/* Title — bold condensed */}
        <div>
          <div
            className="font-[family-name:var(--font-space-mono)] text-[0.65rem] uppercase tracking-widest mb-3"
            style={{ color: "var(--gold-muted)" }}
          >
            {item.number}
          </div>
          <h3
            className="font-[family-name:var(--font-barlow)] font-900 text-2xl md:text-3xl uppercase leading-tight"
            style={{ color: "var(--cream)" }}
          >
            {item.title}
          </h3>
        </div>

        {/* Description + detail */}
        <div>
          <p
            className="font-[family-name:var(--font-inter)] text-sm md:text-base leading-relaxed"
            style={{ color: "var(--text-on-dark)", opacity: 0.7 }}
          >
            {item.description}
          </p>
          <p
            className="font-[family-name:var(--font-inter)] text-sm leading-relaxed mt-4"
            style={{ color: "var(--text-muted)" }}
          >
            {item.detail}
          </p>
        </div>
      </motion.div>

      {/* Gold separator line between cards */}
      {index < PILLARS.items.length - 1 && (
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8, ease: EASING.editorial, delay: 0.4 }}
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{
            background: "linear-gradient(90deg, transparent, var(--gold-muted), transparent)",
            transformOrigin: "left",
          }}
        />
      )}
    </motion.div>
  );
}

export default function Pillars() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });

  return (
    <section
      id="pillars"
      className="py-20 md:py-32 px-6 md:px-10"
      style={{ background: "var(--navy-deep)" }}
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Section header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0 }}
          animate={headerInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-4"
        >
          <span className="section-label">{PILLARS.label}</span>
          <h2
            className="font-[family-name:var(--font-barlow)] font-900 text-4xl md:text-6xl uppercase tracking-tight mt-3"
            style={{ color: "var(--cream)" }}
          >
            {PILLARS.heading}
          </h2>
          <div
            className="gold-line mt-6"
            style={{ maxWidth: 120 }}
          />
        </motion.div>

        {/* Pillar cards — FreeGame numbered principles */}
        {PILLARS.items.map((item, i) => (
          <PillarCard key={i} item={item} index={i} />
        ))}
      </div>
    </section>
  );
}
