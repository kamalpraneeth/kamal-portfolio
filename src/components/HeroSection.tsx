'use client';

import React from 'react';
import { ArrowDownRight, Download, Mail } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '@/data/portfolio';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

export function HeroSection({
  onOpenResumeQuickView,
}: {
  onOpenResumeQuickView: () => void;
}) {
  return (
    <section
      id="home"
      aria-label="Cosmic Horizon Introduction"
      className="relative flex min-h-[100dvh] flex-col justify-between pt-20 pb-20 sm:pt-24 sm:pb-12"
    >
      {/* Subtle non-boxed atmospheric contrast scrim for editorial legibility */}
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            <span>{PORTFOLIO_PROFILE.availability}</span>
          </div>

          <div className="space-y-3">
            <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-[var(--text)] sm:text-6xl lg:text-[4.65rem] lg:leading-[1.03]">
              {PORTFOLIO_PROFILE.name}
            </h1>
            <p className="font-display text-xl font-semibold tracking-tight text-[var(--accent)] sm:text-2xl">
              {PORTFOLIO_PROFILE.title}
            </p>
          </div>

          <p className="max-w-2xl text-base leading-relaxed text-[var(--text)] sm:text-xl">
            {PORTFOLIO_PROFILE.heroStatement}
          </p>

          <p className="text-sm font-medium text-[var(--text-secondary)] sm:text-base">
            {PORTFOLIO_PROFILE.educationLine}
          </p>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-6 py-3 text-sm font-semibold text-[var(--btn-primary-fg)] transition hover:opacity-90"
            >
              Explore My Universe
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={PORTFOLIO_PROFILE.resumeUrl}
              download={PORTFOLIO_PROFILE.resumeFile}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg)]/60 px-6 py-3 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>
          </div>
        </div>
      </div>

      {/* Minimal Cosmic Horizon Horizon Bar — Clear of Ask KAI */}
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-5 pt-4 pr-32 text-xs text-[var(--text-secondary)] sm:px-8 sm:pr-40 lg:px-10">
        <div className="flex flex-wrap items-center gap-5">
          <a
            href={PORTFOLIO_PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium transition hover:text-[var(--accent)]"
          >
            <GitHubIcon className="h-4 w-4" />
            GitHub
          </a>
          <a
            href={PORTFOLIO_PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium transition hover:text-[var(--accent)]"
          >
            <LinkedInIcon className="h-4 w-4" />
            LinkedIn
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 font-medium transition hover:text-[var(--accent)]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Contact
          </a>
        </div>

        <button
          type="button"
          onClick={onOpenResumeQuickView}
          className="text-xs font-medium text-[var(--text-secondary)] underline decoration-[var(--border-strong)] underline-offset-4 transition hover:text-[var(--accent)]"
        >
          Inspect Resume Overview
        </button>
      </div>
    </section>
  );
}
