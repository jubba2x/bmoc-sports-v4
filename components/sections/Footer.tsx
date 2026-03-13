"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SITE, FOOTER } from "@/lib/constants";
import { letterExpand, staggerContainer, slideFromLeft } from "@/lib/animations";

export default function Footer() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <footer
      ref={ref}
      className="relative py-16 md:py-20 px-6 md:px-10"
      style={{
        background: "var(--navy-deep)",
        borderTop: "2px solid var(--gold)",
      }}
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Top row — FreeGame: tagline left, logo center, nav + social right */}
        <motion.div
          variants={staggerContainer(0.08, 0.1)}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12"
        >
          {/* Column 1: Brand + tagline */}
          <motion.div variants={slideFromLeft}>
            <div
              className="font-[family-name:var(--font-barlow)] font-900 text-2xl uppercase tracking-tight mb-4"
              style={{ color: "var(--cream)" }}
            >
              {SITE.name}
            </div>
            <motion.div
              variants={letterExpand}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="font-[family-name:var(--font-space-mono)] text-[0.65rem] uppercase flex items-center gap-3"
              style={{ color: "var(--gold)" }}
            >
              {SITE.tagline}
              <div className="gold-pulse" />
            </motion.div>
          </motion.div>

          {/* Column 2: Navigation */}
          <motion.div variants={slideFromLeft}>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {FOOTER.navLinks.map((link, i) => (
                <a
                  key={link}
                  href={FOOTER.navHrefs[i] || "#"}
                  className="font-[family-name:var(--font-space-mono)] text-[0.65rem] uppercase tracking-widest hover:opacity-100 transition-opacity duration-300"
                  style={{ color: "var(--text-on-dark)", opacity: 0.5 }}
                >
                  {link}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Column 3: Contact */}
          <motion.div variants={slideFromLeft}>
            <div className="space-y-2">
              <div
                className="font-[family-name:var(--font-space-mono)] text-[0.65rem] uppercase tracking-wider"
                style={{ color: "var(--text-muted)" }}
              >
                {SITE.location}
              </div>
              <div
                className="font-[family-name:var(--font-space-mono)] text-[0.65rem] uppercase tracking-wider"
                style={{ color: "var(--text-muted)" }}
              >
                {SITE.email}
              </div>
              <div
                className="font-[family-name:var(--font-space-mono)] text-[0.65rem] uppercase tracking-wider"
                style={{ color: "var(--text-muted)" }}
              >
                {SITE.hours}
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <div className="divider-line mb-8" />

        {/* Bottom row — copyright + credit */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div
            className="font-[family-name:var(--font-space-mono)] text-[0.6rem] uppercase tracking-wider"
            style={{ color: "var(--text-muted)" }}
          >
            © 2026 B.M.O.C. SPORTS. ALL RIGHTS RESERVED.
          </div>
          <a
            href={SITE.creditUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-[family-name:var(--font-space-mono)] text-[0.6rem] uppercase tracking-wider hover:opacity-100 transition-opacity duration-300"
            style={{ color: "var(--gold-muted)", opacity: 0.6 }}
          >
            {SITE.credit}
          </a>
        </div>
      </div>
    </footer>
  );
}
