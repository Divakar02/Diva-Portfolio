import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  ShieldCheck,
  Users,
} from "lucide-react";
import { researchPaper } from "../constants";
import { styles } from "../styles";

const Research = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyCitation = async () => {
    const citation = `${researchPaper.authors.join(", ")}. "${researchPaper.title}." ${researchPaper.venue}, ${researchPaper.publisher}. DOI: ${researchPaper.doi}`;
    try {
      await navigator.clipboard.writeText(citation);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section id="research" className={styles.section}>
      <div className={styles.container}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <span className={styles.eyebrow}>
            <span className="w-6 h-px bg-accent-cyan" />
            04 / Featured Research
          </span>
          <h2 className={`${styles.heading} mt-4`}>
            Published Research
          </h2>
        </motion.div>

        {/* Research Showcase Card */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mt-10 relative rounded-3xl border border-line-strong bg-surface overflow-hidden"
        >
          {/* Subtle top accent line */}
          <div
            className="h-px w-full"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, #7C5CFC 35%, #22D3EE 65%, transparent 100%)",
            }}
          />
          <div
            className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-accent/10 blur-[110px]"
            aria-hidden="true"
          />

          <div className="relative p-6 sm:p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Main Paper Info */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-soft border border-accent/30 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                  <BookOpen className="w-3.5 h-3.5" />
                  Peer-Reviewed Publication
                </span>
                <span className="font-mono text-xs text-ink-muted">
                  {researchPaper.publisher}
                </span>
              </div>

              <h3 className="font-display text-xl sm:text-2xl lg:text-3xl font-semibold text-ink leading-[1.2] tracking-tight">
                {researchPaper.title}
              </h3>

              <div className="flex items-start gap-2 text-xs sm:text-sm text-ink-secondary">
                <Users className="w-4 h-4 text-accent-cyan shrink-0 mt-0.5" />
                <span>
                  {researchPaper.authors.map((author, idx) => (
                    <React.Fragment key={author}>
                      <span
                        className={
                          author === "Divakar Ejilan"
                            ? "text-ink font-medium underline decoration-accent-cyan/60 underline-offset-4"
                            : ""
                        }
                      >
                        {author}
                      </span>
                      {idx < researchPaper.authors.length - 1 ? ", " : ""}
                    </React.Fragment>
                  ))}
                </span>
              </div>

              <p className="text-sm sm:text-[15px] text-ink-secondary leading-relaxed">
                {researchPaper.summary}
              </p>

              <p className="text-xs text-ink-muted font-mono">
                Venue: {researchPaper.venue}
              </p>

              {/* Actions */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={researchPaper.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ink text-canvas font-medium text-xs sm:text-sm hover:opacity-90 transition-opacity"
                >
                  Read Publication (DOI)
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyCitation}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-line-strong bg-elevated/60 text-ink-secondary hover:text-ink text-xs sm:text-sm font-medium transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Citation copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy Citation
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Key Architecture Highlights */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div className="rounded-2xl border border-line bg-elevated/50 p-5 sm:p-6 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-accent-cyan">
                  <ShieldCheck className="w-4 h-4" />
                  Framework Highlights
                </div>

                <ul className="space-y-3">
                  {researchPaper.contributions.map((item, idx) => (
                    <li key={item} className="flex items-start gap-3 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                      <span className="font-mono text-[10px] text-ink-muted mt-1 shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted mb-2.5">
                  DOI · {researchPaper.doi}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {researchPaper.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="px-2.5 py-1 rounded-md border border-line bg-elevated/70 font-mono text-[11px] text-ink-secondary"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.article>
      </div>

      <div className="hairline-divider max-w-6xl mx-auto mt-20 sm:mt-24" />
    </section>
  );
};

export default Research;
