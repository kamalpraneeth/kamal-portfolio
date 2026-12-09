'use client';

import React from 'react';
import { ArrowDownRight, Download, Mail } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '@/data/portfolio';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

export function HeroSection() {
  return (
    <section
      id="home"
      aria-label="Hero Introduction"
      className="relative flex min-h-[100dvh] flex-col justify-between pt-20 pb-16 sm:pt-24 sm:pb-10"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl space-y-5">
          <div className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            <span>{PORTFOLIO_PROFILE.availability}</span>
          </div>

          <div className="space-y-2.5">
            <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-[var(--text)] sm:text-6xl lg:text-[4.4rem] lg:leading-[1.04]">
              {PORTFOLIO_PROFILE.name}
            </h1>
            <p className="font-display text-lg font-medium tracking-tight text-[var(--accent)] sm:text-2xl">
              {PORTFOLIO_PROFILE.title}
            </p>
          </div>

          <p className="max-w-xl text-base leading-relaxed text-[var(--text)] sm:text-lg">
            {PORTFOLIO_PROFILE.heroStatement}
          </p>

          <p className="text-sm text-[var(--text-secondary)]">
            {PORTFOLIO_PROFILE.educationLine}
          </p>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-6 py-3 text-sm font-semibold text-[var(--btn-primary-fg)] transition hover:opacity-90"
            >
              Explore My Work
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={PORTFOLIO_PROFILE.resumeUrl}
              download={PORTFOLIO_PROFILE.resumeFile}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg)]/65 px-6 py-3 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>
          </div>
        </div>
      </div>

      {/* Restrained Secondary Links Bar */}
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-6 px-5 pt-4 pr-32 text-xs text-[var(--text-secondary)] sm:px-8 sm:pr-40 lg:px-10">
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
    </section>
  );
}
