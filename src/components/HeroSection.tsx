'use client';

import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Download,
  Eye,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { PORTFOLIO_PROFILE } from '@/data/portfolio';
import { useWebGLSupport } from '@/lib/webgl';
import { usePortfolioPrefs } from './ThemeProvider';
import { CORE_DOMAINS, StaticEngineeringCore } from './StaticEngineeringCore';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

const EngineeringCore3D = lazy(() => import('./EngineeringCore3D'));

export function HeroSection({
  onOpenResumeQuickView,
}: {
  onOpenResumeQuickView: () => void;
}) {
  const { theme, reducedMotion, recruiterMode, setRecruiterMode } = usePortfolioPrefs();
  const [activeCoreIndex, setActiveCoreIndex] = useState(0);
  const webglReady = useWebGLSupport();
  const [deferredReady, setDeferredReady] = useState(false);
  const [inViewport, setInViewport] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onVis = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  useEffect(() => {
    if (!webglReady || reducedMotion) return;
    let activated = false;
    const activate = () => {
      if (activated) return;
      activated = true;
      setDeferredReady(true);
    };
    const timer = setTimeout(activate, 9500);
    window.addEventListener('pointermove', activate, { once: true, passive: true });
    window.addEventListener('pointerdown', activate, { once: true, passive: true });
    window.addEventListener('touchstart', activate, { once: true, passive: true });
    window.addEventListener('scroll', activate, { once: true, passive: true });
    window.addEventListener('keydown', activate, { once: true, passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('pointermove', activate);
      window.removeEventListener('pointerdown', activate);
      window.removeEventListener('touchstart', activate);
      window.removeEventListener('scroll', activate);
      window.removeEventListener('keydown', activate);
    };
  }, [webglReady, reducedMotion]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => {
        setInViewport(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const showInteractive3D = webglReady && !reducedMotion && deferredReady;
  const activeDomain = CORE_DOMAINS[activeCoreIndex];

  return (
    <section
      id="home"
      aria-label="Hero Introduction"
      className="relative overflow-hidden border-b border-[var(--border)] pt-22 pb-14 sm:pt-26 lg:pt-28 lg:pb-20"
    >
      <div aria-hidden="true" className="engineering-grid pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Identity & Action Column */}
          <div className="space-y-5 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-600/35 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-800 dark:border-emerald-500/35 dark:bg-emerald-500/10 dark:text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400" aria-hidden="true" />
                {PORTFOLIO_PROFILE.availability}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                {PORTFOLIO_PROFILE.relocation}
              </span>
              <button
                type="button"
                onClick={() => setRecruiterMode(!recruiterMode)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <BriefcaseBusiness className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                {recruiterMode ? 'Exit Recruiter View' : 'Recruiter Mode'}
              </button>
            </div>

            <div className="space-y-2.5">
              <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                {PORTFOLIO_PROFILE.title}
              </p>
              <h1 className="font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-5xl xl:text-[3.25rem] xl:leading-[1.06]">
                {PORTFOLIO_PROFILE.name}
              </h1>
              <p className="text-sm font-medium text-[var(--text-secondary)]">
                {PORTFOLIO_PROFILE.educationLine}
              </p>
            </div>

            <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[1rem]">
              {PORTFOLIO_PROFILE.intro}
            </p>

            {/* Primary Discipline Strip (Compact on mobile so CTAs stay above the fold) */}
            <ul aria-label="Core engineering disciplines" className="hidden flex-wrap gap-1.5 sm:flex">
              {PORTFOLIO_PROFILE.highlights.map((item) => (
                <li
                  key={item}
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)]"
                >
                  {item}
                </li>
              ))}
            </ul>

            {/* Recruiter Action Bar */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--btn-primary-bg)] px-4 py-2.5 text-xs font-semibold text-[var(--btn-primary-fg)] transition hover:opacity-90 sm:px-5 sm:py-3 sm:text-sm"
              >
                Explore Projects
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PORTFOLIO_PROFILE.resumeUrl}
                download={PORTFOLIO_PROFILE.resumeFile}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] sm:py-3 sm:text-sm"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>

              <button
                type="button"
                onClick={onOpenResumeQuickView}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text)] sm:py-3 sm:text-sm"
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
                Quick View
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text)] sm:py-3 sm:text-sm"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Contact
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-[var(--text-muted)] sm:text-sm">
              <a
                href={PORTFOLIO_PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[var(--text-secondary)] transition hover:text-[var(--accent)]"
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={PORTFOLIO_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[var(--text-secondary)] transition hover:text-[var(--accent)]"
              >
                <LinkedInIcon className="h-4 w-4" />
                LinkedIn
              </a>
              <span aria-hidden="true">·</span>
              <span className="font-mono-code text-xs">
                B.Tech CGPA 8.1/10 · ServiceNow CAD &amp; CSA
              </span>
            </div>
          </div>

          {/* Right Column: Side-by-Side Authentic Studio Portrait + Interactive 3D Engineering Core */}
          <div ref={containerRef} className="lg:col-span-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* Studio Portrait Frame */}
              <div className="flex flex-col">
                <div className="relative h-full overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-solid)] shadow-[var(--shadow-soft)]">
                  <div className="relative aspect-[4/5] h-full min-h-[290px] w-full overflow-hidden bg-[#08090d]">
                    <img
                      src={PORTFOLIO_PROFILE.portraitUrl}
                      alt="Batchu Kamal Praneeth — AI/ML and Software Engineer"
                      width={560}
                      height={720}
                      loading="eager"
                      decoding="async"
                      className="h-full w-full object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
                    />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white/95">
                      <span className="font-medium tracking-tight">Batchu Kamal Praneeth</span>
                      <span className="rounded-md bg-white/15 px-2 py-0.5 font-mono-code text-[11px] backdrop-blur-sm">
                        B.Tech 2026
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Signature Interactive 3D Engineering Core Panel */}
              <div className="flex flex-col">
                <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <Sparkles className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                      <span className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                        3D Intelligence Core
                      </span>
                    </div>
                    <span className="rounded border border-[var(--border)] px-1.5 py-0.5 font-mono-code text-[10px] text-[var(--text-muted)]">
                      {showInteractive3D ? '3D WebGL' : 'Static Vector'}
                    </span>
                  </div>

                  <div className="relative my-2 h-[220px] w-full">
                    <WebGLErrorBoundary
                      fallback={
                        <StaticEngineeringCore
                          activeIndex={activeCoreIndex}
                          onSelect={setActiveCoreIndex}
                        />
                      }
                    >
                      {showInteractive3D ? (
                        <Suspense
                          fallback={
                            <StaticEngineeringCore
                              activeIndex={activeCoreIndex}
                              onSelect={setActiveCoreIndex}
                            />
                          }
                        >
                          <EngineeringCore3D
                            activeIndex={activeCoreIndex}
                            onSelect={setActiveCoreIndex}
                            theme={theme}
                            active={inViewport && tabVisible && !reducedMotion}
                          />
                        </Suspense>
                      ) : (
                        <StaticEngineeringCore
                          activeIndex={activeCoreIndex}
                          onSelect={setActiveCoreIndex}
                        />
                      )}
                    </WebGLErrorBoundary>
                  </div>

                  {/* Interactive Domain Node Switcher */}
                  <div className="space-y-2 border-t border-[var(--border)] pt-3">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[var(--text)]">{activeDomain.label}</span>
                      <span className="truncate font-mono-code text-[10px] text-[var(--accent)]">
                        {activeDomain.metric}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1" role="tablist" aria-label="Inspect engineering core nodes">
                      {CORE_DOMAINS.map((node, idx) => (
                        <button
                          key={node.id}
                          type="button"
                          role="tab"
                          aria-selected={idx === activeCoreIndex}
                          onClick={() => setActiveCoreIndex(idx)}
                          className={`rounded-md px-2 py-1 text-[10px] font-medium transition ${
                            idx === activeCoreIndex
                              ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)]'
                              : 'border border-[var(--border)] bg-[var(--bg-elev)] text-[var(--text-muted)] hover:text-[var(--text)]'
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
        </div>
      </div>
    </section>
  );
}
