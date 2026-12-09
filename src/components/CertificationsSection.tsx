'use client';

import React from 'react';
import { Award, BadgeCheck, Expand } from 'lucide-react';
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
      className="border-b border-[var(--border)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-2">
          <p className="font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
            Verified Credentials
          </p>
          <h2
            id="certs-heading"
            className="font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl"
          >
            Certifications &amp; Internship Credentials
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Professional technical certifications are presented separately from internship
            completion certificates. Credential numbers and issuing authorities match the original
            uploaded certificates verbatim.
          </p>
        </div>

        {/* Professional Certifications */}
        <div className="mt-10 space-y-4">
          <h3 className="inline-flex items-center gap-2 font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--text)]">
            <Award className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            Professional &amp; Academic Certifications ({professional.length})
          </h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {professional.map((cert) => (
              <article
                key={cert.id}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-5"
              >
                <div className="space-y-2.5">
                  <span className="inline-block rounded-md border border-[var(--accent)]/35 bg-[var(--accent)]/10 px-2 py-0.5 font-mono-code text-[10px] font-semibold text-[var(--accent)]">
                    {cert.badge}
                  </span>
                  <h4 className="font-display text-lg font-bold text-[var(--text)]">
                    {cert.title}
                  </h4>
                  <p className="text-xs font-semibold text-[var(--text-secondary)]">{cert.issuer}</p>
                  <p className="font-mono-code text-[11px] text-[var(--text-muted)]">{cert.detail}</p>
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
                        'Verified Certificate'
                      )
                    }
                    className="mt-4 inline-flex items-center gap-1.5 self-start rounded-lg border border-[var(--border)] bg-[var(--bg-elev)] px-3 py-1.5 text-xs font-semibold text-[var(--accent)] transition hover:border-[var(--accent)]"
                  >
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                    Inspect Certificate Scan
                  </button>
                )}
              </article>
            ))}
          </div>
        </div>

        {/* Internship Completion Certificates */}
        <div className="mt-10 space-y-4">
          <h3 className="inline-flex items-center gap-2 font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--text)]">
            <BadgeCheck className="h-4 w-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
            Internship Completion Certificates ({internships.length})
          </h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {internships.map((cert) => (
              <article
                key={cert.id}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <span className="font-mono-code text-[10px] uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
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
                        'Internship Credential'
                      )
                    }
                    className="mt-3 inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-elev)] px-3 py-1.5 text-xs font-semibold text-[var(--accent)] hover:border-[var(--accent)] sm:mt-0"
                  >
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                    Inspect Scan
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
