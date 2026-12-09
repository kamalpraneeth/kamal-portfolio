'use client';

import React, { Suspense, lazy, useState } from 'react';
import { Briefcase, Compass, Expand, GraduationCap } from 'lucide-react';
import {
  PORTFOLIO_PROFILE,
  TARGET_ROLES,
  type ProjectScreenshot,
} from '@/data/portfolio';
import { useWebGLSupport } from '@/lib/webgl';
import { usePortfolioPrefs } from './ThemeProvider';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';
import type { CorridorMilestoneSpec } from './JourneyCorridor3D';

const JourneyCorridor3D = lazy(() => import('./JourneyCorridor3D'));

const CORRIDOR_MILESTONES: readonly CorridorMilestoneSpec[] = [
  { id: 'ssc', label: 'SSC · 99.5%', period: '2019–2020', zDepth: -0.5, side: -1, color: 0x4169e1 },
  { id: 'intermediate', label: 'Intermediate MPC · 88.3%', period: '2020–2022', zDepth: -3.2, side: 1, color: 0x00e5ff },
  { id: 'btech', label: 'B.Tech CSE (AI & ML) · 8.1/10', period: '2022–2026', zDepth: -6.0, side: -1, color: 0x00e5ff },
  { id: 'csedge', label: 'Web Dev Intern · CSEDGE', period: 'May–Jun 2024', zDepth: -8.8, side: 1, color: 0x8b5cf6 },
  { id: 'excelr', label: 'AI/ML Intern · ExcelR', period: 'Jun–Aug 2024', zDepth: -11.6, side: -1, color: 0x34d399 },
];

