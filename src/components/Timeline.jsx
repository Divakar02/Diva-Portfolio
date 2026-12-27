import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Briefcase, GraduationCap, MapPin, Calendar, Award } from "lucide-react";
import { experienceData, educationData } from "../constants";
import { styles } from "../styles";

const TABS = [
  { id: "all", label: "All" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
];

const Timeline = () => {
  const [tab, setTab] = useState("all");

  const combined =
    tab === "experience"
      ? experienceData
      : tab === "education"
      ? educationData
      : [...experienceData, ...educationData];

  return (
    <section id="experience" className={styles.section}>
      <div className={styles.container}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div>
            <span className={styles.eyebrow}>
              <span className="w-6 h-px bg-accent-cyan" />
              05 / Journey
            </span>
            <h2 className={`${styles.heading} mt-4`}>
              Experience &amp; Education
            </h2>
          </div>

          {/* Toggle */}
          <div className="inline-flex items-center gap-1 p-1 rounded-full border border-line bg-surface self-start md:self-auto">
            {TABS.map((t) => {
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`relative px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    active ? "text-canvas" : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="timeline-tab-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-ink"
                    />
                  )}
                  <span className="relative z-10">{t.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Timeline List */}
        <div className="mt-12 relative">
          {/* Vertical hairline */}
          <div
            className="hidden sm:block absolute left-[19px] top-2 bottom-2 w-px bg-line-strong"
            aria-hidden="true"
          />

          <motion.div layout className="space-y-5">
            <AnimatePresence mode="popLayout">
              {combined.map((item, idx) => {
                const isExp = item.kind === "experience";
                const Icon = isExp ? Briefcase : GraduationCap;

                return (
                  <motion.article
                    key={`${item.kind}-${item.id}`}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, delay: idx * 0.04 }}
                    className="relative sm:pl-14"
                  >
                    {/* Node Icon */}
                    <div
                      className={`hidden sm:flex absolute left-0 top-6 w-10 h-10 rounded-full border items-center justify-center bg-surface z-10 ${
                        isExp
                          ? "border-accent/40 text-accent"
                          : "border-accent-cyan/40 text-accent-cyan"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>

                    <div className="surface-card rounded-2xl p-5 sm:p-6">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`font-mono text-[10px] uppercase tracking-[0.16em] px-2.5 py-0.5 rounded-full border ${
                                isExp
                                  ? "border-accent/30 bg-accent-soft text-accent"
                                  : "border-accent-cyan/30 bg-accent-cyan/10 text-accent-cyan"
                              }`}
                            >
                              {isExp ? item.type : "Education"}
                            </span>
                            <span
                              className={`font-mono text-[10px] uppercase tracking-[0.14em] px-2 py-0.5 rounded-full ${
                                item.status === "Completed"
                                  ? "bg-emerald-500/10 text-emerald-500 dark:text-emerald-400"
                                  : item.status === "Upcoming"
                                  ? "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                                  : "bg-sky-500/10 text-sky-600 dark:text-sky-400"
                              }`}
                            >
                              {item.status}
                            </span>
                          </div>

                          <h3 className="font-display text-lg sm:text-xl font-semibold text-ink pt-1">
                            {item.role}
                          </h3>
                          <p className="text-sm text-ink-secondary font-medium">
                            {item.organization}
                          </p>
                        </div>

                        <div className="flex flex-col sm:items-end gap-1.5 text-xs text-ink-muted shrink-0">
                          <span className="inline-flex items-center gap-1.5 font-mono">
                            <Calendar className="w-3.5 h-3.5" />
                            {item.duration}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5" />
                            {item.location}
                          </span>
                        </div>
                      </div>

                      {item.description && (
                        <p className="mt-3.5 text-sm text-ink-secondary leading-relaxed">
                          {item.description}
                        </p>
                      )}

                      {(item.score || (item.skills && item.skills.length > 0)) && (
                        <div className="mt-4 pt-4 border-t border-line flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap gap-1.5">
                            {item.skills?.map((skill) => (
                              <span
                                key={skill}
                                className="px-2.5 py-0.5 rounded-md border border-line bg-elevated/70 font-mono text-[11px] text-ink-secondary"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>

                          {item.score && (
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink">
                              <Award className="w-3.5 h-3.5 text-accent-cyan" />
                              <span className="font-mono">{item.score}</span>
                              {item.distinction && (
                                <span className="text-ink-muted hidden sm:inline">
                                  · {item.distinction}
                                </span>
                              )}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      <div className="hairline-divider max-w-6xl mx-auto mt-20 sm:mt-24" />
    </section>
  );
};

export default Timeline;
