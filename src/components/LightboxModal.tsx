'use client';

import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import type { ProjectScreenshot } from '@/data/portfolio';

export function LightboxModal({
  shot,
  context,
  onClose,
}: {
  shot: ProjectScreenshot | null;
  context: string;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!shot) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [shot, onClose]);

  if (!shot) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0e1118] p-4 text-white shadow-2xl sm:p-6">
        <div className="mb-3 flex items-start justify-between gap-4">
          <div>
            <span className="font-mono-code text-[11px] uppercase tracking-wider text-sky-400">
              {context} · {shot.tag}
            </span>
            <h3 id="lightbox-title" className="font-display text-lg font-bold">
              {shot.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className="rounded-lg border border-white/15 bg-white/5 p-2 text-slate-300 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <img
          src={shot.src}
          alt={shot.title}
          className="max-h-[72vh] w-full rounded-xl border border-white/10 bg-black object-contain"
        />
        <p className="mt-3 text-xs text-slate-300">{shot.caption}</p>
      </div>
    </div>
  );
}