export function TimelinesSection({
  onInspectCertificate,
}: {
  onInspectCertificate?: (shot: ProjectScreenshot, context: string) => void;
}) {
  const { theme, reducedMotion } = usePortfolioPrefs();
  const webglReady = useWebGLSupport();
  const [selectedMilestoneId, setSelectedMilestoneId] = useState<string>('btech');

  const internshipCertMap = new Map(
    PORTFOLIO_PROFILE.certifications
      .filter((c) => c.kind === 'internship')
      .map((c) => [c.id.startsWith('excelr') ? 'excelr' : 'csedge', c])
  );

  return (
    <>
      {/* SECTION: INTERNSHIPS (Distinct from Full-Time Employment) */}
      <section
        id="internships"
        aria-labelledby="internships-heading"
        className="relative border-b border-[var(--border)] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl space-y-2">
            <p className="inline-flex items-center gap-2 font-mono-code text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
              Internships
            </p>
            <h2
              id="internships-heading"
              className="font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-5xl"
            >
              Practical Engineering &amp; Industry Training
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Verified virtual internship programs with documented responsibilities, engineering
              stack outcomes, and official completion certificates—distinct from full-time employment.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {PORTFOLIO_PROFILE.experiences.map((exp) => {
              const isSelected = selectedMilestoneId === exp.id;
              const cert = internshipCertMap.get(exp.id);
              const displayTitle =
                exp.id === 'excelr'
                  ? 'AI/ML Intern — ExcelR (APSCHE)'
                  : 'Web Development Intern — CSEDGE';
              return (
                <article
                  key={exp.id}
                  onClick={() => setSelectedMilestoneId(exp.id)}
                  className={`holo-glass relative flex cursor-pointer flex-col justify-between space-y-4 overflow-hidden rounded-2xl p-6 transition ${
                    isSelected ? 'border-[var(--accent)] ring-1 ring-[var(--accent)]/40' : ''
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent"
                  />
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <span className="font-mono-code text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                          Internship Exhibit · {exp.location}
                        </span>
                        <h3 className="mt-1 font-display text-xl font-bold text-[var(--text)]">
                          {displayTitle}
                        </h3>
                      </div>
                      <span className="rounded-full border border-[var(--border-strong)] bg-[var(--bg)]/70 px-3 py-1 font-mono-code text-xs font-semibold text-[var(--text)]">
                        {exp.id === 'excelr' ? 'June 2024 – August 2024' : 'May 2024 – June 2024'}
                      </span>
                    </div>

                    <ul className="list-disc space-y-2 pl-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {exp.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[var(--border)] bg-[var(--bg)]/60 px-2.5 py-0.5 text-[11px] text-[var(--text-muted)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {cert?.image && onInspectCertificate && (
                    <div className="border-t border-[var(--border)] pt-4">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onInspectCertificate(
                            {
                              src: cert.image!,
                              title: cert.title,
                              caption: `${cert.issuer} · ${cert.detail}`,
                              tag: cert.badge,
                            },
                            'Internship Completion Certificate'
                          );
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg)]/80 px-4 py-2 text-xs font-semibold text-[var(--accent)] transition hover:bg-[var(--btn-primary-bg)] hover:text-[var(--btn-primary-fg)]"
                      >
                        <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                        Inspect Completion Certificate
                      </button>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION: EDUCATION (Connected 3D Chronological Pathway) */}
      <section
        id="education"
        aria-labelledby="education-heading"
        className="relative border-b border-[var(--border)] py-20 sm:py-28"
      >
        <span id="experience" className="sr-only" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl space-y-2">
            <p className="inline-flex items-center gap-2 font-mono-code text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              Education
            </p>
            <h2
              id="education-heading"
              className="font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-5xl"
            >
              Chronological Academic Progression
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Explore connected academic stations across undergraduate AI &amp; ML specialization,
              higher secondary sciences, and secondary school distinction.
            </p>
          </div>

          {/* Interactive 3D Chronological Pathway Viewer */}
          <div className="holo-glass mt-10 overflow-hidden rounded-2xl">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] px-4 py-2.5">
              <span className="font-mono-code text-[11px] text-[var(--accent)]">
                3D_PATHWAY // ACADEMIC &amp; TRAINING TIMELINE
              </span>
              <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Timeline stations">
                {CORRIDOR_MILESTONES.map((ms) => (
                  <button
                    key={ms.id}
                    type="button"
                    role="tab"
                    aria-selected={ms.id === selectedMilestoneId}
                    onClick={() => setSelectedMilestoneId(ms.id)}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                      ms.id === selectedMilestoneId
                        ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)]'
                        : 'border border-[var(--border)] bg-[var(--bg)]/60 text-[var(--text-secondary)] hover:text-[var(--text)]'
                    }`}
                  >
                    {ms.period}
                  </button>
                ))}
              </div>
            </div>

            {webglReady && !reducedMotion ? (
              <WebGLErrorBoundary fallback={null}>
                <Suspense
                  fallback={
                    <div className="flex h-[250px] items-center justify-center font-mono-code text-xs text-[var(--text-muted)]">
                      Loading Chronological Pathway...
                    </div>
                  }
                >
                  <JourneyCorridor3D
                    milestones={CORRIDOR_MILESTONES}
                    selectedId={selectedMilestoneId}
                    theme={theme}
                  />
                </Suspense>
              </WebGLErrorBoundary>
            ) : (
              <div className="grid grid-cols-2 gap-2 p-4 sm:grid-cols-5">
                {CORRIDOR_MILESTONES.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedMilestoneId(m.id)}
                    className={`rounded-xl border p-3 text-left text-xs ${
                      m.id === selectedMilestoneId
                        ? 'border-[var(--accent)] bg-[var(--bg-elev)] font-semibold'
                        : 'border-[var(--border)]'
                    }`}
                  >
                    <p className="text-[var(--accent)]">{m.period}</p>
                    <p className="mt-1 text-[var(--text)]">{m.label}</p>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Connected Three-Station Academic Cards (Reverse Chronological or Logical Order matching §8) */}
          <div className="relative mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PORTFOLIO_PROFILE.education.map((edu, idx) => {
              const isSelected = selectedMilestoneId === edu.id;
              return (
                <article
                  key={edu.id}
                  onClick={() => setSelectedMilestoneId(edu.id)}
                  className={`holo-glass relative flex cursor-pointer flex-col justify-between space-y-4 overflow-hidden rounded-2xl p-6 transition ${
                    isSelected ? 'border-[var(--accent)] ring-1 ring-[var(--accent)]/40' : ''
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent"
                  />
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-code text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                        Station 0{idx + 1} · {edu.period}
                      </span>
                      <span className="rounded-full border border-[var(--border-strong)] bg-[var(--bg)]/75 px-2.5 py-0.5 text-xs font-bold text-[var(--text)]">
                        {edu.grade}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-[var(--text)]">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[var(--accent)]">
                      {edu.institution}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {edu.detail}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Target Roles Connected Directly to Verified Systems */}
          <div className="mt-14 border-t border-[var(--border)] pt-10">
            <div className="mb-5 flex items-center gap-2 font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              <Compass className="h-4 w-4" aria-hidden="true" />
              Target Entry-Level Roles Mapped to Verified Proof
            </div>
            <div className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
              {TARGET_ROLES.map((item) => (
                <a
                  key={item.role}
                  href={item.anchor}
                  className="group holo-glass rounded-xl p-3.5 transition hover:border-[var(--accent)]"
                >
                  <p className="font-display text-sm font-bold text-[var(--text)] group-hover:text-[var(--accent)]">
                    {item.role}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                    {item.proof}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
