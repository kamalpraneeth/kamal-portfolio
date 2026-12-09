'use client';

import React, { useState } from 'react';
import { Grid, Network } from 'lucide-react';
import { SKILL_NETWORK_DOMAINS } from '@/data/portfolio';

export function ExpertiseSection() {
  const [selectedId, setSelectedId] = useState(SKILL_NETWORK_DOMAINS[0].id);
  const [viewMode, setViewMode] = useState<'network' | 'matrix'>('network');

  const selected =
    SKILL_NETWORK_DOMAINS.find((d) => d.id === selectedId) ?? SKILL_NETWORK_DOMAINS[0];

  const centerX = 340;
  const centerY = 175;
  const radiusX = 235;
  const radiusY = 128;

  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="relative border-b border-[var(--border)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              Environment 04 · Spatial Technical Knowledge Network
            </p>
            <h2
              id="expertise-heading"
              className="font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-5xl"
            >
              Connected Engineering Capabilities
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Select a domain node to illuminate its connected technologies and verified project
              applications—strictly audited against shipped repositories and official credentials.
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
                Switch to Knowledge Network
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
            {/* Radial Holographic Knowledge Graph Frame (Reference Image 3 Top) */}
            <div className="holo-glass relative overflow-hidden rounded-2xl p-4 sm:p-6 lg:col-span-7">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-3 font-mono-code text-[11px] text-[var(--accent)]">
                <span>KNOWLEDGE_NETWORK // 9 VERIFIED DOMAINS</span>
                <span>{selected.skills.length} TECHNOLOGIES LINKED</span>
              </div>

              <svg
                viewBox="0 0 680 350"
                aria-hidden="true"
                className="mt-3 h-auto w-full select-none"
              >
                <defs>
                  <radialGradient id="holoNodeGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.32" />
                    <stop offset="100%" stopColor="#00e5ff" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Central Glow */}
                <circle cx={centerX} cy={centerY} r={120} fill="url(#holoNodeGlow)" />

                {/* Radial Branch Conduits */}
                {SKILL_NETWORK_DOMAINS.map((dom, idx) => {
                  const angle = (idx / SKILL_NETWORK_DOMAINS.length) * Math.PI * 2 - Math.PI / 2;
                  const nx = centerX + Math.cos(angle) * radiusX;
                  const ny = centerY + Math.sin(angle) * radiusY;
                  const isActive = dom.id === selected.id;
                  return (
                    <g key={dom.id}>
                      <line
                        x1={centerX}
                        y1={centerY}
                        x2={nx}
                        y2={ny}
                        stroke={isActive ? dom.color : 'rgba(0, 229, 255, 0.22)'}
                        strokeWidth={isActive ? 2.6 : 1.2}
                        strokeDasharray={isActive ? undefined : '4 4'}
                      />
                    </g>
                  );
                })}

                {/* Central BKP Core Node */}
                <circle
                  cx={centerX}
                  cy={centerY}
                  r={38}
                  fill="var(--bg-elev)"
                  stroke="var(--accent)"
                  strokeWidth="2"
                />
                <text
                  x={centerX}
                  y={centerY - 3}
                  fill="var(--accent)"
                  fontSize="12"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  BKP
                </text>
                <text
                  x={centerX}
                  y={centerY + 13}
                  fill="var(--text-secondary)"
                  fontSize="9.5"
                  textAnchor="middle"
                >
                  CORE
                </text>

                {/* Domain Outer Branch Nodes */}
                {SKILL_NETWORK_DOMAINS.map((dom, idx) => {
                  const angle = (idx / SKILL_NETWORK_DOMAINS.length) * Math.PI * 2 - Math.PI / 2;
                  const nx = centerX + Math.cos(angle) * radiusX;
                  const ny = centerY + Math.sin(angle) * radiusY;
                  const isActive = dom.id === selected.id;
                  return (
                    <g
                      key={dom.id}
                      onClick={() => setSelectedId(dom.id)}
                      className="cursor-pointer"
                    >
                      <rect
                        x={nx - 68}
                        y={ny - 20}
                        width={136}
                        height={40}
                        rx={8}
                        fill={isActive ? 'var(--bg-elev)' : 'var(--surface-solid)'}
                        stroke={isActive ? dom.color : 'rgba(0, 229, 255, 0.3)'}
                        strokeWidth={isActive ? 2.4 : 1.2}
                      />
                      <text
                        x={nx}
                        y={ny + 4}
                        fill="var(--text)"
                        fontSize="10.5"
                        fontWeight={isActive ? '700' : '600'}
                        textAnchor="middle"
                      >
                        {dom.name.length > 19 ? `${dom.name.slice(0, 17)}..` : dom.name}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Accessible Strip Selector for Touch & Keyboard Navigation */}
              <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-3">
                {SKILL_NETWORK_DOMAINS.map((dom) => {
                  const isActive = dom.id === selected.id;
                  return (
                    <button
                      key={dom.id}
                      type="button"
                      onClick={() => setSelectedId(dom.id)}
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

            {/* Active Holographic Domain Inspector */}
            <div className="holo-glass rounded-2xl p-6 sm:p-7 lg:col-span-5">
              <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-wider text-[var(--accent)]">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: selected.color }}
                  aria-hidden="true"
                />
                Illuminated Knowledge Cluster
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-[var(--text)]">
                {selected.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {selected.summary}
              </p>

              <div className="mt-5">
                <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Verified Resume &amp; Repo Technologies
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selected.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg)]/70 px-3 py-1 text-xs font-semibold text-[var(--text)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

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
