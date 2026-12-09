'use client';

import React, { Suspense, lazy, useEffect, useState } from 'react';
import {
  Box,
  Layers,
  Maximize2,
  Minimize2,
  Network,
  Pause,
  Play,
  RotateCcw,
  Workflow,
} from 'lucide-react';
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
              stroke={highlighted ? '#00e5ff' : 'var(--border-strong)'}
              strokeWidth={highlighted ? 2.4 : 1.3}
              strokeDasharray={highlighted ? undefined : '4 3'}
            />
          );
        })}

        {graph.nodes.map((node) => {
          const isSelected = node.id === selectedNodeId;
          const [x, y] = node.pos2d;
          return (
            <g key={node.id} onClick={() => onSelectNode(node.id)} className="cursor-pointer">
              <rect
                x={x}
                y={y - 28}
                width={154}
                height={56}
                rx={8}
                fill="var(--bg-elev)"
                stroke={isSelected ? '#00e5ff' : 'var(--border-strong)'}
                strokeWidth={isSelected ? 2.2 : 1.2}
              />
              <text x={x + 12} y={y - 6} fill="var(--text)" fontSize="11.5" fontWeight="700">
                {node.label}
              </text>
              <text x={x + 12} y={y + 12} fill="var(--text-muted)" fontSize="10">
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
  const webglReady = useWebGLSupport();
  const [viewMode, setViewMode] = useState<'3d' | '2d'>('3d');
  const [exploded, setExploded] = useState(true);
  const [paused, setPaused] = useState(false);
  const [followingFlow, setFollowingFlow] = useState(false);
  const [zoomResetSignal, setZoomResetSignal] = useState(0);

  const activeGraph =
    ARCHITECTURES.find((a) => a.id === selectedArchId) ?? ARCHITECTURES[0];

  const [selectedNodeId, setSelectedNodeId] = useState(activeGraph.nodes[0].id);

  const activeNode =
    activeGraph.nodes.find((n) => n.id === selectedNodeId) ?? activeGraph.nodes[0];
  const resolvedNodeId = activeNode.id;

  // "Follow Data Flow" mode steps focus sequentially through pipeline components
  useEffect(() => {
    if (!followingFlow || paused) return;
    const id = window.setInterval(() => {
      setSelectedNodeId((prev) => {
        const idx = activeGraph.nodes.findIndex((n) => n.id === prev);
        const nextIdx = (idx + 1) % activeGraph.nodes.length;
        return activeGraph.nodes[nextIdx].id;
      });
    }, 1500);
    return () => window.clearInterval(id);
  }, [followingFlow, paused, activeGraph]);

  const show3D = viewMode === '3d' && webglReady && !reducedMotion;

  return (
    <section
      id="architecture"
      aria-labelledby="architecture-heading"
      className="relative border-b border-[var(--border)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl space-y-3">
          <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            Environment 05 · Holographic System Architecture Laboratory
          </p>
          <h2
            id="architecture-heading"
            className="font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-5xl"
          >
            Exploded 3D Systems &amp; Data Flow Topologies
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Inspect the multi-tier holographic platforms across all 5 projects. Explode or
            reassemble layers, trace end-to-end data pulses, or switch to a 2D schematic anytime.
          </p>
        </div>

        {/* Architecture Tabs */}
        <div
          role="tablist"
          aria-label="System architectures"
          className="mt-10 flex flex-wrap gap-2 border-b border-[var(--border)] pb-4"
        >
          {ARCHITECTURES.map((arch) => {
            const isSelected = arch.id === activeGraph.id;
            return (
              <button
                key={arch.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setFollowingFlow(false);
                  onSelectArchId(arch.id);
                }}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  isSelected
                    ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)]'
                    : 'border border-[var(--border)] bg-[var(--surface)]/80 text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text)]'
                }`}
              >
                {arch.tabLabel}
              </button>
            );
          })}
        </div>

        <div className="holo-glass mt-8 overflow-hidden rounded-2xl">
          {/* Interactive Control Bar (All 6 Requested Controls §27) */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] px-5 py-4">
            <div className="min-w-0">
              <h3 className="font-display text-lg font-bold text-[var(--text)]">
                {activeGraph.title}
              </h3>
              <p className="mt-0.5 text-xs text-[var(--text-muted)]">{activeGraph.subtitle}</p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {show3D && (
                <>
                  <button
                    type="button"
                    onClick={() => setExploded((v) => !v)}
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg)]/75 px-3 py-1.5 text-[11px] font-semibold text-[var(--accent)] hover:border-[var(--accent)]"
                  >
                    {exploded ? (
                      <>
                        <Minimize2 className="h-3 w-3" aria-hidden="true" />
                        Reassemble Architecture
                      </>
                    ) : (
                      <>
                        <Maximize2 className="h-3 w-3" aria-hidden="true" />
                        Explode Architecture
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setFollowingFlow((v) => !v)}
                    aria-pressed={followingFlow}
                    className={`inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition ${
                      followingFlow
                        ? 'border-[var(--accent)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)]'
                        : 'border-[var(--border)] bg-[var(--bg)]/75 text-[var(--text-secondary)] hover:text-[var(--text)]'
                    }`}
                  >
                    <Workflow className="h-3 w-3" aria-hidden="true" />
                    Follow Data Flow
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaused((v) => !v)}
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg)]/75 px-3 py-1.5 text-[11px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text)]"
                  >
                    {paused ? (
                      <>
                        <Play className="h-3 w-3" aria-hidden="true" />
                        Resume
                      </>
                    ) : (
                      <>
                        <Pause className="h-3 w-3" aria-hidden="true" />
                        Pause Animation
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setZoomResetSignal((n) => n + 1)}
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg)]/75 px-3 py-1.5 text-[11px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text)]"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    Reset Camera
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => setViewMode((m) => (m === '3d' ? '2d' : '3d'))}
                className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg)]/75 px-3 py-1.5 text-[11px] font-semibold text-[var(--text)] hover:border-[var(--accent)]"
              >
                {show3D ? (
                  <>
                    <Network className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
                    Switch to 2D Diagram
                  </>
                ) : (
                  <>
                    <Box className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
                    Switch to 3D Exploded View
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Viewport */}
            <div className="relative min-h-[360px] bg-[var(--bg)]/60 lg:col-span-8">
              {show3D ? (
                <WebGLErrorBoundary
                  fallback={
                    <Simplified2DDiagram
                      graph={activeGraph}
                      selectedNodeId={resolvedNodeId}
                      onSelectNode={setSelectedNodeId}
                    />
                  }
                >
                  <Suspense
                    fallback={
                      <Simplified2DDiagram
                        graph={activeGraph}
                        selectedNodeId={resolvedNodeId}
                        onSelectNode={setSelectedNodeId}
                      />
                    }
                  >
                    <ArchitectureScene3D
                      graph={activeGraph}
                      selectedNodeId={resolvedNodeId}
                      onSelectNode={setSelectedNodeId}
                      theme={theme}
                      active={true}
                      exploded={exploded}
                      paused={paused}
                      zoomResetSignal={zoomResetSignal}
                    />
                  </Suspense>
                </WebGLErrorBoundary>
              ) : (
                <Simplified2DDiagram
                  graph={activeGraph}
                  selectedNodeId={resolvedNodeId}
                  onSelectNode={setSelectedNodeId}
                />
              )}

              {/* Geometry Type Legend */}
              <div className="flex flex-wrap items-center gap-4 border-t border-[var(--border)] bg-[var(--bg-elev)]/80 px-4 py-2 font-mono-code text-[10px] text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1">
                  <Layers className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
                  Cylinders: Databases · Prisms: APIs/UI · Wafers: AI Models · Hexagons: Cloud Infra
                </span>
              </div>
            </div>

            {/* Selected Node Component Inspector */}
            <div className="flex flex-col justify-between border-t border-[var(--border)] bg-[var(--bg-elev)]/80 p-6 lg:col-span-4 lg:border-l lg:border-t-0">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                    {activeNode.layer}
                  </span>
                  <span className="text-[11px] text-[var(--text-muted)]">
                    {activeGraph.nodes.length} modules
                  </span>
                </div>

                <div>
                  <h4 className="font-display text-xl font-bold text-[var(--text)]">
                    {activeNode.label}
                  </h4>
                  <p className="text-xs font-medium text-[var(--accent-ice)]">{activeNode.sub}</p>
                </div>

                <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                  {activeNode.desc}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {activeNode.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[var(--border)] bg-[var(--bg)]/60 px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 space-y-2 border-t border-[var(--border)] pt-4">
                <p className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  Select Component Module
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {activeGraph.nodes.map((node) => (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => {
                        setFollowingFlow(false);
                        setSelectedNodeId(node.id);
                      }}
                      className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                        node.id === activeNode.id
                          ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)]'
                          : 'border border-[var(--border)] bg-[var(--bg)]/60 text-[var(--text-secondary)] hover:text-[var(--text)]'
                      }`}
                    >
                      {node.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
