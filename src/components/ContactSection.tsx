'use client';

import React, { useState } from 'react';
import { Check, Copy, Download, Mail, MapPin, Phone, Send } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { PORTFOLIO_PROFILE } from '@/data/portfolio';

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formNotice, setFormNotice] = useState<string | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      setCopiedField(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = senderName.trim();
    const cleanEmail = senderEmail.trim();
    const cleanMsg = message.trim();

    if (cleanName.length < 2 || !cleanEmail.includes('@') || cleanMsg.length < 10) {
      setFormNotice('Please provide your name, a valid email address, and a brief message (10+ chars).');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${cleanName}`);
    const body = encodeURIComponent(`From: ${cleanName} (${cleanEmail})\n\n${cleanMsg}`);
    window.location.href = `mailto:${PORTFOLIO_PROFILE.email}?subject=${subject}&body=${body}`;
    setFormNotice('Opened your default mail client with your formatted message.');
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <div>
              <p className="font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                Recruiter &amp; Engineering Contact
              </p>
              <h2
                id="contact-heading"
                className="mt-1 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl"
              >
                Let&apos;s Connect
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                Actively seeking 2026 entry-level software engineering, AI/ML, generative AI, data
                analytics, cloud/MLOps, and ServiceNow engineering opportunities.
              </p>
            </div>

            <div className="space-y-3">
              {/* Email Card */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-4">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] font-medium text-[var(--text-muted)]">Direct Email</p>
                    <a
                      href={`mailto:${PORTFOLIO_PROFILE.email}`}
                      className="text-sm font-semibold text-[var(--text)] hover:text-[var(--accent)]"
                    >
                      {PORTFOLIO_PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PORTFOLIO_PROFILE.email, 'email')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-elev)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text)]"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              {/* Phone Card */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] font-medium text-[var(--text-muted)]">Phone</p>
                    <a
                      href={`tel:${PORTFOLIO_PROFILE.phone.replace(/\s+/g, '')}`}
                      className="font-mono-code text-sm font-semibold text-[var(--text)] hover:text-[var(--accent)]"
                    >
                      {PORTFOLIO_PROFILE.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PORTFOLIO_PROFILE.phone, 'phone')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-elev)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text)]"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              {/* Location & Direct Profiles */}
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
                <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                  <MapPin className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  {PORTFOLIO_PROFILE.location} · {PORTFOLIO_PROFILE.relocation}
                </div>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <a
                    href={PORTFOLIO_PROFILE.resumeUrl}
                    download={PORTFOLIO_PROFILE.resumeFile}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--btn-primary-bg)] px-4 py-2 text-xs font-semibold text-[var(--btn-primary-fg)]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Download Resume PDF
                  </a>
                  <a
                    href={PORTFOLIO_PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elev)] px-4 py-2 text-xs font-semibold text-[var(--text)]"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                  <a
                    href={PORTFOLIO_PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elev)] px-4 py-2 text-xs font-semibold text-[var(--text)]"
                  >
                    <LinkedInIcon className="h-3.5 w-3.5" />
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Direct Message Compose Form (Zero-Cost Client Mailto) */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-4 rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 lg:col-span-6"
          >
            <h3 className="font-display text-xl font-bold text-[var(--text)]">
              Send a Quick Note
            </h3>
            <p className="text-xs text-[var(--text-muted)]">
              Validates locally and opens your email client directly with pre-populated headers.
            </p>

            <div>
              <label htmlFor="contact-name" className="block text-xs font-semibold text-[var(--text)]">
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                maxLength={100}
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Recruiter or Hiring Manager"
                className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elev)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)]"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-xs font-semibold text-[var(--text)]">
                Your Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                maxLength={160}
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="name@company.com"
                className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elev)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)]"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-semibold text-[var(--text)]">
                Message / Opportunity Details
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                maxLength={1500}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Role details, interview availability, or engineering questions..."
                className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elev)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)]"
              />
            </div>

            {formNotice && (
              <p role="status" className="text-xs font-medium text-[var(--accent)]">
                {formNotice}
              </p>
            )}

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--btn-primary-bg)] px-5 py-2.5 text-xs font-semibold text-[var(--btn-primary-fg)] transition hover:opacity-90"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              Compose Email
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
