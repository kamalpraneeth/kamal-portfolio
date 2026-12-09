import { NextRequest, NextResponse } from 'next/server';
import {
  answerPortfolioQuestion,
  buildPortfolioSystemPrompt,
  isPromptInjectionAttempt,
} from '@/lib/kai';

interface RateBucket {
  count: number;
  resetAt: number;
}

interface CacheEntry {
  reply: string;
  mode: 'groq-live' | 'grounded-local';
  expiresAt: number;
}

const RATE_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 20;
const CACHE_TTL_MS = 10 * 60_000;
const MAX_CACHE_SIZE = 64;

const rateStore = new Map<string, RateBucket>();
const replyCache = new Map<string, CacheEntry>();

function getClientIp(req: NextRequest): string {
  const fwd = req.headers.get('x-forwarded-for');
  if (fwd) {
    return fwd.split(',')[0].trim();
  }
  return req.headers.get('x-real-ip') || 'anonymous';
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const bucket = rateStore.get(ip);
  if (!bucket || now > bucket.resetAt) {
    rateStore.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  if (bucket.count >= RATE_LIMIT_MAX) {
    return true;
  }
  bucket.count += 1;
  return false;
}

export async function POST(req: NextRequest) {
  let rawQuery = '';
  try {
    const body = (await req.json()) as { query?: unknown };
    if (typeof body?.query !== 'string') {
      return NextResponse.json({ error: 'Query string required.' }, { status: 400 });
    }
    rawQuery = body.query.trim().slice(0, 320);
  } catch {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 });
  }

  if (!rawQuery) {
    const fallback = answerPortfolioQuestion('');
    return NextResponse.json(fallback, { status: 200 });
  }

  const localFallback = answerPortfolioQuestion(rawQuery);

  if (isPromptInjectionAttempt(rawQuery)) {
    return NextResponse.json(localFallback, { status: 200 });
  }

  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        ...localFallback,
        rateLimited: true,
      },
      { status: 200 }
    );
  }

  const cacheKey = rawQuery.toLowerCase();
  const cached = replyCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return NextResponse.json({
      reply: cached.reply,
      mode: cached.mode,
      links: localFallback.links,
    });
  }

  const groqKey = process.env.GROQ_API_KEY?.trim();
  if (!groqKey) {
    return NextResponse.json(localFallback, { status: 200 });
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 6000);

  try {
    const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${groqKey}`,
      },
      body: JSON.stringify({
        model: 'llama-3.1-8b-instant',
        temperature: 0.2,
        max_tokens: 280,
        messages: [
          { role: 'system', content: buildPortfolioSystemPrompt() },
          { role: 'user', content: rawQuery },
        ],
      }),
      signal: controller.signal,
    });

    if (!groqRes.ok) {
      return NextResponse.json(localFallback, { status: 200 });
    }

    const data = (await groqRes.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const reply = data.choices?.[0]?.message?.content?.trim();

    if (!reply) {
      return NextResponse.json(localFallback, { status: 200 });
    }

    if (replyCache.size >= MAX_CACHE_SIZE) {
      const firstKey = replyCache.keys().next().value;
      if (firstKey) replyCache.delete(firstKey);
    }
    replyCache.set(cacheKey, {
      reply,
      mode: 'groq-live',
      expiresAt: Date.now() + CACHE_TTL_MS,
    });

    return NextResponse.json(
      {
        reply,
        mode: 'groq-live' as const,
        links: localFallback.links,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(localFallback, { status: 200 });
  } finally {
    clearTimeout(timer);
  }
}
