import React, { Suspense, lazy, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  ArrowDown,
} from "lucide-react";
import { profile } from "../constants";

const HeroScene = lazy(() => import("./HeroScene"));

const Hero = ({ onOpenResume }) => {
  const [roleIdx, setRoleIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % profile.domains.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="home"
      className="relative w-full min-h-[100svh] flex flex-col justify-center overflow-hidden pt-20 pb-12"
    >
      {/* Subtle architectural background */}
      <div
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-65"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-32 right-[-10%] w-[520px] h-[520px] rounded-full bg-accent/15 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 left-[-10%] w-[460px] h-[460px] rounded-full bg-accent-cyan/10 blur-[120px]"
        aria-hidden="true"
      />

      {/* Lightweight Interactive 3D Dimension Lattice */}
      <Suspense fallback={null}>
        <HeroScene />
      </Suspense>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center my-auto">
        {/* Left: Editorial Copy */}
        <div className="lg:col-span-7 flex flex-col items-start text-left order-2 lg:order-1">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-line bg-surface/75 backdrop-blur-md mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-cyan opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-cyan" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-secondary">
              {profile.brand} · {profile.pillarsTagline}
            </span>
          </motion.div>

          {/* Dominant Name */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-semibold tracking-[-0.04em] leading-[0.94] text-[clamp(2.85rem,7.2vw,5.4rem)] text-ink"
          >
            <span className="block">DIVAKAR</span>
            <span className="block text-gradient-brand">EJILAN</span>
          </motion.h1>

          {/* Dynamic focus line */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-5 flex items-center gap-2.5 h-7"
          >
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
              Focus /
            </span>
            <div className="relative overflow-hidden h-6 min-w-[210px]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={profile.domains[roleIdx]}
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -16, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 font-mono text-xs sm:text-sm font-medium text-accent-cyan flex items-center"
                >
                  {profile.domains[roleIdx]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Exact Positioning Line */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            className="mt-4 text-base sm:text-lg lg:text-xl text-ink-secondary leading-relaxed max-w-xl"
          >
            {profile.positioning}
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <button
              type="button"
              onClick={() => scrollTo("projects")}
              className="group inline-flex items-center gap-2 px-5 py-3 rounded-full bg-ink text-canvas font-medium text-sm hover:opacity-90 transition-all"
            >
              Explore Projects
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-line-strong bg-surface/70 backdrop-blur-md text-ink font-medium text-sm hover:bg-elevated transition-colors"
            >
              <FileText className="w-4 h-4 text-accent-cyan" />
              Resume
            </button>

            <button
              type="button"
              onClick={() => scrollTo("contact")}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-full text-ink-secondary hover:text-ink font-medium text-sm transition-colors"
            >
              Contact
            </button>
          </motion.div>

          {/* Social & Copy Email Strip */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38 }}
            className="mt-8 pt-6 border-t border-line w-full max-w-md flex flex-wrap items-center gap-2.5"
          >
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-line bg-surface/60 text-xs text-ink-secondary hover:text-ink hover:border-line-strong transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-line bg-surface/60 text-xs text-ink-secondary hover:text-ink hover:border-line-strong transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
              LinkedIn
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-line bg-surface/60 text-xs text-ink-secondary hover:text-ink hover:border-line-strong transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Email copied</span>
                </>
              ) : (
                <>
                  <Mail className="w-3.5 h-3.5" />
                  <span>Copy email</span>
                  <Copy className="w-3 h-3 opacity-60" />
                </>
              )}
            </button>
          </motion.div>
        </div>

        {/* Right: Studio Portrait Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2"
        >
          <div className="relative w-[240px] xs:w-[270px] sm:w-[320px] lg:w-[360px] aspect-[4/5]">
            {/* Ambient halo */}
            <div
              className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-accent/20 via-transparent to-accent-cyan/15 blur-2xl"
              aria-hidden="true"
            />
            {/* Architectural frame */}
            <div className="relative w-full h-full rounded-[1.75rem] border border-line-strong bg-[#0c0a16] overflow-hidden shadow-glass group">
              <img
                src={profile.portrait}
                alt="Portrait of Divakar Ejilan"
                className="w-full h-full object-cover object-top scale-[1.03] transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                loading="eager"
                decoding="async"
              />
              {/* Edge vignette to blend studio border smoothly */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 68% 72% at 50% 42%, transparent 48%, rgba(6,6,8,0.68) 88%, rgba(6,6,8,0.92) 100%)",
                }}
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#060608] via-[#060608]/55 to-transparent" />

              {/* Subtle bottom label inside frame */}
              <div className="absolute bottom-4 inset-x-4 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.18em] text-white/75">
                <span>B.Tech IT · 2022–26</span>
                <span className="text-accent-cyan">Puducherry, IN</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        type="button"
        onClick={() => scrollTo("about")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        aria-label="Scroll to About section"
        className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-1.5 text-ink-muted hover:text-ink transition-colors"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.25em]">
          Scroll
        </span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="w-3.5 h-3.5" />
        </motion.span>
      </motion.button>
    </section>
  );
};

export default Hero;
