'use client';

import React, { useState } from 'react';
import {
  CheckCircle2,
  Download,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  AlertCircle,
} from 'lucide-react';
import { PORTFOLIO_PROFILE } from '@/data/portfolio';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

const SUBJECT_PRESETS = [
  'Job Opportunity',
  'Project Collaboration',
  'Technical Discussion',
  'Freelance Opportunity',
  'General Inquiry',
] as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface FormState {
  fullName: string;
  email: string;
  company: string;
  subject: string;
  message: string;
  website: string; // Honeypot field
}

const INITIAL_FORM: FormState = {
  fullName: '',
  email: '',
  company: '',
  subject: '',
  message: '',
  website: '',
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [statusError, setStatusError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const updateField = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (statusError) setStatusError('');
  };

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    const name = form.fullName.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (name.length < 2 || name.length > 100) {
      errors.fullName = 'Please enter your full name (2–100 characters).';
    }
    if (!EMAIL_PATTERN.test(email) || email.length > 160) {
      errors.email = 'Please enter a valid email address.';
    }
    if (form.company.trim().length > 120) {
      errors.company = 'Company or organization must be 120 characters or fewer.';
    }
    if (subject.length < 3 || subject.length > 140) {
      errors.subject = 'Please specify a clear subject (3–140 characters).';
    }
    if (message.length < 10 || message.length > 2500) {
      errors.message = 'Please write a message between 10 and 2,500 characters.';
    }
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    setStatusError('');
    setSuccessMessage('');

    // Silent reject on honeypot fill
    if (form.website.trim().length > 0) {
      setStatusError('Unable to submit inquiry at this time.');
      return;
    }

    const errors = validateClient();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatusError('Please review the highlighted fields before sending.');
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          company: form.company.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          website: form.website.trim(),
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        configured?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      // Optional browser-side Web3Forms fallback when configured via env var
      const web3FormsKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim();
      if (response.status === 503 && data.configured === false && web3FormsKey) {
        const w3Res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: web3FormsKey,
            name: form.fullName.trim(),
            email: form.email.trim(),
            company: form.company.trim() || 'Not specified',
            subject: `[Portfolio] ${form.subject.trim()} — ${form.fullName.trim()}`,
            message: form.message.trim(),
            replyto: form.email.trim(),
            botcheck: '',
          }),
        });
        const w3Data = (await w3Res.json()) as { success?: boolean; message?: string };
        if (w3Res.ok && w3Data.success) {
          setSuccessMessage('Thank you for reaching out. Your message has been submitted successfully.');
          setForm(INITIAL_FORM);
          return;
        }
        setStatusError(
          w3Data.message || 'Unable to deliver your message right now. Your details have been kept—please retry.'
        );
        return;
      }

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setStatusError(
          data.error || 'Unable to deliver your message right now. Your details have been kept—please retry.'
        );
        return;
      }

      setSuccessMessage(
        data.message || 'Thank you for reaching out. Your message has been submitted successfully.'
      );
      setForm(INITIAL_FORM);
    } catch {
      setStatusError(
        'Network error while sending your message. Your details have been kept—please retry or email directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-20 pb-28 sm:py-28 sm:pb-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Direct Coordinates */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                Contact
              </p>
              <h2
                id="contact-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-5xl"
              >
                Let&apos;s Connect
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Have an opportunity, collaboration or question? Let&apos;s connect.
              </p>
            </div>

            <div className="space-y-3 border-y border-[var(--border)] py-5">
              <a
                href={`mailto:${PORTFOLIO_PROFILE.email}`}
                className="flex items-center gap-3 text-sm font-medium text-[var(--text)] transition hover:text-[var(--accent)]"
              >
                <Mail className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                {PORTFOLIO_PROFILE.email}
              </a>
              <a
                href={`tel:${PORTFOLIO_PROFILE.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 text-sm font-medium text-[var(--text)] transition hover:text-[var(--accent)]"
              >
                <Phone className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                {PORTFOLIO_PROFILE.phone}
              </a>
              <p className="flex items-center gap-3 text-sm text-[var(--text-secondary)]">
                <MapPin className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                {PORTFOLIO_PROFILE.location} · {PORTFOLIO_PROFILE.relocation}
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={PORTFOLIO_PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/80 px-4 py-2 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={PORTFOLIO_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/80 px-4 py-2 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                LinkedIn
              </a>
              <a
                href={PORTFOLIO_PROFILE.resumeUrl}
                download={PORTFOLIO_PROFILE.resumeFile}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--btn-primary-bg)] px-4 py-2 text-xs font-semibold text-[var(--btn-primary-fg)] transition hover:opacity-90"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Download Resume
              </a>
            </div>
          </div>

          {/* Real Server-Backed Direct Inquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-label="Direct inquiry contact form"
              className="space-y-4 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)]/85 p-6 backdrop-blur-sm sm:p-7"
            >
              <div>
                <h3 className="font-display text-lg font-bold text-[var(--text)]">
                  Send a Message
                </h3>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  Share details about a role, team, or engineering discussion below.
                </p>
              </div>

              {/* Hidden Spam Honeypot */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="c-website">Leave empty</label>
                <input
                  id="c-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => updateField('website', e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className="text-xs font-semibold text-[var(--text-secondary)]">
                    Full Name *
                  </label>
                  <input
                    id="c-name"
                    name="fullName"
                    type="text"
                    required
                    maxLength={100}
                    autoComplete="name"
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="e.g., Priya Nair"
                    aria-invalid={Boolean(fieldErrors.fullName)}
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elev)] px-3.5 py-2.5 text-sm text-[var(--text)] outline-none transition focus:border-[var(--accent)]"
                  />
                  {fieldErrors.fullName && (
                    <p className="mt-1 text-xs text-rose-400">{fieldErrors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="c-email" className="text-xs font-semibold text-[var(--text-secondary)]">
                    Email Address *
                  </label>
                  <input
                    id="c-email"
                    name="email"
                    type="email"
                    required
                    maxLength={160}
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="name@company.com"
                    aria-invalid={Boolean(fieldErrors.email)}
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elev)] px-3.5 py-2.5 text-sm text-[var(--text)] outline-none transition focus:border-[var(--accent)]"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1 text-xs text-rose-400">{fieldErrors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-company" className="text-xs font-semibold text-[var(--text-secondary)]">
                    Company or Organization
                  </label>
                  <input
                    id="c-company"
                    name="company"
                    type="text"
                    maxLength={120}
                    autoComplete="organization"
                    value={form.company}
                    onChange={(e) => updateField('company', e.target.value)}
                    placeholder="Optional"
                    aria-invalid={Boolean(fieldErrors.company)}
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elev)] px-3.5 py-2.5 text-sm text-[var(--text)] outline-none transition focus:border-[var(--accent)]"
                  />
                  {fieldErrors.company && (
                    <p className="mt-1 text-xs text-rose-400">{fieldErrors.company}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="c-subject" className="text-xs font-semibold text-[var(--text-secondary)]">
                    Subject *
                  </label>
                  <input
                    id="c-subject"
                    name="subject"
                    type="text"
                    required
                    maxLength={140}
                    value={form.subject}
                    onChange={(e) => updateField('subject', e.target.value)}
                    placeholder="e.g., AI/ML Engineer Opportunity"
                    aria-invalid={Boolean(fieldErrors.subject)}
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elev)] px-3.5 py-2.5 text-sm text-[var(--text)] outline-none transition focus:border-[var(--accent)]"
                  />
                  {fieldErrors.subject && (
                    <p className="mt-1 text-xs text-rose-400">{fieldErrors.subject}</p>
                  )}
                </div>
              </div>

              {/* Optional Subject Quick Categories */}
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Inquiry categories">
                {SUBJECT_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => updateField('subject', preset)}
                    className={`rounded-full px-3 py-1 text-[11px] font-medium transition ${
                      form.subject === preset
                        ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)]'
                        : 'border border-[var(--border)] bg-[var(--bg-elev)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text)]'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>

              <div>
                <label htmlFor="c-message" className="text-xs font-semibold text-[var(--text-secondary)]">
                  Message *
                </label>
                <textarea
                  id="c-message"
                  name="message"
                  rows={4}
                  required
                  maxLength={2500}
                  value={form.message}
                  onChange={(e) => updateField('message', e.target.value)}
                  placeholder="Share role details, collaboration scope, or technical questions..."
                  aria-invalid={Boolean(fieldErrors.message)}
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elev)] px-3.5 py-2.5 text-sm text-[var(--text)] outline-none transition focus:border-[var(--accent)]"
                />
                {fieldErrors.message && (
                  <p className="mt-1 text-xs text-rose-400">{fieldErrors.message}</p>
                )}
              </div>

              {statusError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3.5 py-2.5 text-xs font-medium text-rose-300"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{statusError}</span>
                </div>
              )}

              {successMessage && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2.5 text-xs font-medium text-emerald-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{successMessage}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-6 py-2.5 text-sm font-semibold text-[var(--btn-primary-fg)] transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Send Message
                    </>
                  )}
                </button>
                <span className="text-xs text-[var(--text-muted)]">
                  Fields marked * are required
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
