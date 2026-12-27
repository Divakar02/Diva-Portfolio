import React from "react";
import { motion } from "framer-motion";
import { Compass, Layers, Rocket, Quote } from "lucide-react";
import {
  profile,
  dimensions,
  achievements,
  certifications,
  projects,
} from "../constants";
import { styles } from "../styles";

const iconMap = {
  "01": Compass,
  "02": Layers,
  "03": Rocket,
};

const About = () => {
  const verifiedFacts = [
    { value: "8.77", label: "B.Tech IT CGPA", detail: "First Class w/ Distinction" },
    { value: `${projects.length}`, label: "Core Prototypes", detail: "AI · Full-Stack · IoT · Mobile" },
    { value: `${achievements.length}`, label: "Honors & Awards", detail: "Hackathons, Expos & Papers" },
    { value: `${certifications.length}`, label: "Certifications", detail: "Ocean Academy & NPTEL" },
  ];

  return (
    <section id="about" className={styles.section}>
      <div className={styles.container}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
        >
          <div className="lg:col-span-5">
            <span className={styles.eyebrow}>
              <span className="w-6 h-px bg-accent-cyan" />
              01 / About
            </span>
            <h2 className={`${styles.heading} mt-4`}>
              {profile.concept}
            </h2>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.22em] text-ink-muted">
              {profile.pillarsTagline}
            </p>
          </div>

          <div className="lg:col-span-7 space-y-5 text-ink-secondary text-base sm:text-[17px] leading-[1.72]">
            <p>
              I&apos;m <span className="text-ink font-medium">{profile.name}</span>, an
              Information Technology undergraduate (2022–2026) at Sri Manakula Vinayagar
              Engineering College, Puducherry, passionate about engineering software that
              pairs human-centered design with practical intelligence.
            </p>
            <p>
              My work spans full-stack web applications using React, Node.js, and Django,
              cross-platform mobile development with Flutter and Firebase, and applied AI/ML
              research across healthcare, public safety, and biometric authentication. I
              enjoy exploring cloud technologies, IoT hardware prototyping with Arduino and
              ESP32, and emerging architectures that solve tangible problems.
            </p>
            <p>
              I currently serve as SPOC (Captain) for the Kaar Technologies Campus Program
              at SMVEC, completed an AICTE virtual internship in Python Full Stack
              Development, and hold an upcoming SAP Analyst offer at Kaar Technologies.
            </p>
          </div>
        </motion.div>

        {/* The 3D Dimensions Triptych */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {dimensions.map((dim, idx) => {
            const Icon = iconMap[dim.index];
            return (
              <motion.article
                key={dim.index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="surface-card rounded-2xl p-6 sm:p-7 flex flex-col group relative overflow-hidden"
              >
                <div
                  className="pointer-events-none absolute -top-20 -right-20 w-44 h-44 rounded-full bg-accent/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  aria-hidden="true"
                />
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-xs text-ink-muted">
                    {dim.index}
                  </span>
                  <div className="w-9 h-9 rounded-xl border border-line bg-elevated flex items-center justify-center text-accent-cyan group-hover:border-accent-cyan/40 transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>

                <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">
                  {dim.title}
                </h3>
                <p className="text-xs font-mono uppercase tracking-[0.14em] text-accent mt-1">
                  {dim.subtitle}
                </p>
                <p className="mt-4 text-sm text-ink-secondary leading-relaxed flex-1">
                  {dim.description}
                </p>

                <div className="mt-6 pt-4 border-t border-line flex flex-wrap gap-2">
                  {dim.highlights.map((item) => (
                    <span
                      key={item}
                      className="text-[11px] font-mono text-ink-muted"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Philosophy Statement */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mt-6 rounded-2xl border border-line bg-gradient-to-r from-accent/[0.08] via-surface to-accent-cyan/[0.06] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6"
        >
          <div className="w-10 h-10 rounded-full border border-line-strong bg-surface flex items-center justify-center shrink-0 text-accent-cyan">
            <Quote className="w-4 h-4" />
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-ink-muted mb-1">
              Personal Philosophy
            </p>
            <p className="font-display text-lg sm:text-xl lg:text-2xl font-medium tracking-tight text-ink">
              &ldquo;{profile.philosophy}&rdquo;
            </p>
          </div>
        </motion.div>

        {/* Verified Highlights Strip */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-px bg-line rounded-2xl overflow-hidden border border-line">
          {verifiedFacts.map((fact) => (
            <div
              key={fact.label}
              className="bg-surface px-5 py-6 flex flex-col gap-1"
            >
              <span className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
                {fact.value}
              </span>
              <span className="text-sm font-medium text-ink-secondary">
                {fact.label}
              </span>
              <span className="text-xs text-ink-muted">{fact.detail}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="hairline-divider max-w-6xl mx-auto mt-20 sm:mt-24" />
    </section>
  );
};

export default About;
