'use client';

import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Box, Network, RotateCcw } from 'lucide-react';
import { ARCHITECTURES, type ArchitectureGraph } from '@/data/portfolio';
import { useWebGLSupport } from '@/lib/webgl';
import { usePortfolioPrefs } from './ThemeProvider';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

const ArchitectureScene3D = lazy(() => import('./ArchitectureScene3D'));

function Simplified2DDiagram({
  graph,
  selectedNodeId,
  onSelectNode,
}: {
  graph: ArchitectureGraph;
  selectedNodeId: string;
  onSelectNode: (id: string) => void;
}) {
  const nodeMap = new Map(graph.nodes.map((n) => [n.id, n]));

  return (
    <div className="flex h-full w-full items-center justify-center overflow-x-auto p-4">
      <svg
        viewBox="0 0 840 240"
        role="img"
        aria-label={`${graph.title} architecture schematic`}
        className="h-auto min-w-[640px] max-w-full"
      >
        {graph.edges.map(([fromId, toId]) => {
          const from = nodeMap.get(fromId);
          const to = nodeMap.get(toId);
          if (!from || !to) return null;
          const highlighted = fromId === selectedNodeId || toId === selectedNodeId;
          return (
            <line
              key={`${fromId}-${toId}`}
              x1={from.pos2d[0] + 72}
              y1={from.pos2d[1]}
              x2={to.pos2d[0]}
              y2={to.pos2d[1]}
              stroke={highlighted ? '#38bdf8' : 'var(--border-strong)'}
              strokeWidth={highlighted ? 2.4 : 1.3}
              strokeDasharray={highlighted ? undefined : '4 3'}
            />
          );
        })}

        {graph.nodes.map((node) => {
          const isSelected = node.id === selectedNodeId;
          const [x, y] = node.pos2d;
          return (
            <g
              key={node.id}
              onClick={() => onSelectNode(node.id)}
              className="cursor-pointer"
            >
              <rect
                x={x}
                y={y - 28}
                width={154}
                height={56}
                rx={8}
                fill="var(--surface-solid)"
                stroke={isSelected ? node.color : 'var(--border-strong)'}
                strokeWidth={isSelected ? 2.2 : 1.2}
              />
              <text
                x={x + 12}
                y={y - 6}
                fill="var(--text)"
                fontSize="11.5"
                fontWeight="700"
              >
                {node.label}
              </text>
              <text
                x={x + 12}
                y={y + 12}
                fill="var(--text-muted)"
                fontSize="10"
              >
                {node.sub}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function ArchitectureExplorer({
  selectedArchId,
  onSelectArchId,
}: {
  selectedArchId: string;
  onSelectArchId: (id: string) => void;
}) {
  const { theme, reducedMotion } = usePortfolioPrefs();
  const [viewMode, setViewMode] = useState<'3d' | '2d'>('3d');
  const [zoomResetSignal, setZoomResetSignal] = useState(0);
  const webglReady = useWebGLSupport();
  const [inViewport, setInViewport] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  const activeGraph =
    ARCHITECTURES.find((a) => a.id === selectedArchId) ?? ARCHITECTURES[0];
  const [selectedNodeId, setSelectedNodeId] = useState(activeGraph.nodes[0].id);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? false;
        setInViewport(visible);
        if (visible) setHasEntered(true);
      },
      { rootMargin: '220px 0px', threshold: 0.02 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const selectedNode =
    activeGraph.nodes.find((n) => n.id === selectedNodeId) ?? activeGraph.nodes[0];
  const effectiveNodeId = selectedNode.id;

  const render3D = viewMode === '3d' && webglReady && !reducedMotion && hasEntered;

  return (
    <section
      id="architecture"
      ref={sectionRef}
      aria-labelledby="architecture-heading"
      className="relative border-b border-[var(--border)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              Chapter 04 · Inside the Architecture
            </p>
            <h2
              id="architecture-heading"
              className="font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-5xl"
            >
              Interactive System Topologies &amp; Data Flow
            </h2>
            <p className="text-sm text-[var(--text-secondary)] sm:text-base">
              Click 3D service, database, AI model, or infrastructure nodes directly—or toggle to a
              clean 2D schematic view anytime.
            </p>
          </div>

          <div
            role="group"
            aria-label="Architecture visualization mode"
            className="inline-flex shrink-0 items-center border border-[var(--border-strong)] bg-[var(--surface-solid)] p-1"
          >
            <button
              type="button"
              onClick={() => setViewMode('3d')}
              aria-pressed={viewMode === '3d'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold transition ${
                viewMode === '3d'
                  ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text)]'
              }`}
            >
              <Box className="h-3.5 w-3.5" aria-hidden="true" />
              3D Topology
            </button>
            <button
              type="button"
              onClick={() => setViewMode('2d')}
              aria-pressed={viewMode === '2d'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold transition ${
                viewMode === '2d'
                  ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text)]'
              }`}
            >
              <Network className="h-3.5 w-3.5" aria-hidden="true" />
              2D Schematic
            </button>
          </div>
        </div>

        {/* Architecture View Tabs */}
        <div
          role="tablist"
          aria-label="Select system architecture"
          className="mt-8 flex flex-wrap gap-2"
        >
          {ARCHITECTURES.map((arch) => (
            <button
              key={arch.id}
              type="button"
              role="tab"
              aria-selected={arch.id === activeGraph.id}
              onClick={() => onSelectArchId(arch.id)}
              className={`px-4 py-2 font-mono-code text-xs font-semibold transition ${
                arch.id === activeGraph.id
                  ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)]'
                  : 'border border-[var(--border)] bg-[var(--surface)]/80 text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text)]'
              }`}
            >
              {arch.tabLabel}
            </button>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 border-t border-[var(--border-strong)] pt-6 lg:grid-cols-12">
          {/* 3D / 2D Canvas */}
          <div className="space-y-3 lg:col-span-8">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-bold text-[var(--text)] sm:text-xl">
                  {activeGraph.title}
                </h3>
                <p className="text-xs text-[var(--text-muted)]">{activeGraph.subtitle}</p>
              </div>
              {render3D && (
                <button
                  type="button"
                  onClick={() => setZoomResetSignal((s) => s + 1)}
                  className="inline-flex items-center gap-1.5 border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono-code text-[11px] text-[var(--text-secondary)] hover:text-[var(--text)]"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  Reset Camera
                </button>
              )}
            </div>

            {/* Node Type Legend */}
            <div className="flex flex-wrap items-center gap-4 font-mono-code text-[11px] text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rotate-45 bg-[#38bdf8]" aria-hidden="true" />
                Service / UI (Octahedron)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#34d399]" aria-hidden="true" />
                Database / Store (Cylinder)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 bg-[#818cf8]" aria-hidden="true" />
                AI / LLM Model (Icosahedron)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 bg-[#fb923c]" aria-hidden="true" />
                Infra / Governance (Hex Prism)
              </span>
            </div>

            <div className="h-[340px] w-full border border-[var(--border-strong)] bg-[var(--bg)]/85 sm:h-[400px]">
              <WebGLErrorBoundary
                fallback={
                  <Simplified2DDiagram
                    graph={activeGraph}
                    selectedNodeId={effectiveNodeId}
                    onSelectNode={setSelectedNodeId}
                  />
                }
              >
                {render3D ? (
                  <Suspense
                    fallback={
                      <Simplified2DDiagram
                        graph={activeGraph}
                        selectedNodeId={effectiveNodeId}
                        onSelectNode={setSelectedNodeId}
                      />
                    }
                  >
                    <ArchitectureScene3D
                      graph={activeGraph}
                      selectedNodeId={effectiveNodeId}
                      onSelectNode={setSelectedNodeId}
                      theme={theme}
                      active={inViewport && !reducedMotion}
                      zoomResetSignal={zoomResetSignal}
                    />
                  </Suspense>
                ) : (
                  <Simplified2DDiagram
                    graph={activeGraph}
                    selectedNodeId={effectiveNodeId}
                    onSelectNode={setSelectedNodeId}
                  />
                )}
              </WebGLErrorBoundary>
            </div>

            <p className="border-l-2 border-[var(--accent)] pl-3 font-mono-code text-[11px] text-[var(--text-secondary)]">
              Flow: {activeGraph.flow}
            </p>
          </div>

          {/* Right Node Details Panel */}
          <aside className="flex flex-col justify-between border-t border-[var(--border)] pt-4 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
            <div className="space-y-4">
              <div>
                <span className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--accent)]">
                  {selectedNode.layer}
                </span>
                <h4 className="mt-1 font-display text-2xl font-bold text-[var(--text)]">
                  {selectedNode.label}
                </h4>
                <p className="font-mono-code text-xs text-[var(--text-muted)]">{selectedNode.sub}</p>
              </div>

              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {selectedNode.desc}
              </p>

              <div>
                <p className="font-mono-code text-[11px] uppercase text-[var(--text-muted)]">
                  Verified Component Stack
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {selectedNode.tech.map((t) => (
                    <span
                      key={t}
                      className="border border-[var(--border)] bg-[var(--bg-elev)] px-2.5 py-1 font-mono-code text-[11px] text-[var(--text-secondary)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-[var(--border)] pt-4">
              <p className="mb-2.5 font-mono-code text-[11px] uppercase text-[var(--text-muted)]">
                Select Pipeline Component
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {activeGraph.nodes.map((node) => (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`truncate px-2.5 py-1.5 text-left font-mono-code text-[11px] font-medium transition ${
                      node.id === selectedNode.id
                        ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)]'
                        : 'border border-[var(--border)] bg-[var(--bg-elev)] text-[var(--text-secondary)] hover:text-[var(--text)]'
                    }`}
                  >
                    {node.label}
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
