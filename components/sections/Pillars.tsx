"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { PILLARS } from "@/lib/constants";
import { clipWipeBottom, staggerContainer, EASING } from "@/lib/animations";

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
      variants={clipWipeBottom}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ delay: index * 0.15 }}
      className="relative py-12 md:py-16"
      style={{
        borderBottom: "1px solid rgba(201, 151, 0, 0.12)",
      }}
    >
      {/* 3-column FreeGame layout: title left, description center, number right */}
      <div className="grid grid-cols-1 md:grid-cols-[280px_1fr_80px] gap-6 md:gap-12 items-start">
        {/* Title — bold italic like FreeGame's DrukText */}
        <h3
          className="font-[family-name:var(--font-barlow)] font-900 text-2xl md:text-3xl uppercase leading-tight italic"
          style={{ color: "var(--cream)" }}
        >
          {item.title}
        </h3>

        {/* Description — monospace like FreeGame's PPSupplyMono */}
        <div>
          <p
            className="font-[family-name:var(--font-space-mono)] text-[0.8rem] uppercase leading-relaxed"
            style={{ color: "var(--text-on-dark)", opacity: 0.7 }}
          >
            {item.description}
          </p>
          <p
            className="font-[family-name:var(--font-inter)] text-sm leading-relaxed mt-4 italic"
            style={{ color: "var(--text-muted)" }}
          >
            {item.detail}
          </p>
        </div>

        {/* Number — right aligned like FreeGame's 001-005 */}
        <div
          className="font-[family-name:var(--font-space-mono)] text-[0.8rem] tracking-widest text-right hidden md:block"
          style={{ color: "var(--gold-muted)" }}
        >
          0{index + 1}
        </div>
      </div>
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
        {/* Section header — FreeGame's logo + FREEGAME + PRINCIPLES layout */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0 }}
          animate={headerInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-center justify-between mb-4 pb-6"
          style={{ borderBottom: "1px solid rgba(201, 151, 0, 0.2)" }}
        >
          <div className="flex items-center gap-6">
            {/* Gold square marker — FreeGame has their logo icon here */}
            <div
              className="w-10 h-10 flex items-center justify-center font-[family-name:var(--font-barlow)] font-900 text-lg"
              style={{ background: "var(--gold)", color: "var(--navy-deep)" }}
            >
              B
            </div>
            <h2
              className="font-[family-name:var(--font-barlow)] font-900 text-4xl md:text-5xl uppercase tracking-tight"
              style={{ color: "var(--cream)" }}
            >
              {SITE_NAME}
            </h2>
          </div>
          <div className="flex items-center gap-3 mt-4 md:mt-0">
            <span className="section-label">{PILLARS.label}</span>
            <div className="gold-pulse" />
          </div>
        </motion.div>

        {/* Pillar cards — FreeGame numbered principles */}
        {PILLARS.items.map((item, i) => (
          <PillarCard key={i} item={item} index={i} />
        ))}
      </div>
    </section>
  );
}

const SITE_NAME = "BMOC SPORTS";
