'use client';

import React from 'react';
import { Briefcase, Compass, GraduationCap } from 'lucide-react';
import { PORTFOLIO_PROFILE, TARGET_ROLES } from '@/data/portfolio';

export function TimelinesSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative border-b border-[var(--border)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            Destination 06 · Professional Journey
          </p>
          <h2
            id="experience-heading"
            className="font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-5xl"
          >
            Orbital Timeline of Internships &amp; Education
          </h2>
        </div>

        {/* Orbital Timeline Split */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <h3 className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              <Briefcase className="h-4 w-4" aria-hidden="true" />
              Practical Internships
            </h3>

            <div className="relative space-y-8 border-l-2 border-[var(--border-strong)] pl-6">
              {PORTFOLIO_PROFILE.experiences.map((exp) => (
                <article key={exp.id} className="relative space-y-3">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-[var(--accent)] bg-[var(--bg)]"
                  />
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h4 className="font-display text-lg font-bold text-[var(--text)]">
                        {exp.role}
                      </h4>
                      <p className="text-xs font-semibold text-[var(--accent)]">
                        {exp.org} · {exp.location}
                      </p>
                    </div>
                    <span className="text-xs font-medium text-[var(--text-muted)]">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {exp.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-2.5 py-0.5 text-[11px] text-[var(--text-muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div id="education" className="space-y-6 lg:col-span-6">
            <h3 className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              Academic Credentials
            </h3>

            <div className="relative space-y-7 border-l-2 border-[var(--accent-violet)]/50 pl-6">
              {PORTFOLIO_PROFILE.education.map((edu) => (
                <article key={edu.id} className="relative space-y-2">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-[var(--accent-violet)] bg-[var(--bg)]"
                  />
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                        {edu.level}
                      </span>
                      <h4 className="mt-0.5 font-display text-lg font-bold text-[var(--text)]">
                        {edu.degree}
                      </h4>
                      <p className="text-xs font-medium text-[var(--accent)]">
                        {edu.institution}
                      </p>
                    </div>
                    <div className="text-right text-xs">
                      <span className="block font-semibold text-[var(--text)]">{edu.grade}</span>
                      <span className="mt-0.5 block text-[11px] text-[var(--text-muted)]">
                        {edu.period}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {edu.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Role Alignment */}
        <div className="mt-14 border-t border-[var(--border-strong)] pt-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            <Compass className="h-4 w-4" aria-hidden="true" />
            Engineering Capabilities &amp; Domain Readiness
          </div>
          <div className="mt-5 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {TARGET_ROLES.map((item) => (
              <a
                key={item.role}
                href={item.anchor}
                className="group border-l border-[var(--border-strong)] pl-3.5 transition hover:border-[var(--accent)]"
              >
                <div className="font-display text-sm font-bold text-[var(--text)] group-hover:text-[var(--accent)]">
                  {item.role}
                </div>
                <div className="mt-0.5 text-xs text-[var(--text-muted)]">{item.proof}</div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
