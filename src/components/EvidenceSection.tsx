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
      className="relative border-b border-[var(--border)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            Destination 05 · Engineering Evidence
          </p>
          <h2
            id="evidence-heading"
            className="font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-5xl"
          >
            Audited Benchmarks, Test Coverage &amp; Cloud Provenance
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Every test count, benchmark score, and infrastructure claim includes its exact source
            file and evaluation scope—distinguishing ephemeral AWS verification from free-tier live
            deployments.
          </p>
        </div>

        <div className="mt-12 divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {ENGINEERING_EVIDENCE.map((ev) => (
            <article
              key={ev.id}
              className="grid grid-cols-1 items-start gap-6 py-8 lg:grid-cols-12"
            >
              <div className="space-y-2 lg:col-span-4">
                <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-wider text-[var(--accent)]">
                  <CheckCircle2
                    className="h-4 w-4 text-emerald-700 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  {ev.category}
                </div>
                <h3 className="font-display text-2xl font-bold text-[var(--text)]">
                  {ev.headline}
                </h3>
              </div>

              <div className="space-y-3 lg:col-span-5">
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {ev.detail}
                </p>
                <div className="space-y-1 border-l-2 border-[var(--border-strong)] pl-3 font-mono-code text-[11px] text-[var(--text-muted)]">
                  <div>Source: {ev.source}</div>
                  <div>Scope: {ev.sampleScope}</div>
                </div>
              </div>

              <div className="flex flex-col items-start gap-3 lg:col-span-3 lg:items-end">
                <div className="flex flex-wrap gap-1.5 lg:justify-end">
                  {ev.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[var(--border)] bg-[var(--surface)]/80 px-2 py-0.5 font-mono-code text-[10px] text-[var(--text-secondary)]"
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
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/80 px-3.5 py-1.5 text-xs font-semibold text-[var(--accent)] transition hover:border-[var(--accent)]"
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
