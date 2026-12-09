'use client';

import React from 'react';
import { ArrowLeft, Download, ExternalLink, FolderGit2, Mail } from 'lucide-react';
import { EXPERTISE_CATEGORIES, PORTFOLIO_PROFILE, PROJECTS } from '@/data/portfolio';

export function RecruiterView({
  onExit,
}: {
  onExit: () => void;
}) {
  return (
    <section
      aria-label="Recruiter Executive Summary Mode"
      className="relative z-10 mx-auto max-w-5xl px-4 pb-20 pt-24 sm:px-6 lg:px-8"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--accent)]/40 bg-[var(--accent)]/10 px-4 py-3">
        <div className="text-xs font-medium text-[var(--text)]">
          <strong>Recruiter Mode Active</strong> — Concise, high-signal overview derived from
          verified portfolio records.
        </div>
        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--btn-primary-bg)] px-3 py-1.5 text-xs font-semibold text-[var(--btn-primary-fg)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Return to Engineering Universe
        </button>
      </div>

      {/* Candidate Header (Typography & Monogram — No Personal Image) */}
      <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elev)] font-mono-code text-lg font-bold text-[var(--accent)]">
              {PORTFOLIO_PROFILE.shortName}
            </div>
            <div>
              <span className="font-mono-code text-[11px] uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                {PORTFOLIO_PROFILE.availability} · {PORTFOLIO_PROFILE.relocation}
              </span>
              <h1 className="font-display text-2xl font-bold text-[var(--text)] sm:text-3xl">
                {PORTFOLIO_PROFILE.name}
              </h1>
              <p className="text-sm font-semibold text-[var(--accent)]">
                {PORTFOLIO_PROFILE.title}
              </p>
              <p className="text-xs text-[var(--text-secondary)]">
                {PORTFOLIO_PROFILE.education[0].degree} · {PORTFOLIO_PROFILE.education[0].grade}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <a
              href={PORTFOLIO_PROFILE.resumeUrl}
              download={PORTFOLIO_PROFILE.resumeFile}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--btn-primary-bg)] px-4 py-2 text-xs font-semibold text-[var(--btn-primary-fg)]"
            >
              <Download className="h-3.5 w-3.5" />
              Resume PDF
            </a>
            <a
              href={`mailto:${PORTFOLIO_PROFILE.email}`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] px-4 py-2 text-xs font-semibold text-[var(--text)]"
            >
              <Mail className="h-3.5 w-3.5" />
              Email
            </a>
          </div>
        </div>
      </div>

      {/* Top Projects Concise Table */}
      <div className="mt-8 space-y-4">
        <h2 className="font-display text-xl font-bold text-[var(--text)]">
          Five Verified Personal Projects
        </h2>
        <div className="divide-y divide-[var(--border)] rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
          {PROJECTS.map((p) => (
            <div
              key={p.id}
              className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-display text-base font-bold text-[var(--text)]">
                    {p.name}
                  </span>
                  <span className="rounded border border-[var(--border)] px-2 py-0.5 text-[10px] text-[var(--accent)]">
                    {p.badge}
                  </span>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">{p.summary}</p>
                <p className="font-mono-code text-[11px] text-[var(--text-muted)]">
                  Metrics: {p.metrics.map((m) => `${m.value} ${m.label}`).join(' · ')}
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <a
                  href={p.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg bg-[var(--btn-primary-bg)] px-3 py-1.5 text-xs font-semibold text-[var(--btn-primary-fg)]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Demo
                </a>
                <a
                  href={p.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] px-3 py-1.5 text-xs font-semibold text-[var(--text)]"
                >
                  <FolderGit2 className="h-3.5 w-3.5" />
                  GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Core Skills & Credentials */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <h2 className="font-display text-lg font-bold text-[var(--text)]">
            Internships &amp; Education
          </h2>
          <ul className="mt-3 space-y-2.5 text-xs text-[var(--text-secondary)]">
            {PORTFOLIO_PROFILE.experiences.map((e) => (
              <li key={e.id}>
                <strong className="text-[var(--text)]">
                  {e.role} — {e.org}
                </strong>{' '}
                ({e.period}): {e.points[0]}
              </li>
            ))}
            {PORTFOLIO_PROFILE.education.map((ed) => (
              <li key={ed.id}>
                <strong className="text-[var(--text)]">{ed.degree}</strong> — {ed.institution} ({ed.grade})
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <h2 className="font-display text-lg font-bold text-[var(--text)]">
            Certifications &amp; Stack
          </h2>
          <ul className="mt-3 space-y-1.5 text-xs text-[var(--text-secondary)]">
            {PORTFOLIO_PROFILE.certifications.map((c) => (
              <li key={c.id}>
                <strong className="text-[var(--text)]">{c.title}</strong> ({c.issuer}) — {c.detail}
              </li>
            ))}
          </ul>
          <p className="mt-4 border-t border-[var(--border)] pt-3 font-mono-code text-[11px] text-[var(--text-muted)]">
            Domains: {EXPERTISE_CATEGORIES.map((c) => c.shortTitle).join(' · ')}
          </p>
        </div>
      </div>
    </section>
  );
}
