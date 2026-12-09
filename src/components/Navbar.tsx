'use client';

import React, { useState } from 'react';
import {
  BriefcaseBusiness,
  Command,
  Menu,
  Moon,
  PauseCircle,
  PlayCircle,
  Sun,
  X,
} from 'lucide-react';
import { PORTFOLIO_PROFILE } from '@/data/portfolio';
import { usePortfolioPrefs } from './ThemeProvider';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({
  onOpenCmdk,
  onOpenResumeQuickView,
}: {
  onOpenCmdk: () => void;
  onOpenResumeQuickView: () => void;
}) {
  const {
    theme,
    toggleTheme,
    reducedMotion,
    toggleReducedMotion,
    recruiterMode,
    setRecruiterMode,
  } = usePortfolioPrefs();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--border)] bg-[var(--bg)]/95">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="flex items-center gap-2.5 font-display text-sm font-bold tracking-tight text-[var(--text)]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface-solid)] font-mono-code text-xs text-[var(--accent)]">
            BK
          </span>
          <span className="hidden sm:inline">Kamal Praneeth</span>
        </a>

        {/* Primary Desktop Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 xl:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenResumeQuickView}
            className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-[var(--accent)] transition hover:bg-[var(--surface-hover)]"
          >
            Resume
          </button>
        </nav>

        {/* Utility Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCmdk}
            title="Search portfolio (Ctrl+K)"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text)]"
          >
            <Command className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="sr-only md:not-sr-only">Search</span>
            <kbd
              aria-hidden="true"
              className="hidden rounded border border-[var(--border)] px-1 font-mono-code text-[10px] sm:inline"
            >
              Ctrl+K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setRecruiterMode(!recruiterMode)}
            aria-pressed={recruiterMode}
            title="Toggle fast recruiter summary view"
            className={`hidden items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition sm:inline-flex ${
              recruiterMode
                ? 'border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--accent)]'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text)]'
            }`}
          >
            <BriefcaseBusiness className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{recruiterMode ? 'Full Site' : 'Recruiter'}</span>
          </button>

          <button
            type="button"
            onClick={toggleReducedMotion}
            aria-pressed={reducedMotion}
            aria-label={reducedMotion ? 'Enable 3D & animations' : 'Reduce motion and pause 3D'}
            title={reducedMotion ? 'Reduced motion ON (click to enable 3D)' : 'Pause 3D & reduce motion'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text)]"
          >
            {reducedMotion ? (
              <PlayCircle className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            ) : (
              <PauseCircle className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text)]"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] xl:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[var(--border)] bg-[var(--bg)] px-4 py-4 xl:hidden"
        >
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text)]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenResumeQuickView();
              }}
              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-left text-xs font-semibold text-[var(--accent)]"
            >
              Resume Quick View
            </button>
            <a
              href={PORTFOLIO_PROFILE.resumeUrl}
              download={PORTFOLIO_PROFILE.resumeFile}
              onClick={() => setMobileOpen(false)}
              className="rounded-lg bg-[var(--btn-primary-bg)] px-3 py-2 text-center text-xs font-semibold text-[var(--btn-primary-fg)]"
            >
              Download PDF
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
