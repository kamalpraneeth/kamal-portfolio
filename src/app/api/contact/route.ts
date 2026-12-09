import crypto from 'node:crypto';
import { NextResponse } from 'next/server';

const DESTINATION_EMAIL = 'kamalpraneethbatchu@gmail.com';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface RateBucket {
  count: number;
  resetAt: number;
}

const ipBuckets = new Map<string, RateBucket>();
const recentSignatures = new Map<string, number>();

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const DUPLICATE_TTL_MS = 5 * 60 * 1000;
const PROVIDER_TIMEOUT_MS = 8500;

export function resetContactGuardsForTests() {
  ipBuckets.clear();
  recentSignatures.clear();
}

function getClientIp(req: Request): string {
  const fwd = req.headers.get('x-forwarded-for');
  if (fwd) {
    const first = fwd.split(',')[0]?.trim();
    if (first) return first;
  }
  return req.headers.get('x-real-ip')?.trim() || '127.0.0.1';
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const bucket = ipBuckets.get(ip);
  if (!bucket || now > bucket.resetAt) {
    ipBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (bucket.count >= RATE_MAX_REQUESTS) {
    return false;
  }
  bucket.count += 1;
  return true;
}

function pruneExpiredSignatures(now: number) {
  for (const [key, expiresAt] of recentSignatures.entries()) {
    if (now > expiresAt) {
      recentSignatures.delete(key);
    }
  }
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request payload.' },
      { status: 400 }
    );
  }

  // Honeypot spam trap — bots often populate invisible URL/website inputs
  const honeypot = typeof body.website === 'string' ? body.website.trim() : '';
  if (honeypot.length > 0) {
    return NextResponse.json(
      { ok: false, error: 'Submission could not be verified.' },
      { status: 400 }
    );
  }

  const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const company = typeof body.company === 'string' ? body.company.trim() : '';
  const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  const fieldErrors: Record<string, string> = {};

  if (fullName.length < 2 || fullName.length > 100) {
    fieldErrors.fullName = 'Please enter your full name (2–100 characters).';
  }
  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    fieldErrors.email = 'Please enter a valid email address.';
  }
  if (company.length > 120) {
    fieldErrors.company = 'Company or organization must be 120 characters or fewer.';
  }
  if (subject.length < 3 || subject.length > 140) {
    fieldErrors.subject = 'Please enter a concise subject (3–140 characters).';
  }
  if (message.length < 10 || message.length > 2500) {
    fieldErrors.message = 'Please enter a message between 10 and 2,500 characters.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Please review the highlighted fields before sending.',
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const clientIp = getClientIp(req);
  if (!checkRateLimit(clientIp)) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Too many messages sent from this address recently. Please try again in a few minutes.',
      },
      { status: 429 }
    );
  }

  const now = Date.now();
  pruneExpiredSignatures(now);
  const signature = crypto
    .createHash('sha256')
    .update(`${email}|${subject.toLowerCase()}|${message}`)
    .digest('hex');

  const existingExpiry = recentSignatures.get(signature);
  if (existingExpiry && existingExpiry > now) {
    return NextResponse.json(
      {
        ok: false,
        error: 'This exact message was already submitted. No duplicate email was sent.',
      },
      { status: 409 }
    );
  }

  const timestampIso = new Date().toISOString();
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT?.trim();
  const web3formsKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();

  if (!resendApiKey && !formspreeEndpoint && !web3formsKey) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        error: `Direct message delivery is not yet active on this environment. Please email ${DESTINATION_EMAIL} directly.`,
      },
      { status: 503 }
    );
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), PROVIDER_TIMEOUT_MS);

  try {
    if (resendApiKey) {
      const fromHeader =
        process.env.CONTACT_FROM_EMAIL?.trim() || 'Portfolio Inquiry <onboarding@resend.dev>';

      const htmlBody = `
        <div style="font-family:Inter,Segoe UI,Arial,sans-serif;max-width:600px;margin:0 auto;color:#081426;">
          <h2 style="margin-bottom:12px;">New Portfolio Inquiry</h2>
          <p style="margin:4px 0;"><strong>Name:</strong> ${escapeHtml(fullName)}</p>
          <p style="margin:4px 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p style="margin:4px 0;"><strong>Company / Organization:</strong> ${escapeHtml(company || 'Not specified')}</p>
          <p style="margin:4px 0;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
          <p style="margin:4px 0;"><strong>Submitted (UTC):</strong> ${escapeHtml(timestampIso)}</p>
          <hr style="border:none;border-top:1px solid #cbd5e1;margin:16px 0;" />
          <p style="white-space:pre-wrap;line-height:1.6;">${escapeHtml(message)}</p>
        </div>
      `;

      const textBody = [
        'New Portfolio Inquiry',
        `Name: ${fullName}`,
        `Email: ${email}`,
        `Company / Organization: ${company || 'Not specified'}`,
        `Subject: ${subject}`,
        `Submitted (UTC): ${timestampIso}`,
        '',
        message,
      ].join('\n');

      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        signal: controller.signal,
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromHeader,
          to: [DESTINATION_EMAIL],
          reply_to: email,
          subject: `[Portfolio] ${subject} — ${fullName}`,
          html: htmlBody,
          text: textBody,
        }),
      });

      if (!res.ok) {
        return NextResponse.json(
          {
            ok: false,
            error: 'Unable to deliver your message right now. Please try again shortly or email directly.',
          },
          { status: 502 }
        );
      }
    } else if (web3formsKey) {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        signal: controller.signal,
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          access_key: web3formsKey,
          from_name: fullName,
          email,
          replyto: email,
          subject: `[Portfolio] ${subject} — ${fullName}`,
          message: `Company: ${company || 'Not specified'}\nSubmitted (UTC): ${timestampIso}\n\n${message}`,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { success?: boolean };
      if (!res.ok || !json.success) {
        return NextResponse.json(
          {
            ok: false,
            error: 'Unable to deliver your message right now. Please try again shortly or email directly.',
          },
          { status: 502 }
        );
      }
    } else if (formspreeEndpoint) {
      const res = await fetch(formspreeEndpoint, {
        method: 'POST',
        signal: controller.signal,
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: fullName,
          email,
          _replyto: email,
          company: company || 'Not specified',
          subject,
          _subject: `[Portfolio] ${subject} — ${fullName}`,
          message,
          submittedAt: timestampIso,
        }),
      });

      if (!res.ok) {
        return NextResponse.json(
          {
            ok: false,
            error: 'Unable to deliver your message right now. Please try again shortly or email directly.',
          },
          { status: 502 }
        );
      }
    } else if (web3formsKey) {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        signal: controller.signal,
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          access_key: web3formsKey,
          from_name: fullName,
          email,
          replyto: email,
          subject: `[Portfolio] ${subject} — ${fullName}`,
          message: `Company: ${company || 'Not specified'}\nSubmitted (UTC): ${timestampIso}\n\n${message}`,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { success?: boolean };
      if (!res.ok || !json.success) {
        return NextResponse.json(
          {
            ok: false,
            error: 'Unable to deliver your message right now. Please try again shortly or email directly.',
          },
          { status: 502 }
        );
      }
    }

    recentSignatures.set(signature, now + DUPLICATE_TTL_MS);

    return NextResponse.json(
      {
        ok: true,
        message: 'Thank you for reaching out. Your message has been submitted successfully.',
        submittedAt: timestampIso,
      },
      { status: 200 }
    );
  } catch (err) {
    const isAbort = err instanceof Error && err.name === 'AbortError';
    return NextResponse.json(
      {
        ok: false,
        error: isAbort
          ? 'Delivery timed out while contacting the mail server. Your message has been preserved—please retry.'
          : 'Network error while sending your message. Your message has been preserved—please retry.',
      },
      { status: isAbort ? 504 : 502 }
    );
  } finally {
    clearTimeout(timeout);
  }
}
