'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PORTFOLIO_PROFILE } from '@/data/portfolio';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { usePortfolioPrefs } from './ThemeProvider';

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
  website: string;
}

const INITIAL_FORM: FormState = {
  fullName: '',
  email: '',
  company: '',
  subject: '',
  message: '',
  website: '',
};

/**
 * Signature Holographic Message Transmission Particle Stream (§39):
 * Fires ONLY after verified HTTP 200 delivery confirmation.
 */
function TransmissionParticleStream({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active || !canvasRef.current) return;
    const canvas = canvasRef.current;
    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext('2d');
    } catch {
      return;
    }
    if (!ctx) return;

    let rafId = 0;
    const particles = Array.from({ length: 34 }, (_, i) => ({
      x: (i / 34) * canvas.width * 0.4,
      y: canvas.height / 2 + (Math.random() - 0.5) * 16,
      vx: 2.8 + Math.random() * 2.4,
      size: 1.5 + Math.random() * 2.2,
      alpha: 0.4 + Math.random() * 0.6,
    }));

    const draw = () => {
      rafId = requestAnimationFrame(draw);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Holographic conduit rail
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.25)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, canvas.height / 2);
      ctx.lineTo(canvas.width, canvas.height / 2);
      ctx.stroke();

      for (const p of particles) {
        p.x += p.vx;
        if (p.x > canvas.width) p.x = 0;
        ctx.fillStyle = `rgba(120, 232, 255, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    draw();
    return () => cancelAnimationFrame(rafId);
  }, [active]);

  if (!active) return null;

  return (
    <div aria-hidden="true" className="overflow-hidden rounded-lg border border-emerald-400/30 bg-[#030712]/70 px-3 py-1.5">
      <canvas ref={canvasRef} width={520} height={28} className="h-7 w-full" />
    </div>
  );
}

export function ContactSection() {
  const { reducedMotion } = usePortfolioPrefs();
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
          {/* Holographic Coordinates Panel */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                Environment 07 · Holographic Communication Station
              </p>
              <h2
                id="contact-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-5xl"
              >
                Let&apos;s Connect
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Have an opportunity, collaboration or question? I&apos;d be happy to hear from you.
              </p>
            </div>

            <div className="holo-glass space-y-3.5 rounded-2xl p-5">
              <a
                href={`mailto:${PORTFOLIO_PROFILE.email}`}
                className="flex items-center gap-3 text-sm font-medium text-[var(--text)] transition hover:text-[var(--accent)]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg)]/80 text-[var(--accent)]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                {PORTFOLIO_PROFILE.email}
              </a>
              <a
                href={`tel:${PORTFOLIO_PROFILE.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 text-sm font-medium text-[var(--text)] transition hover:text-[var(--accent)]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg)]/80 text-[var(--accent)]">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                {PORTFOLIO_PROFILE.phone}
              </a>
              <p className="flex items-center gap-3 text-sm text-[var(--text-secondary)]">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg)]/80 text-[var(--accent)]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                {PORTFOLIO_PROFILE.location} · {PORTFOLIO_PROFILE.relocation}
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={PORTFOLIO_PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elev)]/80 px-4 py-2 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={PORTFOLIO_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elev)]/80 px-4 py-2 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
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

          {/* Translucent Holographic Console Inquiry Terminal (Matches Reference 4 Bottom-Center) */}
          <div className="relative lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-label="Direct inquiry contact form"
              className="holo-glass relative space-y-4 overflow-hidden rounded-2xl border border-[var(--border-strong)] p-6 shadow-[0_0_38px_rgba(0,229,255,0.12)] sm:p-7"
            >
              {/* Subtle Illuminated Holographic Top Scanline, Corner Brackets & Orbital Reticle */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-3 h-4 w-4 border-l-2 border-t-2 border-[var(--accent)]/60"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-3 h-4 w-4 border-r-2 border-t-2 border-[var(--accent)]/60"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b-2 border-l-2 border-[var(--accent)]/45"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b-2 border-r-2 border-[var(--accent)]/45"
              />
              <svg
                aria-hidden="true"
                viewBox="0 0 180 180"
                className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 opacity-20"
              >
                <circle
                  cx="90"
                  cy="90"
                  r="66"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeDasharray="8 6"
                  className="text-[var(--accent)]"
                />
                <circle
                  cx="90"
                  cy="90"
                  r="48"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="14 8"
                  className="text-[var(--accent-ice)]"
                />
              </svg>
              {!reducedMotion && (
                <span
                  aria-hidden="true"
                  className="holo-scanline pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[var(--accent)]/5 to-transparent"
                />
              )}

              <div className="relative flex items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-lg font-bold text-[var(--text)]">
                    Direct Communication Terminal
                  </h3>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                    Send your message directly below—no external email client required.
                  </p>
                </div>
                <span className="hidden items-center gap-1.5 rounded border border-[var(--border-strong)] bg-[var(--bg)]/70 px-2.5 py-1 font-mono-code text-[10px] text-[var(--accent)] sm:inline-flex">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  SIGNAL_READY
                </span>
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
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg)]/85 px-3.5 py-2.5 text-sm text-[var(--text)] outline-none transition focus:border-[var(--accent)]"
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
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg)]/85 px-3.5 py-2.5 text-sm text-[var(--text)] outline-none transition focus:border-[var(--accent)]"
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
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg)]/85 px-3.5 py-2.5 text-sm text-[var(--text)] outline-none transition focus:border-[var(--accent)]"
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
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg)]/85 px-3.5 py-2.5 text-sm text-[var(--text)] outline-none transition focus:border-[var(--accent)]"
                  />
                  {fieldErrors.subject && (
                    <p className="mt-1 text-xs text-rose-400">{fieldErrors.subject}</p>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Inquiry categories">
                {SUBJECT_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => updateField('subject', preset)}
                    className={`rounded-full px-3 py-1 text-[11px] font-medium transition ${
                      form.subject === preset
                        ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)]'
                        : 'border border-[var(--border)] bg-[var(--bg)]/70 text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text)]'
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
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg)]/85 px-3.5 py-2.5 text-sm text-[var(--text)] outline-none transition focus:border-[var(--accent)]"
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
                <div className="space-y-2">
                  <TransmissionParticleStream active={!reducedMotion} />
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2.5 text-xs font-medium text-[var(--accent-emerald)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{successMessage}</span>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-6 py-2.5 text-sm font-semibold text-[var(--btn-primary-fg)] shadow-[0_0_20px_rgba(0,229,255,0.22)] transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Transmitting...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Send Message
                    </>
                  )}
                </button>
                <span className="text-[11px] text-[var(--text-muted)]">
                  Submitted details are used solely to respond to your inquiry.
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
