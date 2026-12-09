'use client';

import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Grid2X2, Orbit } from 'lucide-react';
import { EXPERTISE_CATEGORIES } from '@/data/portfolio';
import { useWebGLSupport } from '@/lib/webgl';
import { usePortfolioPrefs } from './ThemeProvider';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

const Constellation3D = lazy(() => import('./Constellation3D'));

export function ExpertiseSection() {
  const { theme, reducedMotion } = usePortfolioPrefs();
  const [selectedId, setSelectedId] = useState(EXPERTISE_CATEGORIES[0].id);
  const [showConstellation, setShowConstellation] = useState(true);
  const webglReady = useWebGLSupport();
  const [inViewport, setInViewport] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? false;
        setInViewport(visible);
        if (visible) setHasEntered(true);
      },
      { rootMargin: '240px 0px', threshold: 0.02 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const selected =
    EXPERTISE_CATEGORIES.find((e) => e.id === selectedId) ?? EXPERTISE_CATEGORIES[0];
  const render3D = showConstellation && webglReady && !reducedMotion && hasEntered;

  return (
    <section
      id="expertise"
      ref={sectionRef}
      aria-labelledby="expertise-heading"
      className="border-b border-[var(--border)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
              Eight Verified Engineering Domains
            </p>
            <h2
              id="expertise-heading"
              className="font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl"
            >
              Technical Expertise &amp; 3D Constellation
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Organized across real project implementations rather than arbitrary proficiency bars.
              Select any capability domain to inspect concrete engineering evidence and technologies.
            </p>
          </div>

          <div className="inline-flex shrink-0 items-center rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-1">
            <button
              type="button"
              onClick={() => setShowConstellation(true)}
              aria-pressed={showConstellation}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                showConstellation
                  ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)]'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              <Orbit className="h-3.5 w-3.5" aria-hidden="true" />
              3D Constellation
            </button>
            <button
              type="button"
              onClick={() => setShowConstellation(false)}
              aria-pressed={!showConstellation}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                !showConstellation
                  ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)]'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              <Grid2X2 className="h-3.5 w-3.5" aria-hidden="true" />
              Matrix View
            </button>
          </div>
        </div>

        {/* Optional Interactive 3D Constellation + Detail Inspector */}
        {showConstellation && (
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="h-[310px] rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-3 lg:col-span-7">
              <WebGLErrorBoundary
                fallback={
                  <div className="flex h-full flex-col items-center justify-center p-6 text-center text-xs text-[var(--text-muted)]">
                    Interactive 3D view is paused cleanly. Select any domain tile below to inspect its stack.
                  </div>
                }
              >
                {render3D ? (
                  <Suspense
                    fallback={
                      <div className="flex h-full flex-col items-center justify-center p-6 text-center text-xs text-[var(--text-muted)]">
                        Loading interactive 3D constellation...
                      </div>
                    }
                  >
                    <Constellation3D
                      selectedId={selectedId}
                      onSelect={setSelectedId}
                      theme={theme}
                      active={inViewport && !reducedMotion}
                    />
                  </Suspense>
                ) : (
                  <div className="flex h-full flex-col items-center justify-center p-6 text-center text-xs text-[var(--text-muted)]">
                    3D Constellation is in low-motion fallback mode. Select any domain card below to inspect skills &amp; projects.
                  </div>
                )}
              </WebGLErrorBoundary>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-5 lg:col-span-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono-code text-xs text-[var(--accent)]">
                    DOMAIN {selected.code}
                  </span>
                  <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
                    {selected.projects.length} Project{selected.projects.length > 1 ? 's' : ''}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[var(--text)]">
                  {selected.title}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {selected.summary}
                </p>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elev)] p-3">
                  <p className="font-mono-code text-[11px] uppercase text-[var(--text-muted)]">
                    Verified Implementation Proof
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {selected.proof}
                  </p>
                </div>
                <div>
                  <p className="font-mono-code text-[11px] uppercase text-[var(--text-muted)]">
                    Verified Stack
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selected.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-[var(--border)] bg-[var(--bg-elev)] px-2.5 py-1 font-mono-code text-[11px] text-[var(--text)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <p className="mt-4 border-t border-[var(--border)] pt-3 text-[11px] text-[var(--text-muted)]">
                Applied in: {selected.projects.join(' · ')}
              </p>
            </div>
          </div>
        )}

        {/* Categorized Readable Grid (Always available for fast scanning) */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {EXPERTISE_CATEGORIES.map((cat) => {
            const active = cat.id === selectedId;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedId(cat.id)}
                className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--surface-hover)] shadow-sm'
                    : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-code text-[11px] font-semibold text-[var(--accent)]">
                      {cat.code}
                    </span>
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: cat.color }}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-display text-base font-bold text-[var(--text)]">
                    {cat.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {cat.summary}
                  </p>
                </div>
                <div className="mt-3 flex flex-wrap gap-1 border-t border-[var(--border)] pt-2.5">
                  {cat.skills.slice(0, 4).map((s) => (
                    <span
                      key={s}
                      className="rounded bg-[var(--bg-elev)] px-1.5 py-0.5 font-mono-code text-[10px] text-[var(--text-muted)]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
