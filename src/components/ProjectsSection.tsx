'use client';

import React, { Suspense, lazy, useState } from 'react';
import {
  BookOpenCheck,
  ExternalLink,
  FileCode2,
  FolderGit2,
  Layers3,
} from 'lucide-react';
import {
  PROJECTS,
  type PortfolioProject,
  type ProjectScreenshot,
} from '@/data/portfolio';
import { DeviceMockup3D } from './DeviceMockup3D';

const CaseStudyModal = lazy(() =>
  import('./CaseStudyModal').then((m) => ({ default: m.CaseStudyModal }))
);

export function ProjectsSection({
  onInspectArchitecture,
  onOpenLightbox,
}: {
  onInspectArchitecture: (archId: string) => void;
  onOpenLightbox: (shot: ProjectScreenshot, projectName: string) => void;
}) {
  const [selectedProjectId, setSelectedProjectId] = useState(PROJECTS[0].id);
  const [activeCaseStudy, setActiveCaseStudy] = useState<PortfolioProject | null>(null);

  const handleProjectSelect = (id: string) => {
    setSelectedProjectId(id);
    const el = document.getElementById(`project-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative border-b border-[var(--border)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
            Selected Work
          </p>
          <h2
            id="projects-heading"
            className="font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-5xl"
          >
            Five Engineered Platforms &amp; Systems
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Select any system below to explore its real application screenshots, architecture,
            live deployment, source repository, and complete engineering case study.
          </p>
        </div>

        {/* Interactive Exhibition System Index Strip */}
        <div
          role="tablist"
          aria-label="Jump to engineered system"
          className="mt-10 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5"
        >
          {PROJECTS.map((p, idx) => {
            const isSelected = p.id === selectedProjectId;
            return (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleProjectSelect(p.id)}
                className={`group flex flex-col justify-between rounded-xl border p-3.5 text-left transition ${
                  isSelected
                    ? 'border-[var(--accent)] bg-[var(--surface-solid)] shadow-lg'
                    : 'border-[var(--border)] bg-[var(--surface)]/65 hover:border-[var(--border-strong)] hover:bg-[var(--surface)]'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="font-mono-code text-[11px] font-semibold text-[var(--text-muted)]">
                    0{idx + 1}
                  </span>
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: p.exhibition.accent }}
                    aria-hidden="true"
                  />
                </div>
                <span className="mt-2 font-display text-sm font-bold text-[var(--text)]">
                  {p.shortName}
                </span>
                <span className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                  {p.exhibition.disciplineLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Full-Width Spatial Exhibitions for All Five Systems */}
        <div className="mt-12 divide-y divide-[var(--border)] border-t border-[var(--border)]">
          {PROJECTS.map((project, index) => {
            const isFlagship = project.tier === 'flagship';
            const reverseDesktop = index % 2 === 1;
            const isHighlighted = project.id === selectedProjectId;

            return (
              <article
                key={project.id}
                id={`project-${project.id}`}
                className={`py-14 transition sm:py-20 ${
                  isHighlighted ? 'scroll-mt-24' : ''
                }`}
              >
                <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
                  {/* Narrative & Telemetry Column */}
                  <div
                    className={`space-y-5 ${
                      isFlagship ? 'lg:col-span-5' : 'lg:col-span-6'
                    } ${reverseDesktop ? 'lg:order-2' : ''}`}
                  >
                    <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: project.exhibition.accent }}
                        aria-hidden="true"
                      />
                      <span className="text-[var(--accent)]">
                        {project.exhibition.disciplineLabel}
                      </span>
                      <span aria-hidden="true" className="text-[var(--border-strong)]">
                        ·
                      </span>
                      <span className="text-[var(--text-secondary)]">{project.badge}</span>
                    </div>

                    <div>
                      <h3
                        className={`font-display font-bold tracking-tight text-[var(--text)] ${
                          isFlagship ? 'text-2xl sm:text-4xl' : 'text-2xl sm:text-3xl'
                        }`}
                      >
                        {project.name}
                      </h3>
                      <p className="mt-2 text-xs font-medium leading-relaxed text-[var(--accent)]">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                      {project.summary}
                    </p>

                    <div className="grid grid-cols-1 gap-5 border-y border-[var(--border)] py-4 sm:grid-cols-2">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                          Problem Addressed
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {project.problem}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                          Engineered Solution
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {project.solution}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          title={m.context}
                          className="border-l-2 border-[var(--border-strong)] pl-3"
                        >
                          <div className="font-display text-lg font-bold text-[var(--text)] tabular-nums">
                            {m.value}
                          </div>
                          <div className="text-[11px] font-medium text-[var(--text-muted)]">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    <ul className="flex flex-wrap gap-1.5" aria-label={`${project.shortName} stack`}>
                      {project.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[var(--btn-primary-bg)] px-4 py-2 text-xs font-semibold text-[var(--btn-primary-fg)] transition hover:opacity-90"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        Live Demo
                      </a>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/80 px-4 py-2 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
                      >
                        <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                        GitHub
                      </a>
                      <button
                        type="button"
                        onClick={() => setActiveCaseStudy(project)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/70 px-4 py-2 text-xs font-semibold text-[var(--text-secondary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        <BookOpenCheck className="h-3.5 w-3.5" aria-hidden="true" />
                        Case Study
                      </button>
                      <button
                        type="button"
                        onClick={() => onInspectArchitecture(project.architectureKey)}
                        className="inline-flex items-center gap-1.5 px-2 py-2 text-xs font-semibold text-[var(--text-muted)] transition hover:text-[var(--accent)]"
                      >
                        <Layers3 className="h-3.5 w-3.5" aria-hidden="true" />
                        Architecture
                      </button>
                      {project.apiDocsUrl && (
                        <a
                          href={project.apiDocsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-2 py-2 text-xs font-semibold text-[var(--text-muted)] transition hover:text-[var(--accent)]"
                        >
                          <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
                          API Docs
                        </a>
                      )}
                    </div>
                    <p className="text-[11px] leading-relaxed text-[var(--text-muted)]">
                      {project.liveDemoNote}
                    </p>
                  </div>

                  {/* Interactive 3D Exhibition Device Stage */}
                  <div
                    className={`${isFlagship ? 'lg:col-span-7' : 'lg:col-span-6'} ${
                      reverseDesktop ? 'lg:order-1' : ''
                    }`}
                  >
                    <DeviceMockup3D
                      screenshots={project.screenshots}
                      projectTitle={project.shortName}
                      onInspectImage={(shot) => onOpenLightbox(shot, project.name)}
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {activeCaseStudy && (
        <Suspense fallback={null}>
          <CaseStudyModal
            project={activeCaseStudy}
            onClose={() => setActiveCaseStudy(null)}
            onOpenArchitecture={(archKey) => {
              setActiveCaseStudy(null);
              onInspectArchitecture(archKey);
            }}
          />
        </Suspense>
      )}
    </section>
  );
}
