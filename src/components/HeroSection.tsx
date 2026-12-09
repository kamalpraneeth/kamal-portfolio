'use client';

import React from 'react';
import { ArrowDownRight, Download, Mail } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '@/data/portfolio';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { usePortfolioPrefs } from './ThemeProvider';

export function HeroSection() {
  const { theme } = usePortfolioPrefs();
  const isDark = theme === 'dark';

  return (
    <section
      id="home"
      aria-label="Holographic Identity Chamber"
      className="relative flex min-h-[100dvh] flex-col justify-between px-5 pt-20 pb-8 sm:px-8 sm:pt-22"
    >
      {/* Integrated Upper-Center Holographic Display Identity Zone (Matches Reference 1) */}
      <div
        style={{
          transform: 'perspective(1200px) rotateY(-4deg)',
        }}
        className={`mx-auto flex w-full max-w-3xl flex-col items-center rounded-2xl px-4 py-3 text-center backdrop-blur-[2px] sm:bg-transparent sm:backdrop-blur-none ${
          isDark ? 'bg-[#030712]/55' : 'bg-[#f1f6fb]/80'
        }`}
      >
        <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)] sm:text-xs">
          {PORTFOLIO_PROFILE.availability} · {PORTFOLIO_PROFILE.title}
        </p>

        <h1
          className={`mt-1 font-display text-3xl font-bold tracking-tight sm:text-5xl lg:text-[3.3rem] ${
            isDark ? 'text-white' : 'text-[#051124]'
          }`}
          style={{
            textShadow: isDark
              ? '0 0 24px rgba(0, 229, 255, 0.35)'
              : '0 0 18px rgba(2, 132, 199, 0.18)',
          }}
        >
          {PORTFOLIO_PROFILE.name}
        </h1>

        <nav
          aria-label="Holographic Chamber Links"
          className={`mt-2.5 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] ${
            isDark ? 'text-[#d5dce8]' : 'text-[#1e293b]'
          }`}
        >
          <a
            href="#projects"
            className="border-b-2 border-[var(--accent)] pb-0.5 text-[var(--accent)]"
          >
            Work
          </a>
          <a href="#ai-lab" className="hover:text-[var(--accent)]">
            AI Lab
          </a>
          <a href="#expertise" className="hover:text-[var(--accent)]">
            Skills
          </a>
          <a href="#architecture" className="hover:text-[var(--accent)]">
            Architecture
          </a>
          <a href="#experience" className="hover:text-[var(--accent)]">
            About
          </a>
          <a href="#contact" className="hover:text-[var(--accent)]">
            Contact
          </a>
        </nav>

        <p
          className={`mt-2 max-w-xl text-xs sm:text-sm ${
            isDark ? 'text-[#cbd9ea]' : 'text-[#1e293b]'
          }`}
        >
          {PORTFOLIO_PROFILE.heroStatement} {PORTFOLIO_PROFILE.educationLine}.
        </p>

        {/* Primary & Secondary Holographic Actions */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2.5">
          <a
            href="#projects"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#00e5ff] px-4 py-1.5 text-xs font-bold text-[#030712] shadow-[0_0_18px_rgba(0,229,255,0.35)] transition hover:opacity-90"
          >
            Explore My Work
            <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <a
            href={PORTFOLIO_PROFILE.resumeUrl}
            download={PORTFOLIO_PROFILE.resumeFile}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#00e5ff]/55 bg-[#071526]/80 px-4 py-1.5 text-xs font-semibold text-white transition hover:border-[#00e5ff]"
          >
            <Download className="h-3.5 w-3.5 text-[#00e5ff]" aria-hidden="true" />
            Download Resume
          </a>

          <a
            href={PORTFOLIO_PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#071526]/70 px-3 py-1.5 text-[11px] font-medium text-[#d5dce8] hover:border-[#00e5ff]"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            GitHub
          </a>

          <a
            href={PORTFOLIO_PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#071526]/70 px-3 py-1.5 text-[11px] font-medium text-[#d5dce8] hover:border-[#00e5ff]"
          >
            <LinkedInIcon className="h-3.5 w-3.5" />
            LinkedIn
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#071526]/70 px-3 py-1.5 text-[11px] font-medium text-[#d5dce8] hover:border-[#00e5ff]"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            Contact
          </a>
        </div>
      </div>

      {/* Bottom-Right Engineering Evidence Status Strips Aligned to Reference 1 Lower Band */}
      <div className="mx-auto flex w-full max-w-6xl justify-end pr-0 sm:pr-28">
        <div className="hidden w-full max-w-md flex-col gap-2 sm:flex">
          <div className="flex items-center justify-between rounded-lg border border-[#00e5ff]/45 bg-[#071526]/75 px-3.5 py-2 font-mono-code text-[11px] text-white backdrop-blur-sm">
            <span>✓ 389+ Verified Tests · EKIA 100% (15/15)</span>
            <span className="flex gap-1" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="h-2 w-2 rounded-full bg-[#00e5ff]" />
            </span>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-[#4169e1]/45 bg-[#071526]/75 px-3.5 py-2 font-mono-code text-[11px] text-[#cbd9ea] backdrop-blur-sm">
            <span>✓ Terraform AWS 39 Res · Power BI 62 DAX</span>
            <span className="flex gap-1" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="h-2 w-2 rounded-full bg-[#8b5cf6]" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
