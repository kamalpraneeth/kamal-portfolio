'use client';

import React from 'react';
import { ArrowDownRight, Download, Eye, Mail, Sparkles } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '@/data/portfolio';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { usePortfolioPrefs } from './ThemeProvider';

export function HeroSection({
  onOpenResumeQuickView,
}: {
  onOpenResumeQuickView: () => void;
}) {
  const { recruiterMode, setRecruiterMode } = usePortfolioPrefs();

  return (
    <section
      id="home"
      aria-label="Chapter 01: Introduction"
      className="relative flex min-h-[100dvh] flex-col justify-between border-b border-[var(--border)] pt-20 pb-20 sm:pt-28 sm:pb-12"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-4 rounded-2xl bg-[var(--bg)]/65 p-1 sm:space-y-6 sm:bg-transparent sm:p-0">
          {/* Chapter / Status Eyebrow */}
          <div className="flex flex-wrap items-center gap-3 font-mono-code text-xs">
            <span className="inline-flex items-center gap-2 tracking-[0.18em] text-[var(--accent)] uppercase">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Chapter 01 · Engineering Universe
            </span>
            <span aria-hidden="true" className="text-[var(--border-strong)]">
              /
            </span>
            <span className="inline-flex items-center gap-2 text-emerald-700 dark:text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" aria-hidden="true" />
              {PORTFOLIO_PROFILE.availability} · {PORTFOLIO_PROFILE.relocation}
            </span>
          </div>

          {/* Monumental Editorial Identity */}
          <div className="space-y-4">
            <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.22em] text-[var(--text-muted)]">
              {PORTFOLIO_PROFILE.title}
            </p>
            <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-[var(--text)] sm:text-6xl lg:text-[4.5rem] lg:leading-[1.02]">
              {PORTFOLIO_PROFILE.name}
            </h1>
            <p className="max-w-2xl text-base font-medium text-[var(--text-secondary)] sm:text-xl">
              {PORTFOLIO_PROFILE.educationLine}
            </p>
          </div>

          {/* Concise Scope Narrative */}
          <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {PORTFOLIO_PROFILE.intro}
          </p>

          {/* Hairline Capabilities Index (Shown on sm+ so mobile buttons stay cleanly clear of Ask KAI) */}
          <ul
            aria-label="Core engineering focus"
            className="hidden flex-wrap gap-x-5 gap-y-2 border-y border-[var(--border)] py-3 font-mono-code text-[11px] text-[var(--text-secondary)] sm:flex"
          >
            {PORTFOLIO_PROFILE.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          {/* Primary Navigation Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-6 py-3 text-xs font-semibold tracking-wide text-[var(--btn-primary-fg)] transition hover:opacity-90 sm:text-sm"
            >
              Explore My Work
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={PORTFOLIO_PROFILE.resumeUrl}
              download={PORTFOLIO_PROFILE.resumeFile}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/80 px-5 py-3 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] sm:text-sm"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>

            <button
              type="button"
              onClick={onOpenResumeQuickView}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/70 px-4 py-3 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text)] sm:text-sm"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
              Quick View
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/70 px-4 py-3 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text)] sm:text-sm"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Contact
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Spatial Coordinate Bar */}
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-4 pt-5 pb-2 pr-32 text-xs text-[var(--text-muted)] sm:px-6 sm:pt-8 sm:pb-0 sm:pr-36 lg:px-8 lg:pr-40">
        <div className="flex flex-wrap items-center gap-4 sm:gap-5">
          <a
            href={PORTFOLIO_PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-[var(--text-secondary)] transition hover:text-[var(--accent)]"
          >
            <GitHubIcon className="h-4 w-4" />
            GitHub
          </a>
          <a
            href={PORTFOLIO_PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-[var(--text-secondary)] transition hover:text-[var(--accent)]"
          >
            <LinkedInIcon className="h-4 w-4" />
            LinkedIn
          </a>
          <span className="font-mono-code">
            B.Tech CGPA 8.1/10 · ServiceNow CAD &amp; CSA
          </span>
        </div>

        <button
          type="button"
          onClick={() => setRecruiterMode(!recruiterMode)}
          className="font-mono-code text-xs text-[var(--text-secondary)] underline decoration-[var(--border-strong)] underline-offset-4 transition hover:text-[var(--accent)]"
        >
          <span className="sm:hidden">Recruiter View →</span>
          <span className="hidden sm:inline">Switch to Conventional Recruiter View →</span>
        </button>
      </div>
    </section>
  );
}
