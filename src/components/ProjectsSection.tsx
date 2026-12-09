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
  const [activeCaseStudy, setActiveCaseStudy] = useState<PortfolioProject | null>(null);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative border-b border-[var(--border)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3">
          <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
            Chapter 03 · Selected Engineering Work
          </p>
          <h2
            id="projects-heading"
            className="font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-5xl"
          >
            Five Interactive Product &amp; System Exhibitions
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Every system below is an independent Personal Project presented with authentic
            interface captures, verified repository benchmarks, live deployments, and deep-dive
            architecture case studies.
          </p>
        </div>

        {/* Full-Width Spatial Exhibitions Separated by Hairline Architectural Rules */}
        <div className="mt-14 divide-y divide-[var(--border)] border-t border-[var(--border)]">
          {PROJECTS.map((project, index) => {
            const isFlagship = project.tier === 'flagship';
            const reverseDesktop = index % 2 === 1;

            return (
              <article
                key={project.id}
                id={`project-${project.id}`}
                className="py-14 sm:py-20"
              >
                <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
                  {/* Narrative & Telemetry Column */}
                  <div
                    className={`space-y-6 ${
                      isFlagship ? 'lg:col-span-5' : 'lg:col-span-6'
                    } ${reverseDesktop ? 'lg:order-2' : ''}`}
                  >
                    <div className="flex flex-wrap items-center gap-3 font-mono-code text-xs">
                      <span className="font-semibold text-[var(--accent)]">{project.order}</span>
                      <span aria-hidden="true" className="text-[var(--border-strong)]">
                        /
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
                      <p className="mt-2 font-mono-code text-xs leading-relaxed text-[var(--accent)]">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                      {project.summary}
                    </p>

                    {/* Problem / Solution Hairline Split */}
                    <div className="grid grid-cols-1 gap-5 border-y border-[var(--border)] py-4 sm:grid-cols-2">
                      <div>
                        <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                          Problem Statement
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {project.problem}
                        </p>
                      </div>
                      <div>
                        <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                          Engineered Architecture
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {project.solution}
                        </p>
                      </div>
                    </div>

                    {/* Key Metrics Strip (No Card Boxes) */}
                    <div className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
                      {project.metrics.map((m) => (
                        <div key={m.label} title={m.context} className="border-l border-[var(--border-strong)] pl-3">
                          <div className="font-display text-lg font-bold text-[var(--text)] tabular-nums">
                            {m.value}
                          </div>
                          <div className="text-[11px] font-medium text-[var(--text-muted)]">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Tech Line */}
                    <ul className="flex flex-wrap gap-1.5" aria-label={`${project.shortName} stack`}>
                      {project.tags.map((tag) => (
                        <li
                          key={tag}
                          className="border border-[var(--border)] bg-[var(--surface)]/80 px-2 py-0.5 font-mono-code text-[11px] text-[var(--text-secondary)]"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>

                    {/* Primary Actions */}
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
                        className="inline-flex items-center gap-1.5 px-2 py-2 font-mono-code text-xs text-[var(--text-muted)] transition hover:text-[var(--accent)]"
                      >
                        <Layers3 className="h-3.5 w-3.5" aria-hidden="true" />
                        Architecture
                      </button>
                      {project.apiDocsUrl && (
                        <a
                          href={project.apiDocsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-2 py-2 font-mono-code text-xs text-[var(--text-muted)] transition hover:text-[var(--accent)]"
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
