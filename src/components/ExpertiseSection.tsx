'use client';

import React, { Suspense, lazy, useState } from 'react';
import { Grid, Network } from 'lucide-react';
import { PROJECTS, SKILL_NETWORK_DOMAINS } from '@/data/portfolio';
import { useWebGLSupport } from '@/lib/webgl';
import { usePortfolioPrefs } from './ThemeProvider';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

const SkillsNetwork3D = lazy(() => import('./SkillsNetwork3D'));

export function ExpertiseSection() {
  const { theme, reducedMotion } = usePortfolioPrefs();
  const webglReady = useWebGLSupport();
  const [selectedId, setSelectedId] = useState(SKILL_NETWORK_DOMAINS[0].id);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'network' | 'matrix'>('network');

  const selected =
    SKILL_NETWORK_DOMAINS.find((d) => d.id === selectedId) ?? SKILL_NETWORK_DOMAINS[0];

  const handleSelectDomain = (id: string) => {
    setSelectedId(id);
    setSelectedSkill(null);
  };

  const matchedProjects = selectedSkill
    ? PROJECTS.filter((proj) =>
        `${proj.tags.join(' ')} ${proj.summary} ${proj.solution}`.toLowerCase().includes(selectedSkill.toLowerCase())
      )
    : [];

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative border-b border-[var(--border)] py-20 sm:py-28"
    >
      <span id="expertise" className="sr-only" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              Technical Skills
            </p>
            <h2
              id="skills-heading"
              className="font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-5xl"
            >
              Interactive Technology Knowledge Network
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Select any technical domain or individual technology node to explore where it is
              applied across shipped personal projects and verified engineering credentials.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setViewMode((v) => (v === 'network' ? 'matrix' : 'network'))}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elev)]/80 px-4 py-2 text-xs font-semibold text-[var(--accent)] transition hover:border-[var(--accent)]"
          >
            {viewMode === 'network' ? (
              <>
                <Grid className="h-3.5 w-3.5" aria-hidden="true" />
                Switch to Readable Matrix
              </>
            ) : (
              <>
                <Network className="h-3.5 w-3.5" aria-hidden="true" />
                Switch to 3D Knowledge Network
              </>
            )}
          </button>
        </div>

        {viewMode === 'matrix' ? (
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SKILL_NETWORK_DOMAINS.map((dom) => (
              <article key={dom.id} className="holo-glass rounded-2xl p-5">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: dom.color }}
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-base font-bold text-[var(--text)]">{dom.name}</h3>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                  {dom.summary}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {dom.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-[var(--border)] bg-[var(--bg)]/60 px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <div className="mt-3 border-t border-[var(--border)] pt-2.5 text-[11px] text-[var(--accent)]">
                  Applied in:{' '}
                  {dom.projects.map((p, i) => (
                    <React.Fragment key={p.href + p.name}>
                      {i > 0 && ' · '}
                      <a href={p.href} className="underline-offset-2 hover:underline">
                        {p.name}
                      </a>
                    </React.Fragment>
                  ))}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* 3D Interactive Holographic Knowledge Network Console */}
            <div className="holo-glass relative overflow-hidden rounded-2xl p-4 sm:p-6 lg:col-span-7">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-3 font-mono-code text-[11px] text-[var(--accent)]">
                <span>KNOWLEDGE_NETWORK_3D // {SKILL_NETWORK_DOMAINS.length} DOMAINS</span>
                <span>{selected.skills.length} TECHNOLOGIES LINKED</span>
              </div>

              {webglReady && !reducedMotion ? (
                <WebGLErrorBoundary fallback={null}>
                  <Suspense fallback={null}>
                    <SkillsNetwork3D
                      selectedDomainId={selected.id}
                      onSelectDomain={handleSelectDomain}
                      theme={theme}
                    />
                  </Suspense>
                </WebGLErrorBoundary>
              ) : (
                <div className="py-6 text-xs text-[var(--text-muted)]">
                  Select a domain below to inspect verified technologies and project links.
                </div>
              )}

              {/* Accessible Domain Buttons */}
              <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-3">
                {SKILL_NETWORK_DOMAINS.map((dom) => {
                  const isActive = dom.id === selected.id;
                  return (
                    <button
                      key={dom.id}
                      type="button"
                      onClick={() => handleSelectDomain(dom.id)}
                      className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                        isActive
                          ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)]'
                          : 'border border-[var(--border)] bg-[var(--bg)]/60 text-[var(--text-secondary)] hover:text-[var(--text)]'
                      }`}
                    >
                      {dom.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Holographic Domain & Skill Relationship Inspector */}
            <div className="holo-glass rounded-2xl p-6 sm:p-7 lg:col-span-5">
              <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-wider text-[var(--accent)]">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: selected.color }}
                  aria-hidden="true"
                />
                Selected Technical Domain
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-[var(--text)]">
                {selected.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {selected.summary}
              </p>

              <div className="mt-5">
                <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Verified Technologies (Click any item to trace usage)
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selected.skills.map((skill) => {
                    const active = selectedSkill === skill;
                    return (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => setSelectedSkill(active ? null : skill)}
                        aria-pressed={active}
                        className={`rounded-lg border px-3 py-1 text-xs font-semibold transition ${
                          active
                            ? 'border-[var(--accent)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)]'
                            : 'border-[var(--border-strong)] bg-[var(--bg)]/70 text-[var(--text)] hover:border-[var(--accent)]'
                        }`}
                      >
                        {skill}
                      </button>
                    );
                  })}
                </div>
              </div>

              {selectedSkill && (
                <div className="mt-4 rounded-xl border border-[var(--border-strong)] bg-[var(--bg)]/80 p-3.5 text-xs">
                  <p className="font-mono-code font-semibold text-[var(--accent)]">
                    {selectedSkill} · Project Usage
                  </p>
                  {matchedProjects.length > 0 ? (
                    <ul className="mt-1.5 space-y-1 text-[var(--text-secondary)]">
                      {matchedProjects.map((mp) => (
                        <li key={mp.id}>
                          <a
                            href={`#project-${mp.id}`}
                            className="font-semibold text-[var(--text)] underline-offset-2 hover:text-[var(--accent)] hover:underline"
                          >
                            {mp.shortName}
                          </a>{' '}
                          — {mp.subtitle}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-1 text-[var(--text-secondary)]">
                      Applied across {selected.projects.map((p) => p.name).join(', ')} and verified
                      academic/internship engineering workflows.
                    </p>
                  )}
                </div>
              )}

              <div className="mt-6 border-t border-[var(--border)] pt-4">
                <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Applied Personal Projects
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selected.projects.map((p) => (
                    <a
                      key={p.href + p.name}
                      href={p.href}
                      className="inline-flex items-center rounded-full bg-[var(--btn-primary-bg)] px-3.5 py-1.5 text-xs font-semibold text-[var(--btn-primary-fg)] transition hover:opacity-90"
                    >
                      Open {p.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
