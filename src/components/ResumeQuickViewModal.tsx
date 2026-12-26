'use client';

import React, { useEffect } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';
import { PORTFOLIO_PROFILE, PROJECTS } from '@/data/portfolio';

export function ResumeQuickViewModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-qv-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[var(--border-strong)] bg-[var(--surface-solid)] p-6 shadow-2xl sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border)] pb-4">
          <div>
            <span className="font-mono-code text-xs uppercase tracking-wider text-[var(--accent)]">
              Official Resume Quick View
            </span>
            <h3 id="resume-qv-title" className="mt-1 font-display text-2xl font-bold text-[var(--text)]">
              {PORTFOLIO_PROFILE.name}
            </h3>
            <p className="text-xs text-[var(--text-secondary)]">
              {PORTFOLIO_PROFILE.title} · {PORTFOLIO_PROFILE.email} · {PORTFOLIO_PROFILE.phone}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={PORTFOLIO_PROFILE.resumeUrl}
              download={PORTFOLIO_PROFILE.resumeFile}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--btn-primary-bg)] px-3.5 py-2 text-xs font-semibold text-[var(--btn-primary-fg)]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download PDF
            </a>
            <a
              href={PORTFOLIO_PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] px-3.5 py-2 text-xs font-semibold text-[var(--text)]"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Open Tab
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume quick view"
              className="rounded-xl border border-[var(--border)] p-2 text-[var(--text-secondary)] hover:text-[var(--text)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-6 space-y-5 text-xs leading-relaxed text-[var(--text-secondary)]">
          <div>
            <h4 className="font-mono-code text-[11px] uppercase text-[var(--accent)]">Summary</h4>
            <p className="mt-1">{PORTFOLIO_PROFILE.intro}</p>
          </div>

          <div>
            <h4 className="font-mono-code text-[11px] uppercase text-[var(--accent)]">Education</h4>
            <ul className="mt-1.5 space-y-1.5">
              {PORTFOLIO_PROFILE.education.map((edu) => (
                <li key={edu.id}>
                  <strong className="text-[var(--text)]">{edu.degree}</strong> — {edu.institution} ({edu.period}) ·{' '}
                  <span className="font-mono-code text-[var(--text)]">{edu.grade}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono-code text-[11px] uppercase text-[var(--accent)]">Internships</h4>
            <ul className="mt-1.5 space-y-2">
              {PORTFOLIO_PROFILE.experiences.map((exp) => (
                <li key={exp.id}>
                  <strong className="text-[var(--text)]">
                    {exp.role} · {exp.org}
                  </strong>{' '}
                  ({exp.period}) — {exp.points[0]}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono-code text-[11px] uppercase text-[var(--accent)]">
              Key Technical Projects
            </h4>
            <ul className="mt-1.5 space-y-1.5">
              {PROJECTS.slice(0, 3).map((p) => (
                <li key={p.id}>
                  <strong className="text-[var(--text)]">{p.shortName}:</strong> {p.summary}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono-code text-[11px] uppercase text-[var(--accent)]">
              Certifications
            </h4>
            <p className="mt-1">
              {PORTFOLIO_PROFILE.certifications
                .filter((c) => c.kind === 'professional')
                .map((c) => (c.examCode ? `${c.title} (${c.examCode})` : c.title))
                .join(' · ')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
