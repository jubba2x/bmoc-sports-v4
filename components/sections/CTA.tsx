"use client";

import { useRef, useState } from "react";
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
  const [hovered, setHovered] = useState(false);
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
    setHovered(false);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseMove={handleMouse}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={reset}
      style={{
        x: springX,
        y: springY,
        background: primary ? "var(--navy-deep)" : "transparent",
        color: primary ? "var(--gold-bright)" : "var(--navy-deep)",
        border: primary ? "none" : "2px solid var(--navy-deep)",
        padding: "1rem 2.5rem",
        position: "relative",
        display: "inline-flex",
      }}
      className="font-[family-name:var(--font-space-mono)] text-[0.8rem] font-700 uppercase tracking-[0.15em]"
      whileHover={{ scale: 1.03 }}
    >
      {children}
      {/* Idle pulse ring — gold box-shadow animation when not hovered */}
      {!hovered && primary && (
        <span
          className="absolute inset-0 pointer-events-none"
          style={{
            boxShadow: "0 0 0 0 rgba(12, 35, 64, 0.4)",
            animation: "ctaPulse 2s ease-in-out infinite",
          }}
        />
      )}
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
      {/* Inline keyframe for pulse ring */}
      <style>{`
        @keyframes ctaPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(12, 35, 64, 0.4); }
          50% { box-shadow: 0 0 0 10px rgba(12, 35, 64, 0); }
        }
      `}</style>

      {/* Ghost watermark — "GO" */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-[family-name:var(--font-barlow)] font-900 uppercase leading-none select-none pointer-events-none"
        style={{
          fontSize: "clamp(12rem, 30vw, 30rem)",
          color: "var(--navy-deep)",
          opacity: 0.04,
        }}
      >
        GO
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
