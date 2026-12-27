import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Printer, ExternalLink, Mail, MapPin, Github, Linkedin } from "lucide-react";
import {
  profile,
  educationData,
  experienceData,
  projects,
  researchPaper,
  certifications,
  achievements,
  skillCategories,
} from "../constants";

const ResumeModal = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[88vh] flex flex-col rounded-2xl bg-surface border border-line-strong shadow-2xl overflow-hidden"
          >
            {/* Top Toolbar */}
            <div className="no-print flex items-center justify-between px-5 sm:px-6 py-4 border-b border-line bg-elevated/70">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-cyan">
                  Verified Resume Summary
                </p>
                <p className="text-xs text-ink-muted mt-0.5">
                  Compiled directly from portfolio records · Use Print / Save as PDF
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium bg-ink text-canvas hover:opacity-90 transition-opacity"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="w-9 h-9 rounded-lg border border-line flex items-center justify-center text-ink-secondary hover:text-ink hover:border-line-strong transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Printable Content */}
            <div
              id="printable-resume"
              className="overflow-y-auto p-6 sm:p-8 space-y-6 text-ink"
            >
              {/* Header */}
              <div className="border-b border-line pb-5">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
                  {profile.name}
                </h2>
                <p className="text-sm text-ink-secondary mt-1">
                  {profile.domains.join(" · ")}
                </p>
                <div className="flex flex-wrap gap-x-5 gap-y-1.5 mt-3 text-xs text-ink-secondary">
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-accent-cyan" />
                    {profile.email}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-accent-cyan" />
                    {profile.location}
                  </span>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-ink"
                  >
                    <Github className="w-3.5 h-3.5 text-accent-cyan" />
                    github.com/Divakar02
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-ink"
                  >
                    <Linkedin className="w-3.5 h-3.5 text-accent-cyan" />
                    linkedin.com/in/divakar-ejilan
                  </a>
                </div>
              </div>

              {/* Education */}
              <section>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-cyan mb-3">
                  Education
                </h3>
                <div className="space-y-3">
                  {educationData.map((edu) => (
                    <div key={edu.id} className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                      <div>
                        <p className="font-medium text-sm">{edu.role}</p>
                        <p className="text-xs text-ink-secondary">{edu.organization}</p>
                      </div>
                      <div className="text-xs text-ink-muted sm:text-right shrink-0">
                        <span className="font-mono">{edu.duration}</span>
                        <span className="mx-1.5">·</span>
                        <span className="text-ink font-medium">{edu.score}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Experience */}
              <section>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-cyan mb-3">
                  Experience &amp; Leadership
                </h3>
                <div className="space-y-3">
                  {experienceData.map((exp) => (
                    <div key={exp.id}>
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                        <p className="font-medium text-sm">
                          {exp.role}{" "}
                          <span className="text-ink-secondary font-normal">
                            — {exp.organization}
                          </span>
                        </p>
                        <span className="font-mono text-xs text-ink-muted shrink-0">
                          {exp.duration}
                        </span>
                      </div>
                      <p className="text-xs text-ink-secondary mt-1 leading-relaxed">
                        {exp.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Research */}
              <section>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-cyan mb-2">
                  Research Publication
                </h3>
                <p className="font-medium text-sm">{researchPaper.title}</p>
                <p className="text-xs text-ink-secondary mt-1">
                  {researchPaper.authors.join(", ")} · {researchPaper.publisher} ({researchPaper.venue})
                </p>
                <a
                  href={researchPaper.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-accent-cyan mt-1 hover:underline"
                >
                  DOI: {researchPaper.doi}
                  <ExternalLink className="w-3 h-3" />
                </a>
              </section>

              {/* Selected Projects */}
              <section>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-cyan mb-3">
                  Selected Projects
                </h3>
                <div className="space-y-2.5">
                  {projects.map((proj) => (
                    <div key={proj.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-medium text-sm">{proj.name}</p>
                        <span className="font-mono text-[11px] text-ink-muted">
                          {proj.date}
                        </span>
                      </div>
                      <p className="text-xs text-ink-secondary mt-0.5 leading-relaxed">
                        {proj.description} ({proj.tags.map((t) => t.name).join(", ")})
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Technical Skills */}
              <section>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-cyan mb-2.5">
                  Technical Skills
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {skillCategories.map((cat) => (
                    <div key={cat.id}>
                      <span className="font-medium text-ink">{cat.short}: </span>
                      <span className="text-ink-secondary">
                        {cat.skills.map((s) => s.name).join(", ")}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Certifications & Recognition Count */}
              <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-line">
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-cyan mb-2">
                    Certifications ({certifications.length})
                  </h3>
                  <ul className="space-y-1 text-xs text-ink-secondary">
                    {certifications.map((c) => (
                      <li key={c.credential_id}>
                        <span className="text-ink">{c.name}</span> — {c.provider}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-cyan mb-2">
                    Key Honors ({achievements.length} total)
                  </h3>
                  <ul className="space-y-1 text-xs text-ink-secondary">
                    {achievements.slice(0, 5).map((a) => (
                      <li key={a.id}>
                        <span className="text-ink">{a.position}</span> — {a.title}
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ResumeModal;
