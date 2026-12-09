'use client';

import React, { useEffect, useState } from 'react';
import { PORTFOLIO_PROFILE, type ProjectScreenshot } from '@/data/portfolio';
import { ArchitectureExplorer } from './ArchitectureExplorer';
import { CertificationsSection } from './CertificationsSection';
import { CommandPalette } from './CommandPalette';
import { ContactSection } from './ContactSection';
import { EvidenceSection } from './EvidenceSection';
import { ExpertiseSection } from './ExpertiseSection';
import { HeroSection } from './HeroSection';
import { KaiAssistant } from './KaiAssistant';
import { LightboxModal } from './LightboxModal';
import { Navbar } from './Navbar';
import { ProjectsSection } from './ProjectsSection';
import { RecruiterView } from './RecruiterView';
import { ResumeQuickViewModal } from './ResumeQuickViewModal';
import { usePortfolioPrefs } from './ThemeProvider';
import { TimelinesSection } from './TimelinesSection';

export function PortfolioApp() {
  const { recruiterMode, setRecruiterMode } = usePortfolioPrefs();
  const [cmdkOpen, setCmdkOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [selectedArchId, setSelectedArchId] = useState('predictiq-platform');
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

  const handleInspectArchitecture = (archId: string) => {
    setRecruiterMode(false);
    setSelectedArchId(archId);
    setTimeout(() => {
      document.getElementById('architecture')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar
        onOpenCmdk={() => setCmdkOpen(true)}
        onOpenResumeQuickView={() => setResumeOpen(true)}
      />

      <main id="main-content" tabIndex={-1}>
        {recruiterMode ? (
          <RecruiterView onExit={() => setRecruiterMode(false)} />
        ) : (
          <>
            <HeroSection onOpenResumeQuickView={() => setResumeOpen(true)} />
            <ProjectsSection
              onInspectArchitecture={handleInspectArchitecture}
              onOpenLightbox={(shot, context) => setLightboxState({ shot, context })}
            />
            <ArchitectureExplorer
              selectedArchId={selectedArchId}
              onSelectArchId={setSelectedArchId}
            />
            <ExpertiseSection />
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

      <footer className="border-t border-[var(--border)] bg-[var(--bg-elev)] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="font-semibold text-[var(--text-secondary)]">
              {PORTFOLIO_PROFILE.name} — {PORTFOLIO_PROFILE.title}
            </p>
            <p className="mt-0.5">
              2026 B.Tech CSE (AI &amp; ML) · Built with Next.js, TypeScript, Tailwind CSS &amp; Three.js · ₹0 Cost Stack
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a href="#home" className="hover:text-[var(--text)]">
              Top
            </a>
            <a href="#projects" className="hover:text-[var(--text)]">
              Projects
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

      <CommandPalette
        open={cmdkOpen}
        onClose={() => setCmdkOpen(false)}
        onSelectArch={handleInspectArchitecture}
        onOpenResumeQuickView={() => setResumeOpen(true)}
      />

      <ResumeQuickViewModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />

      <LightboxModal
        shot={lightboxState.shot}
        context={lightboxState.context}
        onClose={() => setLightboxState({ shot: null, context: '' })}
      />

      <KaiAssistant />
    </div>
  );
}
