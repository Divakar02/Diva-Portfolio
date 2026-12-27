import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  MapPin,
  Trophy,
  X,
  BadgeCheck,
} from "lucide-react";
import { achievements, certifications } from "../constants";
import { styles } from "../styles";

const AchievementModal = ({ item, onClose }) => {
  const [imgIdx, setImgIdx] = useState(0);

  useEffect(() => {
    setImgIdx(0);
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [item, onClose]);

  const gallery = useMemo(() => {
    if (!item) return [];
    const list = [];
    if (item.certificate) list.push({ src: item.certificate, label: "Certificate" });
    if (Array.isArray(item.images)) {
      item.images.forEach((src, i) => list.push({ src, label: `Event Photo ${i + 1}` }));
    }
    return list;
  }, [item]);

  const current = gallery[imgIdx];

  const handleDownload = () => {
    if (!item?.certificate) return;
    const link = document.createElement("a");
    link.href = item.certificate;
    link.download = `${item.title.replace(/[^a-z0-9]+/gi, "_")}_Certificate.jpg`;
    link.click();
  };

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black/82 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[90vh] flex flex-col rounded-2xl bg-surface border border-line-strong shadow-2xl overflow-hidden"
          >
            <div className="flex items-start justify-between gap-4 px-5 sm:px-6 py-4 border-b border-line bg-elevated/50">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-amber-500 dark:text-amber-400">
                  {item.position} · {item.category}
                </span>
                <h3 className="font-display text-lg sm:text-xl font-semibold text-ink mt-1">
                  {item.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close achievement modal"
                className="w-9 h-9 rounded-full border border-line flex items-center justify-center text-ink-secondary hover:text-ink transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-y-auto p-5 sm:p-6 space-y-5">
              {current && (
                <div className="space-y-3">
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-black border border-line">
                    <img
                      src={current.src}
                      alt={`${item.title} - ${current.label}`}
                      className="w-full h-full object-contain bg-[#09090d]"
                    />
                    {gallery.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setImgIdx((p) => (p - 1 + gallery.length) % gallery.length)
                          }
                          aria-label="Previous media"
                          className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/70 border border-white/15 text-white flex items-center justify-center hover:bg-black"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setImgIdx((p) => (p + 1) % gallery.length)}
                          aria-label="Next media"
                          className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/70 border border-white/15 text-white flex items-center justify-center hover:bg-black"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </>
                    )}
                    <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-black/70 border border-white/10 text-[10px] font-mono text-white/85">
                      {current.label} · {imgIdx + 1}/{gallery.length}
                    </span>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {item.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  {item.venue}
                </span>
              </div>

              <p className="text-sm text-ink-secondary leading-relaxed">
                {item.detailedDescription || item.description}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-line">
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.filter(Boolean).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md border border-line bg-elevated font-mono text-[11px] text-ink-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {item.certificate && (
                  <button
                    type="button"
                    onClick={handleDownload}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ink text-canvas text-xs font-medium hover:opacity-90 transition-opacity"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download Certificate
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const CertModal = ({ cert, onClose }) => {
  useEffect(() => {
    if (!cert) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [cert, onClose]);

  return (
    <AnimatePresence>
      {cert && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black/82 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl bg-surface border border-line-strong shadow-2xl overflow-hidden"
          >
            <div className="flex items-start justify-between gap-4 px-5 sm:px-6 py-4 border-b border-line bg-elevated/50">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-full bg-white p-1.5 flex items-center justify-center shrink-0">
                  <img
                    src={cert.provider_logo}
                    alt={cert.provider}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-base sm:text-lg font-semibold text-ink truncate">
                    {cert.name}
                  </h3>
                  <p className="text-xs text-ink-secondary">{cert.provider}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close certification details"
                className="w-9 h-9 rounded-full border border-line flex items-center justify-center text-ink-secondary hover:text-ink shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-y-auto p-5 sm:p-6 space-y-5">
              <div className="rounded-xl overflow-hidden border border-line bg-[#09090d]">
                <img
                  src={cert.image}
                  alt={cert.name}
                  className="w-full max-h-[340px] object-contain"
                />
              </div>

              <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-ink-muted font-mono">
                <span>
                  {cert.course_start} — {cert.course_end}
                </span>
                {cert.credential_id && <span>ID: {cert.credential_id}</span>}
              </div>

              <p className="text-sm text-ink-secondary leading-relaxed">
                {cert.description}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {cert.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-md border border-line bg-elevated font-mono text-[11px] text-ink-secondary"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-2.5 pt-3 border-t border-line">
                {cert.credential_url && (
                  <a
                    href={cert.credential_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-ink text-canvas text-xs font-medium hover:opacity-90 transition-opacity"
                  >
                    <BadgeCheck className="w-3.5 h-3.5" />
                    Verify Credential
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                {cert.linkedin_url && (
                  <a
                    href={cert.linkedin_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-line-strong text-ink text-xs font-medium hover:bg-elevated transition-colors"
                  >
                    LinkedIn Post
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const getBadgeStyle = (position) => {
  const lower = position.toLowerCase();
  if (lower.includes("winner") || lower.includes("first") || lower.includes("1st")) {
    return "border-amber-500/35 bg-amber-500/12 text-amber-600 dark:text-amber-300";
  }
  if (lower.includes("second") || lower.includes("runner")) {
    return "border-zinc-400/35 bg-zinc-400/12 text-zinc-700 dark:text-zinc-200";
  }
  return "border-accent/35 bg-accent-soft text-accent";
};

const Achievements = () => {
  const [category, setCategory] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const [selectedAch, setSelectedAch] = useState(null);
  const [selectedCert, setSelectedCert] = useState(null);

  const categories = useMemo(() => {
    const order = [
      "All",
      "Hackathon",
      "Paper Presentation",
      "Project Expo",
      "Ideathon",
      "Startup Pitch",
      "Corporate Innovation Program",
    ];
    return order.filter(
      (cat) => cat === "All" || achievements.some((a) => a.category === cat)
    );
  }, []);

  const filtered = useMemo(() => {
    if (category === "All") return achievements;
    return achievements.filter((a) => a.category === category);
  }, [category]);

  const displayed =
    category === "All" && !showAll ? filtered.slice(0, 6) : filtered;

  return (
    <section id="achievements" className={styles.section}>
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
              06 / Recognition &amp; Credentials
            </span>
            <h2 className={`${styles.heading} mt-4`}>
              Achievements &amp; Honors
            </h2>
          </div>
          <p className="text-sm sm:text-base text-ink-secondary max-w-md">
            {achievements.length} verified recognitions across national hackathons,
            research presentations, project expos, ideathons, and startup pitches.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="mt-10 flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
          {categories.map((cat) => {
            const count =
              cat === "All"
                ? achievements.length
                : achievements.filter((a) => a.category === cat).length;
            const active = category === cat;

            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setShowAll(false);
                }}
                className={`relative px-3.5 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-colors border ${
                  active
                    ? "text-canvas border-transparent"
                    : "text-ink-secondary border-line bg-surface hover:text-ink hover:border-line-strong"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="ach-filter-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-ink"
                  />
                )}
                <span className="relative z-10">
                  {cat}{" "}
                  <span className="opacity-65 font-mono text-[10px] ml-0.5">
                    {count}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Achievements Grid */}
        <motion.div
          layout
          className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
        >
          <AnimatePresence mode="popLayout">
            {displayed.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedAch(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedAch(item);
                  }
                }}
                className="surface-card rounded-2xl overflow-hidden flex flex-col cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#0a0a0f] border-b border-line">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                  <span
                    className={`absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full border backdrop-blur-md text-[10px] font-mono uppercase tracking-[0.1em] ${getBadgeStyle(
                      item.position
                    )}`}
                  >
                    <Trophy className="w-3 h-3" />
                    {item.position}
                  </span>
                  <span className="absolute bottom-2.5 right-3 font-mono text-[10px] text-white/80">
                    {item.date}
                  </span>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                    {item.category}
                  </span>
                  <h3 className="font-display text-base font-semibold text-ink mt-1 leading-snug group-hover:text-accent-cyan transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-ink-secondary mt-2 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                  <p className="mt-auto pt-4 text-[11px] text-ink-muted flex items-center justify-between gap-2">
                    <span className="truncate inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3 shrink-0" />
                      {item.venue}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-60 group-hover:opacity-100 group-hover:text-accent-cyan transition-all" />
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Show More / Less */}
        {category === "All" && filtered.length > 6 && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="px-5 py-2.5 rounded-full border border-line-strong bg-surface text-xs font-medium text-ink hover:bg-elevated transition-colors"
            >
              {showAll
                ? "Show fewer recognitions"
                : `View all ${filtered.length} recognitions`}
            </button>
          </div>
        )}

        {/* Certifications Strip */}
        <div className="mt-20 pt-14 border-t border-line">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className={styles.eyebrow}>
                <Award className="w-3.5 h-3.5" />
                Verified Credentials
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-ink mt-2.5">
                Certifications
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-ink-secondary">
              {certifications.length} completed programs from Ocean Academy &amp; NPTEL (IITs)
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {certifications.map((cert) => (
              <button
                key={cert.credential_id}
                type="button"
                onClick={() => setSelectedCert(cert)}
                className="surface-card rounded-2xl p-4 flex items-center gap-4 text-left group"
              >
                <div className="w-12 h-12 rounded-xl bg-white p-2 flex items-center justify-center shrink-0 border border-line">
                  <img
                    src={cert.provider_logo}
                    alt={cert.provider}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="font-display text-sm font-semibold text-ink truncate group-hover:text-accent-cyan transition-colors">
                    {cert.name}
                  </h4>
                  <p className="text-xs text-ink-secondary truncate mt-0.5">
                    {cert.provider}
                  </p>
                  <p className="font-mono text-[10px] text-ink-muted mt-1">
                    {cert.course_end}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-ink-muted shrink-0 group-hover:text-accent-cyan transition-colors" />
              </button>
            ))}
          </div>
        </div>
      </div>

      <AchievementModal item={selectedAch} onClose={() => setSelectedAch(null)} />
      <CertModal cert={selectedCert} onClose={() => setSelectedCert(null)} />

      <div className="hairline-divider max-w-6xl mx-auto mt-20 sm:mt-24" />
    </section>
  );
};

export default Achievements;
