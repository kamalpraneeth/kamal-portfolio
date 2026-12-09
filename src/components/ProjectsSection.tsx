'use client';

import React, { Suspense, lazy, useState } from 'react';
import {
  ArrowLeft,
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
import { useWebGLSupport } from '@/lib/webgl';
import { usePortfolioPrefs } from './ThemeProvider';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

const ProjectShowroom3D = lazy(() => import('./ProjectShowroom3D'));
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
  const { theme, reducedMotion } = usePortfolioPrefs();
  const webglReady = useWebGLSupport();
  const [selectedProjectId, setSelectedProjectId] = useState(PROJECTS[0].id);
  const [viewAll, setViewAll] = useState(false);
  const [activeCaseStudy, setActiveCaseStudy] = useState<PortfolioProject | null>(null);

  const selectedProject =
    PROJECTS.find((p) => p.id === selectedProjectId) ?? PROJECTS[0];

  const displayedProjects = viewAll ? PROJECTS : [selectedProject];

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative border-b border-[var(--border)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl space-y-3">
            <h2
              id="projects-heading"
              className="font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-5xl"
            >
              Projects
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Personal projects exploring artificial intelligence, software development, data
              analytics, cloud computing and enterprise automation.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setViewAll((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elev)]/80 px-4 py-2 text-xs font-semibold text-[var(--accent)] transition hover:border-[var(--accent)]"
          >
            {viewAll ? (
              <>
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Single Project View
              </>
            ) : (
              'View All 5 Projects'
            )}
          </button>
        </div>

        {/* 3D Suspended Project Exhibition Showroom Floor & Displays (Tablet & Desktop only so narrow phones never crop displays) */}
        {webglReady && !reducedMotion && (
          <div className="holo-glass mt-8 hidden overflow-hidden rounded-2xl md:block">
            <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-2 font-mono-code text-[11px] text-[var(--accent)]">
              <span>INTERACTIVE 3D EXHIBITION // CLICK ANY DISPLAY OR TAB TO FOCUS</span>
              <span>{selectedProject.shortName.toUpperCase()}</span>
            </div>
            <WebGLErrorBoundary fallback={null}>
              <Suspense fallback={null}>
                <ProjectShowroom3D
                  selectedProjectId={selectedProjectId}
                  onSelectProject={(id) => {
                    setSelectedProjectId(id);
                    setViewAll(false);
                  }}
                  theme={theme}
                />
              </Suspense>
            </WebGLErrorBoundary>
          </div>
        )}

        {/* Project Switcher: Compact Horizontal Scrollable Bar on Mobile, 5-Pedestal Strip on Desktop */}
        <div
          role="tablist"
          aria-label="Holographic Project Exhibition Selector"
          className="perspective-stage mt-6 flex gap-2.5 overflow-x-auto px-0.5 py-2 md:mt-10 md:grid md:grid-cols-5 md:gap-3 md:overflow-visible md:p-0"
        >
          {PROJECTS.map((p, idx) => {
            const isSelected = p.id === selectedProjectId;
            return (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setSelectedProjectId(p.id);
                  setViewAll(false);
                }}
                className={`group relative min-w-[148px] shrink-0 overflow-hidden rounded-xl border px-3.5 py-2.5 text-left transition duration-300 md:min-w-0 md:shrink md:p-4 ${
                  isSelected
                    ? `holo-glass border-[var(--accent)] shadow-[0_10px_28px_rgba(0,229,255,0.2)] ${!viewAll ? 'md:-translate-y-1.5 md:scale-[1.02]' : ''}`
                    : 'border-[var(--border)] bg-[var(--surface)]/65 hover:border-[var(--border-strong)]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                  style={{
                    background: isSelected
                      ? `linear-gradient(90deg, transparent, ${p.exhibition.accent}, transparent)`
                      : 'transparent',
                  }}
                />
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-code text-[11px] font-semibold text-[var(--accent)]">
                    EXH_0{idx + 1}
                  </span>
                  <span className="text-[10px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                    {p.tier === 'flagship' ? 'Flagship' : 'System'}
                  </span>
                </div>
                <p className="mt-1 font-display text-xs font-bold text-[var(--text)] md:mt-2 md:text-sm">
                  {p.shortName}
                </p>
                <p className="mt-0.5 hidden text-[11px] text-[var(--text-muted)] md:block">
                  {p.exhibition.disciplineLabel}
                </p>
              </button>
            );
          })}
        </div>

        {/* Accessible direct anchor list so screen readers & deep links find every project */}
        <div className="sr-only">
          {PROJECTS.map((p) => (
            <a key={p.id} href={`#project-${p.id}`}>
              {p.name}
            </a>
          ))}
        </div>

        {/* Suspended Holographic Exhibit Focus Display */}
        <div className="mt-6 space-y-8 md:mt-10 md:space-y-12">
          {displayedProjects.map((project, index) => {
            const isFlagship = project.tier === 'flagship';
            const reverseDesktop = viewAll && index % 2 === 1;

            return (
              <article
                key={project.id}
                id={`project-${project.id}`}
                data-cursor="project"
                className="holo-glass relative overflow-hidden rounded-2xl p-5 sm:p-10 scroll-mt-24"
              >
                {/* Animated Top Projection Line */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-80"
                />

                <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
                  {/* Narrative & Telemetry Column */}
                  <div
                    className={`space-y-5 ${
                      isFlagship ? 'lg:col-span-5' : 'lg:col-span-6'
                    } ${reverseDesktop ? 'lg:order-2' : ''}`}
                  >
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: project.exhibition.accent }}
                        aria-hidden="true"
                      />
                      <span className="font-mono-code text-[var(--accent)]">
                        {project.exhibition.disciplineLabel}
                      </span>
                      <span aria-hidden="true" className="hidden text-[var(--border-strong)] sm:inline">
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
                      <p className="mt-2 text-xs font-medium leading-relaxed text-[var(--accent-ice)]">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                      {project.summary}
                    </p>

                    <div className="grid grid-cols-1 gap-4 border-y border-[var(--border)] py-4 sm:grid-cols-2">
                      <div>
                        <p className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                          Problem Addressed
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {project.problem}
                        </p>
                      </div>
                      <div>
                        <p className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                          Engineered Solution
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {project.solution}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-4">
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          title={m.context}
                          className="border-l-2 border-[var(--accent)]/60 pl-3"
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
                          className="rounded-full border border-[var(--border)] bg-[var(--bg)]/60 px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]"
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
                        View Project
                      </button>
                      <button
                        type="button"
                        onClick={() => onInspectArchitecture(project.architectureKey)}
                        className="inline-flex items-center gap-1.5 px-2 py-2 text-xs font-semibold text-[var(--accent)] transition hover:underline"
                      >
                        <Layers3 className="h-3.5 w-3.5" aria-hidden="true" />
                        View Architecture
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

                  {/* Interactive 3D Holographic Glass Exhibit Display */}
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

                {!viewAll && (
                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-[var(--border)] pt-4 md:hidden">
                    {(() => {
                      const currentIdx = PROJECTS.findIndex((p) => p.id === project.id);
                      const prevProj = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
                      const nextProj = PROJECTS[(currentIdx + 1) % PROJECTS.length];
                      return (
                        <>
                          <button
                            type="button"
                            onClick={() => setSelectedProjectId(prevProj.id)}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                          >
                            ← {prevProj.shortName}
                          </button>
                          <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
                            {currentIdx + 1} / {PROJECTS.length}
                          </span>
                          <button
                            type="button"
                            onClick={() => setSelectedProjectId(nextProj.id)}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/80 px-3.5 py-1.5 text-xs font-semibold text-[var(--accent)] transition hover:border-[var(--accent)]"
                          >
                            {nextProj.shortName} →
                          </button>
                        </>
                      );
                    })()}
                  </div>
                )}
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
