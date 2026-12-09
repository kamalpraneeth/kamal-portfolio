'use client';

import React from 'react';
import { Briefcase, GraduationCap, Compass } from 'lucide-react';
import { PORTFOLIO_PROFILE, TARGET_ROLES } from '@/data/portfolio';

export function TimelinesSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-[var(--border)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Internships & Academics Two-Column Timeline */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Experience Column */}
          <div className="space-y-6 lg:col-span-6">
            <div>
              <p className="font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                Practical Internships
              </p>
              <h2
                id="experience-heading"
                className="mt-1 inline-flex items-center gap-2.5 font-display text-3xl font-bold tracking-tight text-[var(--text)]"
              >
                <Briefcase className="h-6 w-6 text-[var(--accent)]" aria-hidden="true" />
                Experience Timeline
              </h2>
            </div>

            <div className="space-y-4">
              {PORTFOLIO_PROFILE.experiences.map((exp) => (
                <article
                  key={exp.id}
                  className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-lg font-bold text-[var(--text)]">
                        {exp.role}
                      </h3>
                      <p className="text-xs font-semibold text-[var(--accent)]">
                        {exp.org} · {exp.location}
                      </p>
                    </div>
                    <span className="rounded-md border border-[var(--border)] bg-[var(--bg-elev)] px-2.5 py-1 font-mono-code text-[11px] text-[var(--text-secondary)]">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="mt-3 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {exp.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-[var(--border)] bg-[var(--bg-elev)] px-2 py-0.5 font-mono-code text-[10px] text-[var(--text-muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div id="education" className="space-y-6 lg:col-span-6">
            <div>
              <p className="font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                Academic Credentials
              </p>
              <h2 className="mt-1 inline-flex items-center gap-2.5 font-display text-3xl font-bold tracking-tight text-[var(--text)]">
                <GraduationCap className="h-6 w-6 text-[var(--accent)]" aria-hidden="true" />
                Education Timeline
              </h2>
            </div>

            <div className="space-y-4">
              {PORTFOLIO_PROFILE.education.map((edu) => (
                <article
                  key={edu.id}
                  className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <span className="font-mono-code text-[11px] uppercase text-[var(--text-muted)]">
                        {edu.level}
                      </span>
                      <h3 className="mt-0.5 font-display text-lg font-bold text-[var(--text)]">
                        {edu.degree}
                      </h3>
                      <p className="text-xs font-medium text-[var(--accent)]">
                        {edu.institution}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="block rounded-md border border-[var(--border)] bg-[var(--bg-elev)] px-2.5 py-1 font-mono-code text-[11px] font-semibold text-[var(--text)]">
                        {edu.grade}
                      </span>
                      <span className="mt-1 block font-mono-code text-[11px] text-[var(--text-muted)]">
                        {edu.period}
                      </span>
                    </div>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {edu.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Role Alignment Grid */}
        <div className="mt-14 rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                Entry-Level Role Alignment
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-[var(--text)]">
                Target Engineering Roles Backed by Project Evidence
              </h3>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TARGET_ROLES.map((item) => (
              <a
                key={item.role}
                href={item.anchor}
                className="group rounded-xl border border-[var(--border)] bg-[var(--bg-elev)] p-3.5 transition hover:border-[var(--accent)]"
              >
                <div className="font-display text-sm font-bold text-[var(--text)] group-hover:text-[var(--accent)]">
                  {item.role}
                </div>
                <div className="mt-1 text-xs text-[var(--text-muted)]">{item.proof}</div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
