'use client';

import React, { useState } from 'react';
import {
  Command,
  LayoutList,
  Menu,
  Moon,
  PauseCircle,
  PlayCircle,
  Sun,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { PORTFOLIO_PROFILE } from '@/data/portfolio';
import { toggleAmbientAudio } from '@/lib/ambientAudio';
import { usePortfolioPrefs } from './ThemeProvider';

const PRIMARY_NAV = [
  { label: 'Home', href: '#home' },
  { label: 'Work', href: '#projects' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'About', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

const SECONDARY_NAV = [
  { label: 'AI Intelligence Laboratory', href: '#ai-lab' },
  { label: 'Engineering Evidence', href: '#evidence' },
  { label: 'Holographic Credentials', href: '#certifications' },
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
    quickOverview,
    setQuickOverview,
  } = usePortfolioPrefs();
  const [menuOpen, setMenuOpen] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);

  const handleToggleAudio = () => {
    const active = toggleAmbientAudio(!audioEnabled);
    setAudioEnabled(active);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--border)] bg-[var(--bg)]/88 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:px-8 lg:px-10">
        {/* BKP Holographic Monogram Brand */}
        <a
          href="#home"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-sm font-bold tracking-tight text-[var(--text)]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elev)] font-mono-code text-xs font-bold text-[var(--accent)] shadow-[0_0_16px_rgba(0,229,255,0.2)]">
            {PORTFOLIO_PROFILE.shortName}
          </span>
          <span className="hidden whitespace-nowrap sm:inline">{PORTFOLIO_PROFILE.name}</span>
        </a>

        {/* Minimal 7-Destination Holographic Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 lg:flex">
          {PRIMARY_NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:text-[var(--accent)]"
            >
              {item.label}
            </a>
          ))}
          <a
            href={PORTFOLIO_PROFILE.resumeUrl}
            download={PORTFOLIO_PROFILE.resumeFile}
            className="ml-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elev)]/80 px-3.5 py-1.5 text-xs font-semibold text-[var(--accent)] transition hover:bg-[var(--btn-primary-bg)] hover:text-[var(--btn-primary-fg)]"
          >
            Resume
          </a>
        </nav>

        {/* Search & Experience Menu */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCmdk}
            aria-label="Open command search"
            title="Search chambers, projects, or stack (Ctrl+K)"
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-elev)]/80 px-3 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text)]"
          >
            <Command className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Search</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-elev)]/80 px-3 text-xs font-medium text-[var(--text)] transition hover:border-[var(--border-strong)]"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">Menu</span>
          </button>
        </div>
      </div>

      {/* Expandable Holographic Drawer */}
      {menuOpen && (
        <div className="border-t border-[var(--border)] bg-[var(--bg-elev)]/98 backdrop-blur-md">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-5 py-6 sm:grid-cols-3 sm:px-8 lg:px-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                Primary Chambers
              </p>
              <nav aria-label="Expandable primary destinations" className="mt-3 flex flex-col gap-1.5">
                {PRIMARY_NAV.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="py-1 text-sm font-medium text-[var(--text)] hover:text-[var(--accent)]"
                  >
                    {item.label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenResumeQuickView();
                  }}
                  className="py-1 text-left text-sm font-semibold text-[var(--accent)]"
                >
                  Resume Quick View &amp; PDF
                </button>
              </nav>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                Exhibits &amp; Records
              </p>
              <nav aria-label="Secondary destinations" className="mt-3 flex flex-col gap-1.5">
                {SECONDARY_NAV.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="py-1 text-sm text-[var(--text-secondary)] hover:text-[var(--accent)]"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                Environment Controls
              </p>
              <div className="mt-3 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setQuickOverview(!quickOverview);
                    setMenuOpen(false);
                  }}
                  aria-pressed={quickOverview}
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-semibold text-[var(--text)] hover:border-[var(--accent)]"
                >
                  <LayoutList className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  {quickOverview ? 'Return to Holographic 3D' : 'Quick Overview Mode'}
                </button>

                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text)]"
                >
                  {theme === 'dark' ? (
                    <>
                      <Sun className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                      Daylight Glass Theme
                    </>
                  ) : (
                    <>
                      <Moon className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                      Obsidian Hologram Theme
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={toggleReducedMotion}
                  aria-pressed={reducedMotion}
                  aria-label={reducedMotion ? 'Enable 3D & motion' : 'Reduce motion and pause 3D'}
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text)]"
                >
                  {reducedMotion ? (
                    <>
                      <PlayCircle className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                      Enable 3D &amp; Motion
                    </>
                  ) : (
                    <>
                      <PauseCircle className="h-4 w-4" aria-hidden="true" />
                      Reduce Motion / Pause 3D
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleToggleAudio}
                  aria-pressed={audioEnabled}
                  aria-label={audioEnabled ? 'Mute ambient soundscape' : 'Enable subtle ambient soundscape'}
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text)]"
                >
                  {audioEnabled ? (
                    <>
                      <Volume2 className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                      Ambient Sound: On
                    </>
                  ) : (
                    <>
                      <VolumeX className="h-4 w-4" aria-hidden="true" />
                      Ambient Sound: Muted
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
