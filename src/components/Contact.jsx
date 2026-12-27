import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Send,
  Globe,
} from "lucide-react";
import { SiGithub, SiLinkedin, SiX } from "react-icons/si";
import { profile } from "../constants";
import { styles } from "../styles";

const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID;
const EMAILJS_SERVICE_ID = import.meta.env.VITE_APP_EMAILJS_SERVICE_ID;
const hasEmailJS = Boolean(
  EMAILJS_PUBLIC_KEY && EMAILJS_TEMPLATE_ID && EMAILJS_SERVICE_ID
);

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // null | 'submitting' | 'sent' | 'mailto' | 'error'
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.subject.trim()) {
      next.subject = "Please add a short subject.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = "Message should be at least 10 characters.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (!hasEmailJS) {
      // Honest client-side fallback: open pre-filled email draft
      const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
      const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(
        form.subject
      )}&body=${encodeURIComponent(body)}`;
      window.location.href = mailtoUrl;
      setStatus("mailto");
      return;
    }

    setStatus("submitting");
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name.trim(),
          from_email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          to_email: profile.email,
        },
        EMAILJS_PUBLIC_KEY
      );
      setStatus("sent");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const socials = [
    { icon: SiGithub, label: "GitHub", handle: "@Divakar02", href: profile.github },
    { icon: SiLinkedin, label: "LinkedIn", handle: "divakar-ejilan", href: profile.linkedin },
    { icon: SiX, label: "X / Twitter", handle: "@divakarejilan", href: profile.twitter },
    { icon: Globe, label: "Portfolio", handle: "divakar-ejilan.vercel.app", href: profile.portfolio },
  ];

  return (
    <section id="contact" className={styles.section}>
      <div className={styles.container}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl"
        >
          <span className={styles.eyebrow}>
            <span className="w-6 h-px bg-accent-cyan" />
            07 / Contact
          </span>
          <h2 className={`${styles.heading} mt-4`}>
            Let&apos;s build something meaningful.
          </h2>
          <p className="mt-4 text-ink-secondary text-base sm:text-lg leading-relaxed">
            Open to software engineering conversations, collaborative projects, research
            exchanges, and technical opportunities.
          </p>
        </motion.div>

        {/* Split Layout */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Left: Direct Channels */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {/* Email Card with Copy */}
            <div className="surface-card rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                  Direct Email
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-500 dark:text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Replies in ~24h
                </span>
              </div>

              <a
                href={`mailto:${profile.email}`}
                className="block font-display text-lg sm:text-xl font-semibold text-ink hover:text-accent-cyan transition-colors break-all"
              >
                {profile.email}
              </a>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-line-strong bg-elevated text-xs font-medium text-ink hover:border-accent-cyan/50 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy address
                    </>
                  )}
                </button>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-line text-xs text-ink-secondary hover:text-ink transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Open mail app
                </a>
              </div>
            </div>

            {/* Location */}
            <a
              href={profile.locationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-card rounded-2xl p-5 flex items-center justify-between gap-3 group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl border border-line bg-elevated flex items-center justify-center text-accent-cyan">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                    Based In
                  </p>
                  <p className="text-sm font-medium text-ink">{profile.location}</p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-accent-cyan transition-colors" />
            </a>

            {/* Social Links */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface-card rounded-xl px-4 py-3 flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <s.icon className="w-4 h-4 text-ink-muted group-hover:text-accent-cyan transition-colors shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-ink">{s.label}</p>
                      <p className="font-mono text-[11px] text-ink-muted truncate">
                        {s.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-ink-muted shrink-0 group-hover:text-ink transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Right: Contact Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 surface-card rounded-2xl p-6 sm:p-8 flex flex-col gap-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted mb-2"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className={`w-full px-4 py-3 rounded-xl bg-elevated/70 border text-sm text-ink placeholder:text-ink-muted focus:outline-none transition-colors ${
                    errors.name
                      ? "border-red-500/70 focus:border-red-400"
                      : "border-line focus:border-accent-cyan/60"
                  }`}
                />
                {errors.name && (
                  <p className="text-xs text-red-400 mt-1.5">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted mb-2"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={`w-full px-4 py-3 rounded-xl bg-elevated/70 border text-sm text-ink placeholder:text-ink-muted focus:outline-none transition-colors ${
                    errors.email
                      ? "border-red-500/70 focus:border-red-400"
                      : "border-line focus:border-accent-cyan/60"
                  }`}
                />
                {errors.email && (
                  <p className="text-xs text-red-400 mt-1.5">{errors.email}</p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted mb-2"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                placeholder="Project collaboration, role inquiry, research..."
                className={`w-full px-4 py-3 rounded-xl bg-elevated/70 border text-sm text-ink placeholder:text-ink-muted focus:outline-none transition-colors ${
                  errors.subject
                    ? "border-red-500/70 focus:border-red-400"
                    : "border-line focus:border-accent-cyan/60"
                }`}
              />
              {errors.subject && (
                <p className="text-xs text-red-400 mt-1.5">{errors.subject}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me a bit about what you're working on or how I can help."
                className={`w-full px-4 py-3 rounded-xl bg-elevated/70 border text-sm text-ink placeholder:text-ink-muted focus:outline-none transition-colors resize-none ${
                  errors.message
                    ? "border-red-500/70 focus:border-red-400"
                    : "border-line focus:border-accent-cyan/60"
                }`}
              />
              {errors.message && (
                <p className="text-xs text-red-400 mt-1.5">{errors.message}</p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
              <p className="text-[11px] text-ink-muted leading-relaxed">
                {hasEmailJS
                  ? "Delivered securely via EmailJS to Divakar's inbox."
                  : "Direct email client dispatch (set VITE_APP_EMAILJS_* keys to enable in-page send)."}
              </p>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-ink text-canvas font-medium text-sm hover:opacity-90 disabled:opacity-50 transition-all shrink-0"
              >
                {status === "submitting" ? (
                  <>
                    <span className="w-4 h-4 border-2 border-canvas border-t-transparent rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    {hasEmailJS ? "Send Message" : "Compose Email"}
                  </>
                )}
              </button>
            </div>

            <AnimatePresence>
              {status === "sent" && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-start gap-2.5 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-600 dark:text-emerald-300"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>Message sent successfully. I&apos;ll reply as soon as possible.</span>
                </motion.div>
              )}
              {status === "mailto" && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-start gap-2.5 p-3.5 rounded-xl bg-sky-500/10 border border-sky-500/30 text-xs text-sky-700 dark:text-sky-300"
                >
                  <Mail className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    Opening your email app with this message pre-filled to{" "}
                    <strong>{profile.email}</strong>. You can also copy the address on the left.
                  </span>
                </motion.div>
              )}
              {status === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-600 dark:text-red-300"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    Unable to send right now. Please email{" "}
                    <a href={`mailto:${profile.email}`} className="underline">
                      {profile.email}
                    </a>{" "}
                    directly.
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
