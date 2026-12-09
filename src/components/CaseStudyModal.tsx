'use client';

import React, { useEffect } from 'react';
import { ExternalLink, FolderGit2, Layers3, ShieldCheck, X } from 'lucide-react';
import type { PortfolioProject } from '@/data/portfolio';

export function CaseStudyModal({
  project,
  onClose,
  onOpenArchitecture,
}: {
  project: PortfolioProject;
  onClose: () => void;
  onOpenArchitecture: (archKey: string) => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[var(--border-strong)] bg-[var(--surface-solid)] p-5 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-4">
          <div>
            <span className="font-mono-code text-xs uppercase tracking-wider text-[var(--accent)]">
              {project.badge} · Case Study
            </span>
            <h3 id="case-study-title" className="mt-1 font-display text-2xl font-bold text-[var(--text)]">
              {project.name}
            </h3>
            <p className="mt-1 text-xs font-medium text-[var(--text-secondary)]">
              {project.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="rounded-xl border border-[var(--border)] bg-[var(--bg-elev)] p-2 text-[var(--text-secondary)] hover:text-[var(--text)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 space-y-6 text-sm">
          {/* Overview, Problem & Solution */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elev)] p-4">
              <h4 className="font-mono-code text-xs uppercase text-[var(--accent)]">Overview</h4>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">{project.summary}</p>
            </div>
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elev)] p-4">
              <h4 className="font-mono-code text-xs uppercase text-[var(--accent)]">Problem</h4>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">{project.problem}</p>
            </div>
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elev)] p-4">
              <h4 className="font-mono-code text-xs uppercase text-[var(--accent)]">Solution</h4>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">{project.solution}</p>
            </div>
          </div>

          {/* Architecture & Key Features */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elev)] p-4">
            <h4 className="font-mono-code text-xs uppercase text-[var(--accent)]">System Architecture</h4>
            <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
              {project.caseStudy.architectureSummary}
            </p>
            <h4 className="mt-4 font-mono-code text-xs uppercase text-[var(--accent)]">Key Implemented Features</h4>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-xs text-[var(--text-secondary)]">
              {project.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>

          {/* Decisions & Challenges */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elev)] p-4">
              <h4 className="font-mono-code text-xs uppercase text-[var(--accent)]">Engineering Decisions</h4>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-xs text-[var(--text-secondary)]">
                {project.caseStudy.engineeringDecisions.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elev)] p-4">
              <h4 className="font-mono-code text-xs uppercase text-[var(--accent)]">Technical Challenges Solved</h4>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-xs text-[var(--text-secondary)]">
                {project.caseStudy.technicalChallenges.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Security, Testing & Deployment */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elev)] p-4">
              <h4 className="inline-flex items-center gap-1.5 font-mono-code text-xs uppercase text-[var(--accent)]">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Security
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                {project.caseStudy.securityImplementation}
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elev)] p-4">
              <h4 className="font-mono-code text-xs uppercase text-[var(--accent)]">Testing Strategy</h4>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                {project.caseStudy.testingStrategy}
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elev)] p-4">
              <h4 className="font-mono-code text-xs uppercase text-[var(--accent)]">Deployment Topology</h4>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                {project.caseStudy.deploymentArchitecture}
              </p>
            </div>
          </div>

          {/* Evaluation Scope */}
          <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-4">
            <h4 className="font-mono-code text-xs uppercase text-[var(--accent)]">
              Verified Metrics &amp; Benchmark Scope
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
              {project.caseStudy.evalScope}
            </p>
          </div>

          {/* Footer Links */}
          <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-4">
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--btn-primary-bg)] px-4 py-2.5 text-xs font-semibold text-[var(--btn-primary-fg)]"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Open Live Demo
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] px-4 py-2.5 text-xs font-semibold text-[var(--text)]"
            >
              <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
              View GitHub Repo
            </a>
            <button
              type="button"
              onClick={() => onOpenArchitecture(project.architectureKey)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] px-4 py-2.5 text-xs font-semibold text-[var(--accent)]"
            >
              <Layers3 className="h-3.5 w-3.5" aria-hidden="true" />
              Inspect 3D Architecture
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
