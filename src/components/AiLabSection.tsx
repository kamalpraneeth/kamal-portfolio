'use client';

import React, { Suspense, lazy, useState } from 'react';
import { Layers, Maximize2, Minimize2, Pause, Play } from 'lucide-react';
import { AI_LAB_DOMAINS, AI_PROCESSOR_LAYERS } from '@/data/portfolio';
import { useWebGLSupport } from '@/lib/webgl';
import { usePortfolioPrefs } from './ThemeProvider';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

const AiProcessor3D = lazy(() => import('./AiProcessor3D'));

export function AiLabSection() {
  const { theme, reducedMotion } = usePortfolioPrefs();
  const webglReady = useWebGLSupport();
  const [selectedDomainId, setSelectedDomainId] = useState(AI_LAB_DOMAINS[0].id);
  const [expanded, setExpanded] = useState(true);
  const [paused, setPaused] = useState(false);

  const activeDomain =
    AI_LAB_DOMAINS.find((d) => d.id === selectedDomainId) ?? AI_LAB_DOMAINS[0];

  return (
    <section
      id="ai-lab"
      aria-labelledby="ai-lab-heading"
      className="relative border-b border-[var(--border)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl space-y-3">
          <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            Environment 02 · AI Intelligence Laboratory
          </p>
          <h2
            id="ai-lab-heading"
            className="font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-5xl"
          >
            Layered AI Intelligence Processor &amp; Applied Domains
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Select an engineering domain below to illuminate its execution tier inside the
            layered holographic processor and trace verified personal projects.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Domain Selector + Conceptual Pipeline Explanation */}
          <div className="space-y-6 lg:col-span-6">
            <div
              role="tablist"
              aria-label="AI Engineering Domains"
              className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2"
            >
              {AI_LAB_DOMAINS.map((domain) => {
                const isSelected = domain.id === activeDomain.id;
                return (
                  <button
                    key={domain.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedDomainId(domain.id)}
                    className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                      isSelected
                        ? 'border-[var(--accent)] bg-[var(--bg-elev)] text-[var(--text)] shadow-[0_0_18px_rgba(0,229,255,0.16)]'
                        : 'border-[var(--border)] bg-[var(--surface)]/70 text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text)]'
                    }`}
                  >
                    {domain.label}
                  </button>
                );
              })}
            </div>

            {/* Active Domain Holographic Telemetry Readout */}
            <div className="holo-glass rounded-2xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--accent)]">
                  Active Processor Tier · {AI_PROCESSOR_LAYERS[activeDomain.layerIndex]?.label}
                </span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-[var(--text)]">
                {activeDomain.label}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {activeDomain.summary}
              </p>

              <div className="mt-4">
                <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Verified Technologies Used
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {activeDomain.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[var(--border-strong)] bg-[var(--bg)]/60 px-2.5 py-0.5 text-xs font-medium text-[var(--accent-ice)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5 border-t border-[var(--border)] pt-4">
                {activeDomain.projectLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--btn-primary-bg)] px-3.5 py-1.5 text-xs font-semibold text-[var(--btn-primary-fg)] transition hover:opacity-90"
                  >
                    Inspect {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive 3D Layered AI Processor Stage */}
          <div className="space-y-4 lg:col-span-6">
            <div className="holo-glass relative overflow-hidden rounded-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] px-4 py-2.5">
                <span className="inline-flex items-center gap-1.5 font-mono-code text-[11px] text-[var(--accent)]">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  Conceptual AI Pipeline Visualization
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setExpanded((v) => !v)}
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg)]/70 px-2.5 py-1 text-[11px] font-semibold text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text)]"
                  >
                    {expanded ? (
                      <>
                        <Minimize2 className="h-3 w-3" aria-hidden="true" />
                        Collapse Stack
                      </>
                    ) : (
                      <>
                        <Maximize2 className="h-3 w-3" aria-hidden="true" />
                        Expand Layers
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaused((v) => !v)}
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg)]/70 px-2.5 py-1 text-[11px] font-semibold text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text)]"
                  >
                    {paused ? (
                      <>
                        <Play className="h-3 w-3" aria-hidden="true" />
                        Resume
                      </>
                    ) : (
                      <>
                        <Pause className="h-3 w-3" aria-hidden="true" />
                        Pause
                      </>
                    )}
                  </button>
                </div>
              </div>

              {webglReady && !reducedMotion ? (
                <WebGLErrorBoundary
                  fallback={
                    <div className="p-6 text-xs text-[var(--text-muted)]">
                      Static Conceptual Processor Layers active below.
                    </div>
                  }
                >
                  <Suspense
                    fallback={
                      <div className="flex h-[360px] items-center justify-center font-mono-code text-xs text-[var(--text-muted)] sm:h-[440px]">
                        Initializing Holographic AI Processor...
                      </div>
                    }
                  >
                    <AiProcessor3D
                      activeLayerIdx={activeDomain.layerIndex}
                      expanded={expanded}
                      paused={paused}
                      theme={theme}
                    />
                  </Suspense>
                </WebGLErrorBoundary>
              ) : (
                <div className="space-y-2 p-5">
                  {AI_PROCESSOR_LAYERS.map((layer, idx) => (
                    <div
                      key={layer.id}
                      className={`rounded-lg border p-3 text-xs ${
                        idx === activeDomain.layerIndex
                          ? 'border-[var(--accent)] bg-[var(--bg-elev)]'
                          : 'border-[var(--border)] bg-[var(--bg)]/50'
                      }`}
                    >
                      <p className="font-semibold text-[var(--text)]">{layer.label}</p>
                      <p className="text-[var(--text-muted)]">{layer.detail}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Layer Legend Footer distinguishing conceptual illustration from project architecture */}
              <div className="grid grid-cols-2 gap-1.5 border-t border-[var(--border)] bg-[var(--bg)]/75 px-4 py-3 sm:grid-cols-3">
                {AI_PROCESSOR_LAYERS.map((layer, idx) => (
                  <div
                    key={layer.id}
                    className={`rounded px-2 py-1 text-[11px] transition ${
                      idx === activeDomain.layerIndex
                        ? 'border border-[var(--accent)]/60 bg-[var(--bg-elev)] font-semibold text-[var(--accent)]'
                        : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {layer.label}
                  </div>
                ))}
              </div>
            </div>
            <p className="text-[11px] text-[var(--text-muted)]">
              Conceptual multi-layer AI pipeline visual — inspect exact project implementations inside
              Section 03 and System Architecture (Section 05).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
