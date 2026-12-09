'use client';

import React from 'react';
import { CheckCircle2, Expand } from 'lucide-react';
import { ENGINEERING_EVIDENCE, type ProjectScreenshot } from '@/data/portfolio';

export function EvidenceSection({
  onInspectProof,
}: {
  onInspectProof: (shot: ProjectScreenshot, context: string) => void;
}) {
  return (
    <section
      id="evidence"
      aria-labelledby="evidence-heading"
      className="border-b border-[var(--border)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-2">
          <p className="font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
            Engineering Proof &amp; Scope Transparency
          </p>
          <h2
            id="evidence-heading"
            className="font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl"
          >
            Engineering Evidence Center
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Every test count, coverage figure, benchmark metric, and infrastructure check is tied to
            a verifiable repository artifact and explicitly labeled with its evaluation scope.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ENGINEERING_EVIDENCE.map((ev) => (
            <article
              key={ev.id}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-code text-xs uppercase tracking-wider text-[var(--accent)]">
                    {ev.category}
                  </span>
                  <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                </div>

                <h3 className="font-display text-xl font-bold text-[var(--text)]">
                  {ev.headline}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                  {ev.detail}
                </p>

                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elev)] p-3 text-[11px] text-[var(--text-muted)]">
                  <div>
                    <strong className="text-[var(--text-secondary)]">Source:</strong> {ev.source}
                  </div>
                  <div className="mt-0.5">
                    <strong className="text-[var(--text-secondary)]">Scope:</strong> {ev.sampleScope}
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {ev.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[var(--border)] bg-[var(--bg-elev)] px-2 py-0.5 font-mono-code text-[10px] text-[var(--text-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {ev.proofImg && (
                  <button
                    type="button"
                    onClick={() =>
                      onInspectProof(
                        {
                          src: ev.proofImg!,
                          title: ev.headline,
                          caption: `${ev.source} — ${ev.sampleScope}`,
                          tag: ev.category,
                        },
                        ev.category
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] px-3 py-1.5 text-xs font-semibold text-[var(--accent)] transition hover:border-[var(--accent)]"
                  >
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                    {ev.proofLabel || 'Inspect Evidence'}
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
