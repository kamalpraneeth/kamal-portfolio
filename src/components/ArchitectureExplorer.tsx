'use client';

import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Box, Network } from 'lucide-react';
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
    <div className="flex h-full w-full items-center justify-center overflow-x-auto p-3">
      <svg
        viewBox="0 0 840 240"
        role="img"
        aria-label={`${graph.title} architecture diagram`}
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
                width={152}
                height={56}
                rx={12}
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
      { rootMargin: '240px 0px', threshold: 0.02 }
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
      className="border-b border-[var(--border)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
              Interactive System Architecture
            </p>
            <h2
              id="architecture-heading"
              className="font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl"
            >
              Inspect Data Flows, Boundaries &amp; Cloud Topologies
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Explore spatial 3D component graphs with drag/orbit controls or switch instantaneously
              to a simplified 2D diagram. Every node reflects verified repository code.
            </p>
          </div>

          <div
            role="group"
            aria-label="Architecture visualization mode"
            className="inline-flex shrink-0 items-center rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-1"
          >
            <button
              type="button"
              onClick={() => setViewMode('3d')}
              aria-pressed={viewMode === '3d'}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                viewMode === '3d'
                  ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text)]'
              }`}
            >
              <Box className="h-3.5 w-3.5" aria-hidden="true" />
              3D Spatial
            </button>
            <button
              type="button"
              onClick={() => setViewMode('2d')}
              aria-pressed={viewMode === '2d'}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                viewMode === '2d'
                  ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text)]'
              }`}
            >
              <Network className="h-3.5 w-3.5" aria-hidden="true" />
              2D Diagram
            </button>
          </div>
        </div>

        {/* Architecture System Selector */}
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
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                arch.id === activeGraph.id
                  ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)]'
                  : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text)]'
              }`}
            >
              {arch.tabLabel}
            </button>
          ))}
        </div>

        {/* Main Interactive Panel */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-4 lg:col-span-8">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
              <div>
                <h3 className="font-display text-base font-bold text-[var(--text)] sm:text-lg">
                  {activeGraph.title}
                </h3>
                <p className="text-xs text-[var(--text-muted)]">{activeGraph.subtitle}</p>
              </div>
              <span className="rounded border border-[var(--border)] px-2 py-0.5 font-mono-code text-[11px] text-[var(--accent)]">
                {render3D ? 'Drag to Orbit · Click Node' : '2D Interactive View'}
              </span>
            </div>

            <div className="h-[320px] w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] sm:h-[380px]">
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

            <p className="mt-3 rounded-lg border border-[var(--border)] bg-[var(--bg-elev)] px-3 py-2 font-mono-code text-[11px] text-[var(--text-secondary)]">
              Flow: {activeGraph.flow}
            </p>
          </div>

          {/* Node Inspector & Keyboard Component List */}
          <aside className="flex flex-col justify-between rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-5 lg:col-span-4">
            <div className="space-y-4">
              <div>
                <span className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--accent)]">
                  {selectedNode.layer} Node
                </span>
                <h4 className="mt-1 font-display text-xl font-bold text-[var(--text)]">
                  {selectedNode.label}
                </h4>
                <p className="text-xs font-medium text-[var(--text-muted)]">{selectedNode.sub}</p>
              </div>

              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {selectedNode.desc}
              </p>

              <div>
                <p className="font-mono-code text-[11px] uppercase text-[var(--text-muted)]">
                  Verified Technologies
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {selectedNode.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-[var(--border)] bg-[var(--bg-elev)] px-2.5 py-1 font-mono-code text-[11px] text-[var(--text-secondary)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-[var(--border)] pt-4">
              <p className="mb-2 font-mono-code text-[11px] uppercase text-[var(--text-muted)]">
                Pipeline Nodes
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {activeGraph.nodes.map((node) => (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`truncate rounded-lg px-2.5 py-1.5 text-left text-xs font-medium transition ${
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
