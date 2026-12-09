'use client';

import React from 'react';
import { ArrowDownRight, Download, Mail } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '@/data/portfolio';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

export function HeroSection() {
  return (
    <section
      id="home"
      aria-label="Holographic Identity Chamber"
      className="relative flex min-h-[100dvh] flex-col justify-between pt-20 pb-14 sm:pt-24 sm:pb-10"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-start px-5 pt-6 sm:justify-center sm:px-8 sm:pt-0 lg:px-10">
        {/* Integrated Holographic Glass Framing without Boxed Card Separation */}
        <div className="relative max-w-2xl border-l-2 border-[var(--accent)] bg-gradient-to-r from-[var(--bg)]/95 via-[var(--bg)]/78 to-transparent py-5 pl-5 pr-6 backdrop-blur-xs sm:py-6 sm:pl-7">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-px left-0 h-px w-28 bg-gradient-to-r from-[var(--accent)] to-transparent"
          />

          <div className="inline-flex items-center gap-2.5 font-mono-code text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
            <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
            <span>{PORTFOLIO_PROFILE.availability}</span>
          </div>

          <div className="mt-3 space-y-2">
            <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-[var(--text)] sm:text-6xl lg:text-[4.3rem] lg:leading-[1.04]">
              {PORTFOLIO_PROFILE.name}
            </h1>
            <p className="font-display text-lg font-semibold tracking-tight text-[var(--accent-ice)] sm:text-2xl">
              {PORTFOLIO_PROFILE.title}
            </p>
          </div>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text)] sm:text-lg">
            {PORTFOLIO_PROFILE.heroStatement}
          </p>

          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            {PORTFOLIO_PROFILE.educationLine}.
          </p>

          {/* Primary Holographic Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-6 py-3 text-sm font-semibold text-[var(--btn-primary-fg)] shadow-[0_0_24px_rgba(0,229,255,0.28)] transition hover:opacity-90"
            >
              Explore My Work
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={PORTFOLIO_PROFILE.resumeUrl}
              download={PORTFOLIO_PROFILE.resumeFile}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elev)]/75 px-6 py-3 text-sm font-semibold text-[var(--text)] backdrop-blur-sm transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Holographic Secondary Bar */}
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
