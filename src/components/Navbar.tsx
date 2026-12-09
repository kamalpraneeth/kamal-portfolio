'use client';

import React, { useState } from 'react';
import {
  Command,
  Download,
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
import { usePortfolioPrefs, type GraphicsQualityMode } from './ThemeProvider';

const PRIMARY_NAV = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'Technical Skills', href: '#skills' },
  { label: 'System Architecture', href: '#architecture' },
  { label: 'Internships', href: '#internships' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
] as const;

const QUALITY_OPTIONS: readonly { id: GraphicsQualityMode; label: string }[] = [
  { id: 'auto', label: 'Auto' },
  { id: 'ultra', label: 'Ultra' },
  { id: 'high', label: 'High' },
  { id: 'balanced', label: 'Balanced' },
  { id: 'performance', label: 'Perf' },
];

const SECONDARY_NAV = [
  { label: 'AI & ML Capabilities', href: '#ai-lab' },
  { label: 'Verification & Testing', href: '#evidence' },
] as const;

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
    qualityMode,
    resolvedQuality,
    setQualityMode,
  } = usePortfolioPrefs();
  const [menuOpen, setMenuOpen] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);

  const handleToggleAudio = () => {
    const active = toggleAmbientAudio(!audioEnabled);
    setAudioEnabled(active);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 px-3 sm:px-6">
      <div className="pointer-events-auto mx-auto flex h-14 max-w-[1380px] items-center justify-between gap-2 rounded-full border border-[#00e5ff]/25 bg-[var(--bg-elev)]/92 px-3.5 shadow-[0_8px_30px_rgba(0,229,255,0.12)] sm:px-5">
        {/* BKP Monogram + Full Name */}
        <a
          href="#home"
          className="flex shrink-0 items-center gap-2 whitespace-nowrap font-display text-xs font-bold tracking-tight text-[var(--text)] xl:text-[13px]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#00e5ff]/55 bg-[#041020]/90 font-mono-code text-[11px] font-bold text-[#00e5ff] shadow-[0_0_14px_rgba(0,229,255,0.28)]">
            {PORTFOLIO_PROFILE.shortName}
          </span>
          <span className="hidden whitespace-nowrap sm:inline lg:text-[11px] xl:text-[13px]">
            {PORTFOLIO_PROFILE.name}
          </span>
        </a>

        {/* Exact Approved Reference Floating Pill Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 lg:flex">
          {PRIMARY_NAV.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              className={`relative whitespace-nowrap rounded-full px-2 py-1.5 text-[11px] font-medium transition xl:px-2.5 xl:text-xs ${
                idx === 0
                  ? 'text-[var(--accent)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--accent)]'
              }`}
            >
              {item.label}
              {idx === 0 && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-2.5 -bottom-0.5 h-[2px] rounded-full bg-[var(--accent)] shadow-[0_0_10px_var(--accent)]"
                />
              )}
            </a>
          ))}
          <a
            href={PORTFOLIO_PROFILE.resumeUrl}
            download={PORTFOLIO_PROFILE.resumeFile}
            className="ml-1.5 inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#00e5ff]/55 bg-[#041020]/80 px-3 py-1.5 text-[11px] font-semibold text-[#78e8ff] shadow-[0_0_14px_rgba(0,229,255,0.16)] transition hover:bg-[#00e5ff] hover:text-[#030712] xl:px-3.5 xl:text-xs"
          >
            <Download className="h-3 w-3" aria-hidden="true" />
            Resume
          </a>
        </nav>

        {/* Search & Responsive Controls Menu */}
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenCmdk}
            aria-label="Open command search"
            title="Search sections, projects, or skills (Ctrl+K)"
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)]/70 px-2.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text)]"
          >
            <Command className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline lg:hidden 2xl:inline">Search</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)]/70 px-2.5 text-xs font-medium text-[var(--text)] transition hover:border-[var(--border-strong)]"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
            <span className="hidden sm:inline lg:hidden">Menu</span>
          </button>
        </div>
      </div>

      {/* Expandable Responsive Holographic Drawer */}
      {menuOpen && (
        <div className="pointer-events-auto mx-auto mt-2 max-w-5xl rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elev)]/96 shadow-2xl backdrop-blur-xl">
          <div className="grid grid-cols-1 gap-6 px-5 py-6 sm:grid-cols-3 sm:px-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                Navigation
              </p>
              <nav aria-label="Expandable primary destinations" className="mt-3 flex flex-col gap-1">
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
                Additional Sections
              </p>
              <nav aria-label="Secondary destinations" className="mt-3 flex flex-col gap-1">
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
                      Light Glass Theme
                    </>
                  ) : (
                    <>
                      <Moon className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                      Dark Laboratory Theme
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
                  aria-label={
                    audioEnabled ? 'Mute ambient soundscape' : 'Enable subtle ambient soundscape'
                  }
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
                <div>
                  <p className="mb-1.5 font-mono-code text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    3D Graphics Quality ({qualityMode === 'auto' ? `Auto · ${resolvedQuality}` : qualityMode})
                  </p>
                  <div className="grid grid-cols-5 gap-1">
                    {QUALITY_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setQualityMode(opt.id)}
                        aria-pressed={qualityMode === opt.id}
                        className={`rounded-lg border px-1.5 py-1.5 text-[10px] font-semibold transition ${
                          qualityMode === opt.id
                            ? 'border-[var(--accent)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)]'
                            : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text)]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
