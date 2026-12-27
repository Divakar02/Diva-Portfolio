import React from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../constants";
import DivaLogo from "./DivaLogo";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-canvas no-print">
      <div className="w-full max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <DivaLogo className="w-6 h-6" />
              <span className="font-display font-semibold text-ink tracking-tight">
                {profile.name}
              </span>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted">
              {profile.pillarsTagline}
            </p>
            <p className="text-xs text-ink-secondary">
              &ldquo;{profile.philosophy}&rdquo;
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-ink-secondary">
            <a href="#about" className="hover:text-ink transition-colors">About</a>
            <a href="#skills" className="hover:text-ink transition-colors">Skills</a>
            <a href="#projects" className="hover:text-ink transition-colors">Projects</a>
            <a href="#research" className="hover:text-ink transition-colors">Research</a>
            <a href="#experience" className="hover:text-ink transition-colors">Experience</a>
            <a href="#achievements" className="hover:text-ink transition-colors">Honors</a>
            <a href="#contact" className="hover:text-ink transition-colors">Contact</a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-ink-muted">
            © {year} {profile.name} ({profile.brand}). Crafted with React, Tailwind &amp; Framer Motion.
          </p>

          <div className="flex items-center gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-8 h-8 rounded-full border border-line flex items-center justify-center text-ink-muted hover:text-ink hover:border-line-strong transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-8 h-8 rounded-full border border-line flex items-center justify-center text-ink-muted hover:text-ink hover:border-line-strong transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="w-8 h-8 rounded-full border border-line flex items-center justify-center text-ink-muted hover:text-ink hover:border-line-strong transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
