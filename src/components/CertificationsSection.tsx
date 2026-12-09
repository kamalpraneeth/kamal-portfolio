'use client';

import React from 'react';
import { Award, BadgeCheck, Expand, ShieldCheck } from 'lucide-react';
import { PORTFOLIO_PROFILE, type ProjectScreenshot } from '@/data/portfolio';

export function CertificationsSection({
  onInspectCertificate,
}: {
  onInspectCertificate: (shot: ProjectScreenshot, context: string) => void;
}) {
  const professional = PORTFOLIO_PROFILE.certifications.filter((c) => c.kind === 'professional');
  const internships = PORTFOLIO_PROFILE.certifications.filter((c) => c.kind === 'internship');

  return (
    <section
      id="certifications"
      aria-labelledby="certs-heading"
      className="relative border-b border-[var(--border)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        {/* Reference 4 Top-Center POK (Proof of Knowledge) Floating Projection Header */}
        <div className="holo-glass relative overflow-hidden rounded-3xl p-6 sm:p-8">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent"
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 720 140"
            className="pointer-events-none absolute right-0 top-0 h-full w-2/3 opacity-20"
          >
            <g stroke="currentColor" strokeWidth="1" fill="none" className="text-[var(--accent)]">
              <path d="M80 70 L240 30 L420 95 L590 42 L690 78" />
              <path d="M160 120 L310 58 L500 28 L650 110" />
              <circle cx="80" cy="70" r="4" fill="currentColor" />
              <circle cx="240" cy="30" r="4" fill="currentColor" />
              <circle cx="420" cy="95" r="5" fill="currentColor" />
              <circle cx="590" cy="42" r="4" fill="currentColor" />
              <circle cx="310" cy="58" r="4" fill="currentColor" />
              <circle cx="500" cy="28" r="4" fill="currentColor" />
            </g>
          </svg>

          <div className="relative flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <p className="inline-flex items-center gap-2 font-mono-code text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                <span className="h-2 w-2 rounded-full bg-[var(--accent)] shadow-[0_0_8px_var(--accent)]" />
                POK · Proof of Knowledge · Holographic Credential Exhibition
              </p>
              <h2
                id="certs-heading"
                className="font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl"
              >
                Digital Certification Gallery &amp; Internship Records
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">
                Authentic certificates with preserved scans, dates, and credential numbers—entries
                without digital scans are explicitly marked as text-only records.
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg)]/75 px-4 py-2.5 font-mono-code text-[11px] text-[var(--text-secondary)]">
              <span className="block font-semibold text-[var(--accent)]">
                {PORTFOLIO_PROFILE.certifications.length} VERIFIED RECORDS
              </span>
              <span>CSA · CAD · NPTEL · INTERNSHIPS</span>
            </div>
          </div>
        </div>

        {/* Floating Holographic Glass Credential Tiles */}
        <div className="mt-8 space-y-6">
          <h3 className="inline-flex items-center gap-2 font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--text)]">
            <Award className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            Professional &amp; Academic Credentials ({professional.length})
          </h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {professional.map((cert) => (
              <article
                key={cert.id}
                className="holo-glass group relative flex flex-col justify-between overflow-hidden rounded-2xl p-5 shadow-[0_0_24px_rgba(0,229,255,0.06)] transition hover:-translate-y-0.5 hover:border-[var(--accent)]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2 right-2 h-3 w-3 border-b-2 border-r-2 border-[var(--accent)]/40"
                />
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-code text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                      {cert.badge}
                    </span>
                    {cert.image ? (
                      <ShieldCheck className="h-4 w-4 text-[var(--accent-emerald)]" aria-hidden="true" />
                    ) : null}
                  </div>
                  <h4 className="font-display text-base font-bold text-[var(--text)]">
                    {cert.title}
                  </h4>
                  <p className="text-xs font-medium text-[var(--accent-ice)]">{cert.issuer}</p>
                  <p className="font-mono-code text-[11px] text-[var(--text-muted)]">
                    {cert.detail}
                  </p>
                </div>

                {cert.image ? (
                  <button
                    type="button"
                    onClick={() =>
                      onInspectCertificate(
                        {
                          src: cert.image!,
                          title: cert.title,
                          caption: `${cert.issuer} · ${cert.detail}`,
                          tag: cert.badge,
                        },
                        'Verified Certificate'
                      )
                    }
                    className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg)]/75 px-3.5 py-2 text-xs font-semibold text-[var(--accent)] transition hover:bg-[var(--btn-primary-bg)] hover:text-[var(--btn-primary-fg)]"
                  >
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                    Inspect Certificate Scan
                  </button>
                ) : (
                  <span className="mt-4 inline-block rounded-full border border-[var(--border)] bg-[var(--bg)]/50 px-3 py-1 text-center font-mono-code text-[10px] text-[var(--text-muted)]">
                    Text-Only Completion Record
                  </span>
                )}
              </article>
            ))}
          </div>
        </div>

        {/* Internship Completion Certificates */}
        <div className="mt-10 space-y-4">
          <h3 className="inline-flex items-center gap-2 font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--text)]">
            <BadgeCheck className="h-4 w-4 text-[var(--accent-emerald)]" aria-hidden="true" />
            Internship Completion Certificates ({internships.length})
          </h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {internships.map((cert) => (
              <article
                key={cert.id}
                className="holo-glass flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <span className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--accent-emerald)]">
                    {cert.badge}
                  </span>
                  <h4 className="font-display text-base font-bold text-[var(--text)]">
                    {cert.title}
                  </h4>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {cert.issuer} · <span className="font-mono-code">{cert.detail}</span>
                  </p>
                </div>

                {cert.image && (
                  <button
                    type="button"
                    onClick={() =>
                      onInspectCertificate(
                        {
                          src: cert.image!,
                          title: cert.title,
                          caption: `${cert.issuer} · ${cert.detail}`,
                          tag: cert.badge,
                        },
                        'Internship Completion Certificate'
                      )
                    }
                    className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[var(--border-strong)] bg-[var(--bg)]/75 px-3.5 py-2 text-xs font-semibold text-[var(--accent-emerald)] transition hover:border-[var(--accent-emerald)] sm:self-center"
                  >
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                    Inspect Certificate
                  </button>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
