'use client';

import React, { useState } from 'react';
import { Expand, Layers } from 'lucide-react';
import type { ProjectScreenshot } from '@/data/portfolio';
import { usePortfolioPrefs } from './ThemeProvider';

export function DeviceMockup3D({
  screenshots,
  projectTitle,
  onInspectImage,
}: {
  screenshots: readonly ProjectScreenshot[];
  projectTitle: string;
  onInspectImage: (shot: ProjectScreenshot) => void;
}) {
  const { reducedMotion } = usePortfolioPrefs();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const current = screenshots[selectedIdx] ?? screenshots[0];

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 6).toFixed(2)),
      ry: Number((px * 8).toFixed(2)),
    });
  };

  return (
    <div className="space-y-3">
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
        className="perspective-stage group relative"
      >
        {/* Holographic Projection Pedestal Shadow Ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-3 -bottom-3 top-4 rounded-xl border border-[var(--accent)]/25 bg-[var(--accent)]/5 transition-transform duration-300 group-hover:translate-y-1.5"
        />

        {/* Suspended Holographic Glass Frame */}
        <div
          style={{
            transform: reducedMotion
              ? 'none'
              : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            transition: 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className="holo-glass transform-style-3d relative overflow-hidden rounded-xl"
        >
          {/* Illuminated Top Corner Bezel Accent */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent"
          />

          <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg-elev)]/85 px-3.5 py-2 text-xs">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
              <span className="h-2 w-2 rounded-full bg-[var(--accent-blue)]" />
              <span className="h-2 w-2 rounded-full bg-[var(--accent-violet)]" />
            </div>
            <span className="truncate px-2 font-mono-code text-[11px] text-[var(--accent-ice)]">
              {current.tag} · {projectTitle}
            </span>
            <button
              type="button"
              onClick={() => onInspectImage(current)}
              aria-label={`Zoom preview of ${current.title}`}
              className="inline-flex items-center gap-1 rounded border border-[var(--border)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Expand className="h-3 w-3" aria-hidden="true" />
              Zoom
            </button>
          </div>

          <button
            type="button"
            onClick={() => onInspectImage(current)}
            className="block w-full cursor-zoom-in overflow-hidden bg-black/50 text-left focus:outline-none"
          >
            <img
              src={current.src}
              alt={`${projectTitle} interface: ${current.title}`}
              width={1280}
              height={720}
              loading="lazy"
              decoding="async"
              className="aspect-[16/9] w-full object-cover object-top transition duration-500 group-hover:scale-[1.015]"
            />
          </button>

          <div className="flex items-start justify-between gap-3 border-t border-[var(--border)] bg-[var(--bg-elev)]/90 px-4 py-2.5">
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-[var(--text)]">{current.title}</p>
              <p className="line-clamp-1 text-xs text-[var(--text-muted)]">{current.caption}</p>
            </div>
            <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
          </div>
        </div>
      </div>

      {screenshots.length > 1 && (
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label={`${projectTitle} views`}>
          {screenshots.map((shot, idx) => (
            <button
              key={shot.src}
              type="button"
              role="tab"
              aria-selected={idx === selectedIdx}
              onClick={() => setSelectedIdx(idx)}
              className={`rounded-full px-2.5 py-1 font-mono-code text-[11px] font-medium transition ${
                idx === selectedIdx
                  ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)]'
                  : 'border border-[var(--border)] bg-[var(--surface)]/80 text-[var(--text-secondary)] hover:text-[var(--text)]'
              }`}
            >
              {shot.tag}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
