'use client';

import React, { Suspense, lazy, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { Sparkles } from 'lucide-react';
import { CHAPTERS, PORTFOLIO_PROFILE, type ProjectScreenshot } from '@/data/portfolio';
import { CosmicCanvas } from './CosmicCanvas';
import { HeroSection } from './HeroSection';
import { Navbar } from './Navbar';
import { usePortfolioPrefs } from './ThemeProvider';

const ExpertiseSection = dynamic(() =>
  import('./ExpertiseSection').then((m) => ({ default: m.ExpertiseSection }))
);
const ProjectsSection = dynamic(() =>
  import('./ProjectsSection').then((m) => ({ default: m.ProjectsSection }))
);
const ArchitectureExplorer = dynamic(() =>
  import('./ArchitectureExplorer').then((m) => ({ default: m.ArchitectureExplorer }))
);
const EvidenceSection = dynamic(() =>
  import('./EvidenceSection').then((m) => ({ default: m.EvidenceSection }))
);
const TimelinesSection = dynamic(() =>
  import('./TimelinesSection').then((m) => ({ default: m.TimelinesSection }))
);
const CertificationsSection = dynamic(() =>
  import('./CertificationsSection').then((m) => ({ default: m.CertificationsSection }))
);
const ContactSection = dynamic(() =>
  import('./ContactSection').then((m) => ({ default: m.ContactSection }))
);
const KaiAssistant = lazy(() =>
  import('./KaiAssistant').then((m) => ({ default: m.KaiAssistant }))
);

const CommandPalette = lazy(() =>
  import('./CommandPalette').then((m) => ({ default: m.CommandPalette }))
);
const ResumeQuickViewModal = lazy(() =>
  import('./ResumeQuickViewModal').then((m) => ({ default: m.ResumeQuickViewModal }))
);
const LightboxModal = lazy(() =>
  import('./LightboxModal').then((m) => ({ default: m.LightboxModal }))
);
const QuickOverview = lazy(() =>
  import('./QuickOverview').then((m) => ({ default: m.QuickOverview }))
);

export function PortfolioApp() {
  const { theme, reducedMotion, quickOverview, setQuickOverview } = usePortfolioPrefs();
  const [cmdkOpen, setCmdkOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [kaiMounted, setKaiMounted] = useState(false);
  const [selectedArchId, setSelectedArchId] = useState('predictiq-platform');
  const [activeDestination, setActiveDestination] = useState<string>('01');
  const [lightboxState, setLightboxState] = useState<{
    shot: ProjectScreenshot | null;
    context: string;
  }>({ shot: null, context: '' });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdkOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Destination Synchronization: lightweight native observer initially + GSAP ScrollTrigger on first scroll/interaction
  useEffect(() => {
    if (quickOverview) return;
    let cancelled = false;
    let ctxRevert: (() => void) | undefined;
    let gsapLoaded = false;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const found = CHAPTERS.find((ch) => ch.id === entry.target.id);
            if (found) setActiveDestination(found.code);
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px' }
    );
    CHAPTERS.forEach((ch) => {
      const el = document.getElementById(ch.id);
      if (el) io.observe(el);
    });

    const bootGsap = () => {
      if (cancelled || gsapLoaded) return;
      gsapLoaded = true;
      Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
        ([{ gsap }, { ScrollTrigger }]) => {
          if (cancelled) return;
          gsap.registerPlugin(ScrollTrigger);
          const triggers: Array<{ kill: () => void }> = [];

          CHAPTERS.forEach((ch) => {
            const el = document.getElementById(ch.id);
            if (!el) return;
            const st = ScrollTrigger.create({
              trigger: el,
              start: 'top 55%',
              end: 'bottom 55%',
              onEnter: () => setActiveDestination(ch.code),
              onEnterBack: () => setActiveDestination(ch.code),
            });
            triggers.push(st);
          });

          ctxRevert = () => triggers.forEach((t) => t.kill());
        }
      );
    };

    window.addEventListener('scroll', bootGsap, { once: true, passive: true });
    window.addEventListener('pointerdown', bootGsap, { once: true, passive: true });

    return () => {
      cancelled = true;
      io.disconnect();
      window.removeEventListener('scroll', bootGsap);
      window.removeEventListener('pointerdown', bootGsap);
      ctxRevert?.();
    };
  }, [quickOverview]);

  const handleInspectArchitecture = (archId: string) => {
    setQuickOverview(false);
    setSelectedArchId(archId);
    setTimeout(() => {
      document.getElementById('architecture')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--text)]">
      {/* Persistent Full-Screen Cosmic Deep-Space Horizon WebGL Environment */}
      <CosmicCanvas
        theme={theme}
        reducedMotion={reducedMotion}
        active={!quickOverview}
      />

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar
        onOpenCmdk={() => setCmdkOpen(true)}
        onOpenResumeQuickView={() => setResumeOpen(true)}
      />

      {/* Orbital Destination Progress Indicator (Wide Desktop 2xl+) */}
      {!quickOverview && (
        <aside
          aria-label="Cosmic destination indicator"
          className="fixed left-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-3 2xl:flex"
        >
          {CHAPTERS.map((ch) => (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              aria-label={`Jump to ${ch.label}`}
              className="group flex items-center gap-2 text-[11px]"
            >
              <span
                className={`h-2 w-2 rounded-full transition ${
                  activeDestination === ch.code
                    ? 'scale-125 bg-[var(--accent)] shadow-[0_0_8px_rgba(233,168,93,0.7)]'
                    : 'bg-[var(--border-strong)] group-hover:bg-[var(--text)]'
                }`}
              />
              <span
                className={`transition ${
                  activeDestination === ch.code
                    ? 'font-semibold text-[var(--accent)]'
                    : 'text-[var(--text-muted)] opacity-0 group-hover:opacity-100'
                }`}
              >
                {ch.label}
              </span>
            </a>
          ))}
        </aside>
      )}

      <main id="main-content" tabIndex={-1} className="relative z-10">
        {quickOverview ? (
          <Suspense
            fallback={
              <div className="mx-auto max-w-5xl px-6 pt-28 text-sm">Loading Quick Overview...</div>
            }
          >
            <QuickOverview onExit={() => setQuickOverview(false)} />
          </Suspense>
        ) : (
          <>
            <HeroSection onOpenResumeQuickView={() => setResumeOpen(true)} />
            <ExpertiseSection />
            <ProjectsSection
              onInspectArchitecture={handleInspectArchitecture}
              onOpenLightbox={(shot, context) => setLightboxState({ shot, context })}
            />
            <ArchitectureExplorer
              selectedArchId={selectedArchId}
              onSelectArchId={setSelectedArchId}
            />
            <EvidenceSection
              onInspectProof={(shot, context) => setLightboxState({ shot, context })}
            />
            <TimelinesSection />
            <CertificationsSection
              onInspectCertificate={(shot, context) => setLightboxState({ shot, context })}
            />
            <ContactSection />
          </>
        )}
      </main>

      <footer className="relative z-10 border-t border-[var(--border)] bg-[var(--bg-elev)]/95 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 pr-32 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:px-8 sm:pr-40 lg:px-10">
          <div>
            <p className="font-semibold text-[var(--text-secondary)]">
              {PORTFOLIO_PROFILE.name} — {PORTFOLIO_PROFILE.title}
            </p>
            <p className="mt-0.5">
              Beyond the Horizon · Built with Next.js, TypeScript, Three.js GLSL shaders &amp; Tailwind CSS
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a href="#home" className="hover:text-[var(--text)]">
              Home
            </a>
            <a href="#projects" className="hover:text-[var(--text)]">
              Work
            </a>
            <a
              href={PORTFOLIO_PROFILE.resumeUrl}
              download={PORTFOLIO_PROFILE.resumeFile}
              className="hover:text-[var(--text)]"
            >
              Resume PDF
            </a>
            <a
              href={PORTFOLIO_PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--text)]"
            >
              GitHub
            </a>
            <a
              href={PORTFOLIO_PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--text)]"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>

      {cmdkOpen && (
        <Suspense fallback={null}>
          <CommandPalette
            open={cmdkOpen}
            onClose={() => setCmdkOpen(false)}
            onSelectArch={handleInspectArchitecture}
            onOpenResumeQuickView={() => setResumeOpen(true)}
          />
        </Suspense>
      )}

      {resumeOpen && (
        <Suspense fallback={null}>
          <ResumeQuickViewModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
        </Suspense>
      )}

      {lightboxState.shot && (
        <Suspense fallback={null}>
          <LightboxModal
            shot={lightboxState.shot}
            context={lightboxState.context}
            onClose={() => setLightboxState({ shot: null, context: '' })}
          />
        </Suspense>
      )}

      {kaiMounted ? (
        <Suspense fallback={null}>
          <KaiAssistant defaultOpen={true} />
        </Suspense>
      ) : (
        <button
          type="button"
          onClick={() => setKaiMounted(true)}
          aria-expanded={false}
          aria-label="Ask KAI portfolio assistant"
          className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--btn-primary-bg)] px-4 py-2.5 text-xs font-semibold text-[var(--btn-primary-fg)] shadow-xl transition hover:opacity-95 sm:bottom-6 sm:right-6"
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          <span>Ask KAI</span>
        </button>
      )}
    </div>
  );
}
