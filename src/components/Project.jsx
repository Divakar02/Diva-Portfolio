import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Github,
  Trophy,
  X,
  CheckCircle2,
} from "lucide-react";
import { projects } from "../constants";
import { styles } from "../styles";

const FILTER_OPTIONS = ["All", "AI / ML", "IoT & Wearable", "Full Stack", "Public Safety", "Commerce"];

const ProjectDetailModal = ({ project, onClose }) => {
  const [imgIdx, setImgIdx] = useState(0);

  useEffect(() => {
    setImgIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        setImgIdx((prev) => (prev + 1) % project.images.length);
      }
      if (e.key === "ArrowLeft") {
        setImgIdx((prev) => (prev - 1 + project.images.length) % project.images.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl bg-surface border border-line-strong shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 px-5 sm:px-7 py-5 border-b border-line bg-elevated/50">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-accent-cyan">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
                    {project.status}
                  </span>
                  <span className="text-ink-muted text-xs">·</span>
                  <span className="font-mono text-[11px] text-ink-muted">
                    {project.date}
                  </span>
                </div>
                <h3 className="font-display text-lg sm:text-2xl font-semibold text-ink leading-snug">
                  {project.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="w-9 h-9 rounded-full border border-line flex items-center justify-center text-ink-secondary hover:text-ink hover:border-line-strong transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="overflow-y-auto p-5 sm:p-7 space-y-7">
              {/* Image Gallery */}
              <div className="space-y-3">
                <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-black border border-line">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={project.images[imgIdx]}
                      src={project.images[imgIdx]}
                      alt={`${project.shortName} screenshot ${imgIdx + 1}`}
                      initial={{ opacity: 0.2, scale: 1.02 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.2 }}
                      transition={{ duration: 0.22 }}
                      className="w-full h-full object-contain bg-[#09090d]"
                    />
                  </AnimatePresence>

                  {project.images.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setImgIdx(
                            (prev) =>
                              (prev - 1 + project.images.length) %
                              project.images.length
                          )
                        }
                        aria-label="Previous image"
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/65 backdrop-blur-md border border-white/15 flex items-center justify-center text-white hover:bg-black/85 transition-colors"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setImgIdx((prev) => (prev + 1) % project.images.length)
                        }
                        aria-label="Next image"
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/65 backdrop-blur-md border border-white/15 flex items-center justify-center text-white hover:bg-black/85 transition-colors"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                      <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-[11px] font-mono text-white/90 border border-white/10">
                        {imgIdx + 1} / {project.images.length}
                      </div>
                    </>
                  )}
                </div>

                {/* Thumbnails */}
                {project.images.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                    {project.images.map((src, i) => (
                      <button
                        key={src}
                        type="button"
                        onClick={() => setImgIdx(i)}
                        className={`relative w-16 h-11 rounded-lg overflow-hidden border shrink-0 transition-all ${
                          i === imgIdx
                            ? "border-accent-cyan opacity-100"
                            : "border-line opacity-55 hover:opacity-90"
                        }`}
                      >
                        <img
                          src={src}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Content Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
                <div className="lg:col-span-2 space-y-6">
                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-cyan mb-2">
                      Overview
                    </h4>
                    <p className="text-sm sm:text-[15px] text-ink-secondary leading-relaxed">
                      {project.detailedDescription}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-cyan mb-2">
                      My Contribution
                    </h4>
                    <p className="text-sm text-ink-secondary leading-relaxed p-4 rounded-xl bg-elevated/60 border border-line">
                      {project.contribution}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-cyan mb-3">
                      Key Features
                    </h4>
                    <ul className="space-y-2">
                      {project.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-sm text-ink-secondary"
                        >
                          <CheckCircle2 className="w-4 h-4 text-accent-cyan shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-5">
                  <div className="p-4 rounded-xl border border-line bg-elevated/50 space-y-3">
                    {project.recognition && (
                      <div className="flex items-start gap-2.5 text-xs text-ink-secondary">
                        <Trophy className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                        <span>{project.recognition}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2.5 text-xs text-ink-secondary">
                      <Calendar className="w-4 h-4 text-ink-muted shrink-0" />
                      <span>{project.date}</span>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted mb-2.5">
                      Technology Stack
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag.name}
                          className="px-2.5 py-1 rounded-md border border-line bg-elevated text-xs font-mono text-ink-secondary"
                        >
                          {tag.name}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <a
                      href={project.github_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-ink text-canvas font-medium text-xs hover:opacity-90 transition-opacity"
                    >
                      <Github className="w-4 h-4" />
                      {project.github_label}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    {project.live_link && (
                      <a
                        href={project.live_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-line-strong text-ink font-medium text-xs hover:bg-elevated transition-colors"
                      >
                        <ArrowUpRight className="w-3.5 h-3.5" />
                        Open Live Prototype
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const Project = () => {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  const filtered =
    filter === "All"
      ? projects
      : projects.filter((p) => p.categories.includes(filter));

  return (
    <section id="projects" className={styles.section}>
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
              03 / Signature Projects
            </span>
            <h2 className={`${styles.heading} mt-4`}>Selected Projects<span className="text-accent-cyan">.</span></h2>
          </div>
          <p className="text-sm sm:text-base text-ink-secondary max-w-md">
            Three builds. Three different problems. One approach: turn useful ideas into working digital experiences.
          </p>
        </motion.div>

        <div className="mt-8 flex flex-wrap gap-3 text-[11px] font-mono uppercase tracking-[0.14em] text-ink-muted">
          <span>03 Signature Builds</span>
          <span className="text-line-strong">/</span>
          <span>Source + Live Prototype</span>
          <span className="text-line-strong">/</span>
          <span>Designed & Developed</span>
        </div>

        {/* Category Filter */}
        <div className="mt-10 flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
          {FILTER_OPTIONS.map((option) => {
            const active = filter === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setFilter(option)}
                className={`relative px-3.5 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-colors border ${
                  active
                    ? "text-canvas border-transparent"
                    : "text-ink-secondary border-line bg-surface hover:text-ink hover:border-line-strong"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-ink"
                  />
                )}
                <span className="relative z-10">{option}</span>
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <motion.div
          layout
          className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                onClick={() => setSelected(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelected(project);
                  }
                }}
                className="surface-card group rounded-2xl overflow-hidden flex flex-col cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {/* Thumbnail */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#0a0a0f] border-b border-line">
                  <img
                    src={project.thumbnail || project.images[0]}
                    alt={project.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                  {/* Top status pill */}
                  <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15">
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        project.status === "Working Prototype"
                          ? "bg-emerald-400"
                          : "bg-amber-400"
                      }`}
                    />
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/90">
                      {project.status}
                    </span>
                  </div>

                  {/* Quick GitHub button */}
                  <a
                    href={project.github_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`${project.github_label} for ${project.shortName}`}
                    className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-black/65 backdrop-blur-md border border-white/15 flex items-center justify-center text-white/85 hover:text-white hover:border-white/40 transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                  </a>

                  {/* Bottom index & date */}
                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-[11px] font-mono text-white/75">
                    <span>{project.categories[0]}</span>
                    <span>{project.date}</span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 sm:p-7 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink leading-snug group-hover:text-accent-cyan transition-colors">
                        {project.name}
                      </h3>
                      {project.subtitle && (
                        <p className="mt-1.5 text-[11px] sm:text-xs font-mono uppercase tracking-[0.12em] text-accent-cyan/90">
                          {project.subtitle}
                        </p>
                      )}
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-ink-muted shrink-0 mt-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-cyan" />
                  </div>

                  <p className="mt-2.5 text-sm text-ink-secondary leading-relaxed line-clamp-2">
                    {project.description}
                  </p>

                  {project.recognition && (
                    <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-amber-500/90 dark:text-amber-400/90 font-medium">
                      <Trophy className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{project.recognition}</span>
                    </p>
                  )}

                  <div className="mt-auto pt-5">
                    <div className="flex flex-wrap gap-1.5 pb-4 border-b border-line">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag.name}
                        className="px-2 py-0.5 rounded-md border border-line bg-elevated/70 font-mono text-[11px] text-ink-secondary"
                      >
                        {tag.name}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="px-2 py-0.5 font-mono text-[11px] text-ink-muted">
                        +{project.tags.length - 4}
                      </span>
                    )}
                    </div>
                    <div className="flex items-center gap-4 pt-4 text-xs font-medium">
                      <a
                        href={project.github_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-2 text-ink hover:text-accent-cyan transition-colors"
                      >
                        <Github className="w-4 h-4" /> Source Code
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                      {project.live_link && (
                        <a
                          href={project.live_link}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-2 text-accent-cyan hover:text-ink transition-colors"
                        >
                          Live Prototype <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectDetailModal project={selected} onClose={() => setSelected(null)} />

      <div className="hairline-divider max-w-6xl mx-auto mt-20 sm:mt-24" />
    </section>
  );
};

export default Project;
