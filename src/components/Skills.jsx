import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  SiReact,
  SiFlutter,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiDjango,
  SiFlask,
  SiGraphql,
  SiPython,
  SiDart,
  SiC,
  SiCplusplus,
  SiTensorflow,
  SiMongodb,
  SiMysql,
  SiFirebase,
  SiGit,
  SiArduino,
  SiGooglemaps,
} from "react-icons/si";
import { FaJava } from "react-icons/fa6";
import {
  Layers,
  Globe,
  ShieldCheck,
  Brain,
  Network,
  ScanFace,
  Sparkles,
  Bot,
  Cloud,
  Rocket,
  Blocks,
  Link2,
  Cpu,
  Activity,
  Code2,
  Palette,
} from "lucide-react";
import { skillCategories } from "../constants";
import { styles } from "../styles";

const iconRegistry = {
  react: SiReact,
  flutter: SiFlutter,
  javascript: SiJavascript,
  html5: SiHtml5,
  css3: SiCss3,
  bootstrap: SiBootstrap,
  material: Palette,
  layers: Layers,
  nodejs: SiNodedotjs,
  express: SiExpress,
  django: SiDjango,
  flask: SiFlask,
  api: Globe,
  graphql: SiGraphql,
  shield: ShieldCheck,
  python: SiPython,
  java: FaJava,
  dart: SiDart,
  c: SiC,
  cpp: SiCplusplus,
  tensorflow: SiTensorflow,
  brain: Brain,
  network: Network,
  scan: ScanFace,
  sparkles: Sparkles,
  bot: Bot,
  mongodb: SiMongodb,
  mysql: SiMysql,
  firebase: SiFirebase,
  cloud: Cloud,
  rocket: Rocket,
  blocks: Blocks,
  link: Link2,
  git: SiGit,
  arduino: SiArduino,
  cpu: Cpu,
  activity: Activity,
  map: SiGooglemaps,
  code: Code2,
};

const Skills = () => {
  const [activeId, setActiveId] = useState("all");

  const visibleCategories =
    activeId === "all"
      ? skillCategories
      : skillCategories.filter((c) => c.id === activeId);

  return (
    <section id="skills" className={styles.section}>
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
              02 / Technical Expertise
            </span>
            <h2 className={`${styles.heading} mt-4`}>
              Tools &amp; Technologies
            </h2>
          </div>
          <p className="text-sm sm:text-base text-ink-secondary max-w-md">
            Core technologies drawn directly from shipped prototypes, coursework,
            internships, and verified certifications.
          </p>
        </motion.div>

        {/* Filter Pills */}
        <div className="mt-10 flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
          <button
            type="button"
            onClick={() => setActiveId("all")}
            className={`relative px-3.5 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-colors border ${
              activeId === "all"
                ? "text-canvas border-transparent"
                : "text-ink-secondary border-line bg-surface hover:text-ink hover:border-line-strong"
            }`}
          >
            {activeId === "all" && (
              <motion.span
                layoutId="skills-filter-pill"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-full bg-ink"
              />
            )}
            <span className="relative z-10">All Categories</span>
          </button>

          {skillCategories.map((cat) => {
            const isSelected = activeId === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveId(cat.id)}
                className={`relative px-3.5 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-colors border ${
                  isSelected
                    ? "text-canvas border-transparent"
                    : "text-ink-secondary border-line bg-surface hover:text-ink hover:border-line-strong"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="skills-filter-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-ink"
                  />
                )}
                <span className="relative z-10">{cat.short}</span>
              </button>
            );
          })}
        </div>

        {/* Categorized Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className={`surface-card rounded-2xl p-6 flex flex-col ${
                visibleCategories.length === 1 ? "md:col-span-2 lg:col-span-3" : ""
              }`}
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-cyan font-medium">
                    {category.label}
                  </h3>
                  <p className="text-xs text-ink-muted mt-1.5 leading-relaxed">
                    {category.description}
                  </p>
                </div>
                <span className="font-mono text-[11px] text-ink-muted shrink-0">
                  {category.skills.length}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => {
                  const Icon = iconRegistry[skill.icon] || Code2;
                  return (
                    <span
                      key={`${category.id}-${skill.name}`}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-line bg-elevated/75 text-xs font-medium text-ink-secondary hover:text-ink hover:border-accent/50 hover:bg-accent-soft transition-colors"
                    >
                      <Icon className="w-3.5 h-3.5 text-ink-muted shrink-0" />
                      {skill.name}
                    </span>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="hairline-divider max-w-6xl mx-auto mt-20 sm:mt-24" />
    </section>
  );
};

export default Skills;
