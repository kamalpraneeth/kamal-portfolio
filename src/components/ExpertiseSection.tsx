'use client';

import React, { useState } from 'react';
import { EXPERTISE_CATEGORIES } from '@/data/portfolio';

export function ExpertiseSection() {
  const [selectedId, setSelectedId] = useState(EXPERTISE_CATEGORIES[0].id);
  const selected =
    EXPERTISE_CATEGORIES.find((e) => e.id === selectedId) ?? EXPERTISE_CATEGORIES[0];

  const related = EXPERTISE_CATEGORIES.filter((e) => e.id !== selected.id).slice(0, 4);

  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="relative border-b border-[var(--border)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3">
          <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
            Chapter 02 · Engineering Domains
          </p>
          <h2
            id="expertise-heading"
            className="font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-5xl"
          >
            Connected Systems Across Eight Engineering Disciplines
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Every technical capability links directly to shipped repositories and verified
            engineering artifacts—without arbitrary proficiency scores or decorative filler.
          </p>
        </div>

        {/* Two-Pane Editorial Domain Explorer + Spatial Conduit Diagram */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Interactive Domain Index */}
          <div
            role="tablist"
            aria-label="Engineering domains index"
            className="divide-y divide-[var(--border)] border-y border-[var(--border)] lg:col-span-5"
          >
            {EXPERTISE_CATEGORIES.map((cat) => {
              const isSelected = cat.id === selected.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(cat.id)}
                  className={`flex w-full items-center justify-between gap-4 py-3.5 text-left transition ${
                    isSelected
                      ? 'bg-[var(--surface)]/75 px-3 text-[var(--text)]'
                      : 'px-1 text-[var(--text-secondary)] hover:text-[var(--text)]'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span className="font-mono-code text-xs font-semibold text-[var(--accent)]">
                      {cat.code}
                    </span>
                    <span className="font-display text-sm font-bold sm:text-base">
                      {cat.title}
                    </span>
                  </div>
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{
                      backgroundColor: isSelected ? cat.color : 'var(--border-strong)',
                    }}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right Spatial Relationship Map & Proof */}
          <div className="space-y-6 lg:col-span-7">
            <div className="border-t border-[var(--border-strong)] bg-[var(--surface)]/80 p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-code text-xs uppercase tracking-wider text-[var(--accent)]">
                  Domain {selected.code} · Active Focus
                </span>
                <span className="font-mono-code text-xs text-[var(--text-muted)]">
                  Applied across {selected.projects.length} project
                  {selected.projects.length > 1 ? 's' : ''}
                </span>
              </div>

              <h3 className="mt-2 font-display text-2xl font-bold text-[var(--text)] sm:text-3xl">
                {selected.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {selected.summary}
              </p>

              {/* Spatial SVG Conduit Visualization */}
              <div className="my-6 overflow-hidden border-y border-[var(--border)] py-3">
                <svg
                  viewBox="0 0 680 185"
                  role="img"
                  aria-label={`${selected.title} relationships to capabilities and projects`}
                  className="h-auto w-full"
                >
                  {/* Project targets (Right) */}
                  {selected.projects.slice(0, 4).map((proj, idx) => {
                    const y = 30 + idx * 42;
                    return (
                      <g key={proj}>
                        <path
                          d={`M 340 92 C 430 92, 445 ${y}, 500 ${y}`}
                          fill="none"
                          stroke={selected.color}
                          strokeOpacity="0.45"
                          strokeWidth="1.5"
                        />
                        <rect
                          x={492}
                          y={y - 14}
                          width={180}
                          height={28}
                          rx={6}
                          fill="var(--bg-elev)"
                          stroke="var(--border-strong)"
                        />
                        <text
                          x={582}
                          y={y + 4}
                          textAnchor="middle"
                          fill="var(--text)"
                          fontSize="10.5"
                          fontWeight="600"
                        >
                          {proj === 'AI Customer Support Platform'
                            ? 'AI Support Platform'
                            : proj.slice(0, 26)}
                        </text>
                      </g>
                    );
                  })}

                  {/* Connected peer domains (Left) */}
                  {related.map((rel, idx) => {
                    const y = 26 + idx * 44;
                    return (
                      <g
                        key={rel.id}
                        onClick={() => setSelectedId(rel.id)}
                        className="cursor-pointer"
                      >
                        <path
                          d={`M 176 ${y} C 225 ${y}, 235 92, 276 92`}
                          fill="none"
                          stroke="var(--border-strong)"
                          strokeDasharray="3 3"
                          strokeWidth="1.2"
                        />
                        <rect
                          x={8}
                          y={y - 14}
                          width={168}
                          height={28}
                          rx={6}
                          fill="var(--bg-elev)"
                          stroke="var(--border)"
                        />
                        <text
                          x={92}
                          y={y + 4}
                          textAnchor="middle"
                          fill="var(--text-secondary)"
                          fontSize="10.5"
                          fontWeight="500"
                        >
                          {rel.shortTitle}
                        </text>
                      </g>
                    );
                  })}

                  {/* Central Active Domain Node */}
                  <rect
                    x={252}
                    y={66}
                    width={136}
                    height={52}
                    rx={10}
                    fill="var(--surface-solid)"
                    stroke={selected.color}
                    strokeWidth="2"
                  />
                  <text
                    x={320}
                    y={96}
                    textAnchor="middle"
                    fill="var(--text)"
                    fontSize="11.5"
                    fontWeight="700"
                  >
                    {selected.shortTitle}
                  </text>
                </svg>
              </div>

              {/* Verified Proof & Technologies */}
              <div className="space-y-4">
                <div>
                  <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Repository Evidence
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                    {selected.proof}
                  </p>
                </div>

                <div>
                  <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Verified Stack
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {selected.skills.map((skill) => (
                      <span
                        key={skill}
                        className="border border-[var(--border)] bg-[var(--bg-elev)] px-2.5 py-1 font-mono-code text-[11px] text-[var(--text)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
