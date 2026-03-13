"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { SITE, NAV_LINKS } from "@/lib/constants";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Main nav — transparent overlay like FreeGame, condenses on scroll */}
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 transition-colors duration-500"
        style={{
          backgroundColor: scrolled
            ? "rgba(12, 35, 64, 0.92)"
            : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
        }}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex items-center justify-between h-16 md:h-20">
          {/* Logo — FreeGame uses bold condensed left-aligned */}
          <a
            href="#"
            className="font-[family-name:var(--font-barlow)] font-900 text-xl md:text-2xl tracking-tight uppercase"
            style={{ color: "var(--cream)" }}
          >
            {SITE.name}
          </a>

          {/* Desktop links — monospace uppercase like FreeGame */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-[family-name:var(--font-space-mono)] text-[0.7rem] uppercase tracking-widest hover:opacity-100 transition-opacity duration-300"
                style={{ color: "var(--text-on-dark)", opacity: 0.7 }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#enroll"
              className="font-[family-name:var(--font-space-mono)] text-[0.7rem] uppercase tracking-widest px-5 py-2.5 transition-all duration-300 hover:scale-105"
              style={{
                background: "var(--gold)",
                color: "var(--navy-deep)",
                fontWeight: 700,
              }}
            >
              ENROLL NOW
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden relative z-50"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span style={{ color: "var(--cream)" }}>
              {menuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </span>
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu — clip-path wipe from top */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8"
            style={{ background: "var(--navy-deep)" }}
          >
            {NAV_LINKS.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.06, duration: 0.4 }}
                className="font-[family-name:var(--font-barlow)] text-3xl font-800 uppercase tracking-tight"
                style={{ color: "var(--cream)" }}
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href="#enroll"
              onClick={() => setMenuOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="font-[family-name:var(--font-space-mono)] text-sm uppercase tracking-widest px-8 py-3 mt-4"
              style={{
                background: "var(--gold)",
                color: "var(--navy-deep)",
                fontWeight: 700,
              }}
            >
              ENROLL NOW
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
