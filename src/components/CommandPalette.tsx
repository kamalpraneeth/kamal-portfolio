'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Download, ExternalLink, Search, X } from 'lucide-react';
import { ARCHITECTURES, EXPERTISE_CATEGORIES, PORTFOLIO_PROFILE, PROJECTS } from '@/data/portfolio';

interface PaletteItem {
  id: string;
  group: string;
  label: string;
  meta: string;
  action: () => void;
  external?: boolean;
  download?: boolean;
}

export function CommandPalette({
  open,
  onClose,
  onSelectArch,
  onOpenResumeQuickView,
}: {
  open: boolean;
  onClose: () => void;
  onSelectArch: (id: string) => void;
  onOpenResumeQuickView: () => void;
}) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const items: PaletteItem[] = useMemo(() => {
    const list: PaletteItem[] = [
      {
        id: 'act-resume-dl',
        group: 'Quick Actions',
        label: 'Download Official Resume PDF',
        meta: PORTFOLIO_PROFILE.resumeFile,
        download: true,
        action: () => {
          const a = document.createElement('a');
          a.href = PORTFOLIO_PROFILE.resumeUrl;
          a.download = PORTFOLIO_PROFILE.resumeFile;
          a.click();
          onClose();
        },
      },
      {
        id: 'act-resume-qv',
        group: 'Quick Actions',
        label: 'Open Resume Quick View',
        meta: 'Inspect summary, education & experience',
        action: () => {
          onClose();
          onOpenResumeQuickView();
        },
      },
      {
        id: 'act-github',
        group: 'Profiles',
        label: 'Open GitHub Profile',
        meta: PORTFOLIO_PROFILE.github,
        external: true,
        action: () => {
          window.open(PORTFOLIO_PROFILE.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-linkedin',
        group: 'Profiles',
        label: 'Open LinkedIn Profile',
        meta: PORTFOLIO_PROFILE.linkedin,
        external: true,
        action: () => {
          window.open(PORTFOLIO_PROFILE.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    PROJECTS.forEach((p) => {
      list.push({
        id: `proj-${p.id}`,
        group: 'Projects',
        label: p.name,
        meta: `${p.badge} · ${p.tags.slice(0, 4).join(', ')}`,
        action: () => {
          onClose();
          document.getElementById(`project-${p.id}`)?.scrollIntoView({ behavior: 'smooth' });
        },
      });
    });

    ARCHITECTURES.forEach((a) => {
      list.push({
        id: `arch-${a.id}`,
        group: '3D Architectures',
        label: a.title,
        meta: a.flow,
        action: () => {
          onSelectArch(a.id);
          onClose();
        },
      });
    });

    EXPERTISE_CATEGORIES.forEach((e) => {
      list.push({
        id: `exp-${e.id}`,
        group: 'Expertise & Skills',
        label: e.title,
        meta: e.skills.join(', '),
        action: () => {
          onClose();
          document.getElementById('expertise')?.scrollIntoView({ behavior: 'smooth' });
        },
      });
    });

    PORTFOLIO_PROFILE.certifications.forEach((c) => {
      list.push({
        id: `cert-${c.id}`,
        group: 'Certifications',
        label: c.title,
        meta: `${c.issuer} · ${c.detail}`,
        action: () => {
          onClose();
          document.getElementById('certifications')?.scrollIntoView({ behavior: 'smooth' });
        },
      });
    });

    return list;
  }, [onClose, onOpenResumeQuickView, onSelectArch]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 12);
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.meta.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  const safeIndex = filtered.length ? activeIndex % filtered.length : 0;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[safeIndex]) {
        e.preventDefault();
        filtered[safeIndex].action();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, filtered, safeIndex, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette search"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 p-4 pt-20 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-solid)] shadow-2xl">
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3">
          <Search className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search projects, technologies (AWS, LangGraph, Power BI), or actions..."
            aria-label="Search portfolio commands"
            className="w-full bg-transparent text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search palette"
            className="rounded-lg p-1 text-[var(--text-muted)] hover:text-[var(--text)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <ul className="max-h-96 overflow-y-auto p-2" role="listbox">
          {filtered.length === 0 ? (
            <li className="p-6 text-center text-xs text-[var(--text-muted)]">
              No matching portfolio entries found.
            </li>
          ) : (
            filtered.map((item, idx) => (
              <li key={item.id} role="option" aria-selected={idx === safeIndex}>
                <button
                  type="button"
                  onClick={item.action}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                    idx === safeIndex
                      ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)]'
                      : 'text-[var(--text)] hover:bg-[var(--surface-hover)]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="truncate text-xs font-semibold">{item.label}</div>
                    <div
                      className={`truncate text-[11px] ${
                        idx === safeIndex ? 'opacity-80' : 'text-[var(--text-muted)]'
                      }`}
                    >
                      {item.group} · {item.meta}
                    </div>
                  </div>
                  {item.download ? (
                    <Download className="h-3.5 w-3.5 shrink-0" />
                  ) : item.external ? (
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                  )}
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
