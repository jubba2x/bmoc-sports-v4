"use client";

import { useRef } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { CTA as CTA_CONTENT, SITE } from "@/lib/constants";
import { goldLineExpand } from "@/lib/animations";

function MagneticButton({
  children,
  href,
  primary = false,
}: {
  children: React.ReactNode;
  href: string;
  primary?: boolean;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 20 });
  const springY = useSpring(y, { stiffness: 200, damping: 20 });

  const handleMouse = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * 0.15);
    y.set((e.clientY - cy) * 0.15);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      style={{ x: springX, y: springY }}
      className={`inline-flex items-center px-10 py-4 font-[family-name:var(--font-space-mono)] text-[0.8rem] font-700 uppercase tracking-[0.15em] transition-shadow duration-300 ${
        primary ? "hover:shadow-[0_0_30px_rgba(12,35,64,0.3)]" : ""
      }`}
      whileHover={{ scale: 1.03 }}
    >
      <span
        style={{
          background: primary ? "var(--navy-deep)" : "transparent",
          color: primary ? "var(--gold-bright)" : "var(--navy-deep)",
          border: primary ? "none" : "2px solid var(--navy-deep)",
          padding: "1rem 2.5rem",
          display: "inline-flex",
        }}
      >
        {children}
      </span>
    </motion.a>
  );
}

export default function CTA() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      id="enroll"
      className="relative py-24 md:py-36 px-6 md:px-10 overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, var(--gold) 0%, var(--gold-bright) 50%, var(--gold) 100%)",
      }}
    >
      {/* Ghost watermark — FreeGame's pre-footer massive text */}
      <div
        className="absolute bottom-0 left-0 right-0 font-[family-name:var(--font-barlow)] font-900 uppercase leading-none select-none pointer-events-none text-center"
        style={{
          fontSize: "clamp(8rem, 22vw, 22rem)",
          color: "var(--navy-deep)",
          opacity: 0.04,
          transform: "translateY(20%)",
        }}
      >
        LEGACY
      </div>

      <motion.div
        ref={ref}
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8 }}
        className="max-w-3xl mx-auto text-center relative"
      >
        <h2
          className="font-[family-name:var(--font-barlow)] font-900 text-5xl md:text-7xl uppercase tracking-tight mb-6"
          style={{ color: "var(--navy-deep)" }}
        >
          {CTA_CONTENT.heading}
        </h2>

        <motion.div
          variants={goldLineExpand}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mx-auto mb-8 w-24"
          style={{
            height: 3,
            background: "var(--navy-deep)",
            transformOrigin: "center",
          }}
        />

        <p
          className="font-[family-name:var(--font-inter)] text-base md:text-lg leading-relaxed mb-10 max-w-xl mx-auto"
          style={{ color: "var(--navy-deep)", opacity: 0.75 }}
        >
          {CTA_CONTENT.body}
        </p>

        {/* Magnetic CTA buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <MagneticButton href="#enroll" primary>
            {CTA_CONTENT.primary} →
          </MagneticButton>
          <MagneticButton href="#enroll">
            {CTA_CONTENT.secondary}
          </MagneticButton>
        </div>

        {/* Contact info */}
        <div
          className="font-[family-name:var(--font-space-mono)] text-[0.7rem] uppercase tracking-widest flex flex-wrap justify-center gap-6"
          style={{ color: "var(--navy-deep)", opacity: 0.6 }}
        >
          <span>{SITE.location}</span>
          <span>{SITE.phone}</span>
          <span>{SITE.hours}</span>
        </div>
      </motion.div>
    </section>
  );
}
