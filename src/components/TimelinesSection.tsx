'use client';

import React, { Suspense, lazy, useState } from 'react';
import { Briefcase, Compass, GraduationCap } from 'lucide-react';
import { PORTFOLIO_PROFILE, TARGET_ROLES } from '@/data/portfolio';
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

export function TimelinesSection() {
  const { theme, reducedMotion } = usePortfolioPrefs();
  const webglReady = useWebGLSupport();
  const [selectedMilestoneId, setSelectedMilestoneId] = useState<string>('btech');

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative border-b border-[var(--border)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl space-y-2">
          <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            Environment 06 · Holographic Journey Corridor
          </p>
          <h2
            id="experience-heading"
            className="font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-5xl"
          >
            Chronological Education &amp; Internship Exhibition
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Select any chronological milestone below to focus the 3D holographic corridor camera
            and inspect verified academic honors and internship training.
          </p>
        </div>

        {/* Interactive Architectural Corridor Viewer */}
        <div className="holo-glass mt-10 overflow-hidden rounded-2xl">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] px-4 py-2.5">
            <span className="font-mono-code text-[11px] text-[var(--accent)]">
              CORRIDOR_CAM // CHRONOLOGICAL MILESTONE PROJECTION
            </span>
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Corridor milestones">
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
                    Activating Holographic Corridor...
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

        {/* Holographic Milestone Exhibit Panels */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <h3 className="inline-flex items-center gap-2 font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              <Briefcase className="h-4 w-4" aria-hidden="true" />
              Internship Experience (Distinct from Full-Time Roles)
            </h3>

            <div className="space-y-4">
              {PORTFOLIO_PROFILE.experiences.map((exp) => {
                const isSelected = selectedMilestoneId === exp.id;
                return (
                  <article
                    key={exp.id}
                    onClick={() => setSelectedMilestoneId(exp.id)}
                    className={`holo-glass cursor-pointer space-y-3 rounded-2xl p-5 transition ${
                      isSelected ? 'border-[var(--accent)] ring-1 ring-[var(--accent)]/40' : ''
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h4 className="font-display text-lg font-bold text-[var(--text)]">
                          {exp.role}
                        </h4>
                        <p className="text-xs font-semibold text-[var(--accent)]">
                          {exp.org} · {exp.location}
                        </p>
                      </div>
                      <span className="font-mono-code text-xs font-medium text-[var(--text-muted)]">
                        {exp.period}
                      </span>
                    </div>

                    <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[var(--text-secondary)]">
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
                  </article>
                );
              })}
            </div>
          </div>

          <div id="education" className="space-y-4 lg:col-span-6">
            <h3 className="inline-flex items-center gap-2 font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              Chronological Academic Exhibition
            </h3>

            <div className="space-y-4">
              {[...PORTFOLIO_PROFILE.education].reverse().map((edu) => {
                const isSelected = selectedMilestoneId === edu.id;
                return (
                  <article
                    key={edu.id}
                    onClick={() => setSelectedMilestoneId(edu.id)}
                    className={`holo-glass cursor-pointer space-y-2 rounded-2xl p-5 transition ${
                      isSelected ? 'border-[var(--accent)] ring-1 ring-[var(--accent)]/40' : ''
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <span className="font-mono-code text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-ice)]">
                          {edu.level}
                        </span>
                        <h4 className="mt-0.5 font-display text-base font-bold text-[var(--text)] sm:text-lg">
                          {edu.degree}
                        </h4>
                        <p className="text-xs font-medium text-[var(--accent)]">
                          {edu.institution}
                        </p>
                      </div>
                      <div className="text-right text-xs">
                        <span className="block font-bold text-[var(--text)]">{edu.grade}</span>
                        <span className="mt-0.5 block font-mono-code text-[11px] text-[var(--text-muted)]">
                          {edu.period}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                      {edu.detail}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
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
  );
}
