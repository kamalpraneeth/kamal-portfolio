'use client';

import React, { useState } from 'react';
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
import { CaseStudyModal } from './CaseStudyModal';

export function ProjectsSection({
  onInspectArchitecture,
  onOpenLightbox,
}: {
  onInspectArchitecture: (archId: string) => void;
  onOpenLightbox: (shot: ProjectScreenshot, projectName: string) => void;
}) {
  const [activeCaseStudy, setActiveCaseStudy] = useState<PortfolioProject | null>(null);

  const flagships = PROJECTS.filter((p) => p.tier === 'flagship');
  const secondary = PROJECTS.filter((p) => p.tier === 'secondary');

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-[var(--border)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3">
          <p className="font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
            Verified Engineering Portfolio
          </p>
          <h2
            id="projects-heading"
            className="font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl"
          >
            Five Engineered Platforms — Built &amp; Verified End-to-End
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            All five platforms below are independent personal engineering builds with verified
            source repositories, documented test suites, real application screenshots, and live
            public deployments. No client revenue or commercial production claims are fabricated.
          </p>
        </div>

        {/* Flagship Product Showcases */}
        <div className="mt-12 space-y-12">
          {flagships.map((project, index) => (
            <article
              key={project.id}
              id={`project-${project.id}`}
              className="rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] p-5 shadow-[var(--shadow-soft)] sm:p-8"
            >
              <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
                <div className={`space-y-5 lg:col-span-6 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-code text-xs font-semibold text-[var(--accent)]">
                      {project.order}
                    </span>
                    <span className="rounded-full border border-[var(--accent)]/35 bg-[var(--accent)]/10 px-2.5 py-0.5 text-[11px] font-medium text-[var(--accent)]">
                      {project.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
                      {project.name}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-[var(--accent)]">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.summary}
                  </p>

                  {/* Problem & Solution */}
                  <div className="grid grid-cols-1 gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-elev)] p-4 sm:grid-cols-2">
                    <div>
                      <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                        Problem Addressed
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {project.problem}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                        Engineered Solution
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {project.solution}
                      </p>
                    </div>
                  </div>

                  {/* Verified Metrics Grid */}
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {project.metrics.map((m) => (
                      <div
                        key={m.label}
                        title={m.context}
                        className="rounded-xl border border-[var(--border)] bg-[var(--bg-elev)] p-3"
                      >
                        <div className="font-display text-base font-bold text-[var(--text)] tabular-nums sm:text-lg">
                          {m.value}
                        </div>
                        <div className="mt-0.5 text-[11px] font-medium text-[var(--text-muted)]">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Pills */}
                  <ul className="flex flex-wrap gap-1.5" aria-label={`${project.shortName} stack`}>
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-md border border-[var(--border)] bg-[var(--bg-elev)] px-2.5 py-1 font-mono-code text-[11px] text-[var(--text-secondary)]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--btn-primary-bg)] px-4 py-2.5 text-xs font-semibold text-[var(--btn-primary-fg)] transition hover:opacity-90"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      Live Demo
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elev)] px-4 py-2.5 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
                    >
                      <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                      GitHub
                    </a>
                    <button
                      type="button"
                      onClick={() => setActiveCaseStudy(project)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg-elev)] px-4 py-2.5 text-xs font-semibold text-[var(--text-secondary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <BookOpenCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      View Case Study
                    </button>
                    <button
                      type="button"
                      onClick={() => onInspectArchitecture(project.architectureKey)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg-elev)] px-3.5 py-2.5 text-xs font-medium text-[var(--text-muted)] transition hover:text-[var(--text)]"
                    >
                      <Layers3 className="h-3.5 w-3.5" aria-hidden="true" />
                      3D Architecture
                    </button>
                    {project.apiDocsUrl && (
                      <a
                        href={project.apiDocsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] px-3.5 py-2.5 text-xs font-medium text-[var(--text-muted)] transition hover:text-[var(--accent)]"
                      >
                        <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Swagger Docs
                      </a>
                    )}
                  </div>
                  <p className="text-[11px] text-[var(--text-muted)]">{project.liveDemoNote}</p>
                </div>

                <div className={`lg:col-span-6 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <DeviceMockup3D
                    screenshots={project.screenshots}
                    projectTitle={project.shortName}
                    onInspectImage={(shot) => onOpenLightbox(shot, project.name)}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Remaining Three Projects Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {secondary.map((project) => (
            <article
              key={project.id}
              id={`project-${project.id}`}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-5 transition hover:border-[var(--accent)]/50"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-code text-[11px] font-semibold text-[var(--accent)]">
                    {project.order}
                  </span>
                  <span className="rounded-full border border-[var(--border)] bg-[var(--bg-elev)] px-2.5 py-0.5 text-[10px] font-medium text-[var(--text-muted)]">
                    {project.badge}
                  </span>
                </div>

                <DeviceMockup3D
                  screenshots={project.screenshots}
                  projectTitle={project.shortName}
                  onInspectImage={(shot) => onOpenLightbox(shot, project.name)}
                />

                <div>
                  <h3 className="font-display text-xl font-bold tracking-tight text-[var(--text)]">
                    {project.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[var(--accent)]">{project.subtitle}</p>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {project.summary}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {project.metrics.slice(0, 2).map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-[var(--border)] bg-[var(--bg-elev)] p-2.5"
                    >
                      <div className="font-display text-sm font-bold text-[var(--text)] tabular-nums">
                        {m.value}
                      </div>
                      <div className="text-[11px] text-[var(--text-muted)]">{m.label}</div>
                    </div>
                  ))}
                </div>

                <ul className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 6).map((tag) => (
                    <li
                      key={tag}
                      className="rounded-md border border-[var(--border)] bg-[var(--bg-elev)] px-2 py-0.5 font-mono-code text-[10px] text-[var(--text-secondary)]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 space-y-2 border-t border-[var(--border)] pt-4">
                <div className="flex flex-wrap gap-2">
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[var(--btn-primary-bg)] px-3 py-2 text-xs font-semibold text-[var(--btn-primary-fg)] transition hover:opacity-90"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    Live Demo
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elev)] px-3 py-2 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
                  >
                    <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                    GitHub
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveCaseStudy(project)}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-elev)] px-3 py-2 text-xs font-semibold text-[var(--text-secondary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <BookOpenCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    View Case Study
                  </button>
                </div>
                <p className="text-[10px] text-[var(--text-muted)]">{project.liveDemoNote}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activeCaseStudy && (
        <CaseStudyModal
          project={activeCaseStudy}
          onClose={() => setActiveCaseStudy(null)}
          onOpenArchitecture={(archKey) => {
            setActiveCaseStudy(null);
            onInspectArchitecture(archKey);
          }}
        />
      )}
    </section>
  );
}
