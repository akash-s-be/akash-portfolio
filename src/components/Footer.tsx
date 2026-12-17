"use client";

import { RESUME } from "@/data/resume";
import { trackEvent } from "@/lib/analytics";

export function Footer() {
  return (
    <footer className="mt-auto px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20 pb-8 pt-4">
      <div className="w-full">
        <div className="liquid-pill rounded-2xl sm:rounded-full px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--text-secondary)]">
          <p className="text-center sm:text-left">
            <span className="font-display font-bold text-[var(--text-primary)]">
              {RESUME.profile.name}
            </span>{" "}
            · {RESUME.profile.role} · Built with Next.js &amp; TypeScript
          </p>

          <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-4">
            <a href="#hero" className="hover:text-[var(--text-primary)] transition-colors">
              Overview
            </a>
            <a href="#skills" className="hover:text-[var(--text-primary)] transition-colors">
              Skills
            </a>
            <a href="#projects" className="hover:text-[var(--text-primary)] transition-colors">
              Projects
            </a>
            <a href="#experience" className="hover:text-[var(--text-primary)] transition-colors">
              Experience
            </a>
            <a href="#resume" className="hover:text-[var(--text-primary)] transition-colors">
              Resume
            </a>
            <a
              href={RESUME.profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("linkedin_clicked", { location: "footer" })}
              className="hover:text-[var(--text-primary)] transition-colors"
            >
              LinkedIn
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
