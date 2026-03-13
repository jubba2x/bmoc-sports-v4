"use client";

import { useEffect } from "react";
import Navbar from "./Navbar";
import Hero from "./sections/Hero";
import StatsRibbon from "./sections/StatsRibbon";
import Pillars from "./sections/Pillars";
import Programs from "./sections/Programs";
import Legacy from "./sections/Legacy";
import Testimonials from "./sections/Testimonials";
import ChatSection from "./sections/ChatSection";
import CTA from "./sections/CTA";
import Footer from "./sections/Footer";

export default function ClientApp() {
  useEffect(() => {
    const initLenis = async () => {
      const Lenis = (await import("lenis")).default;
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
      function raf(time: number) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    };
    initLenis();
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <StatsRibbon />
        <Pillars />
        <Programs />
        <Legacy />
        <Testimonials />
        <ChatSection />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
