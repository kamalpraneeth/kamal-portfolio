'use client';

import React, { useRef, useState } from 'react';
import { Bot, Download, ExternalLink, Send, Sparkles, X } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '@/data/portfolio';
import { answerPortfolioQuestion, KAI_SUGGESTIONS, type KaiLinkAction } from '@/lib/kai';

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
  mode?: 'groq-live' | 'grounded-local';
  links?: KaiLinkAction[];
}

export function KaiAssistant({ defaultOpen = false }: { defaultOpen?: boolean } = {}) {
  const [open, setOpen] = useState(defaultOpen);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const seqRef = useRef(0);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      mode: 'grounded-local',
      text: 'Hello! I am KAI, Batchu Kamal Praneeth’s portfolio assistant. Ask me about PredictIQ, EKIA, ServiceNow AIOps, AWS Terraform proof, Power BI, internships, certifications, or resume downloads.',
    },
  ]);

  const submitQuery = async (queryText: string) => {
    const clean = queryText.trim();
    if (!clean || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${++seqRef.current}`,
      role: 'user',
      text: clean,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/kai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: clean }),
      });

      if (!res.ok) {
        const local = answerPortfolioQuestion(clean);
        setMessages((prev) => [
          ...prev,
          { id: `a-${++seqRef.current}`, role: 'assistant', text: local.reply, mode: 'grounded-local', links: local.links },
        ]);
      } else {
        const data = (await res.json()) as {
          reply: string;
          mode?: 'groq-live' | 'grounded-local';
          links?: KaiLinkAction[];
        };
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${++seqRef.current}`,
            role: 'assistant',
            text: data.reply,
            mode: data.mode ?? 'grounded-local',
            links: data.links,
          },
        ]);
      }
    } catch {
      const local = answerPortfolioQuestion(clean);
      setMessages((prev) => [
        ...prev,
        { id: `a-${++seqRef.current}`, role: 'assistant', text: local.reply, mode: 'grounded-local', links: local.links },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? 'Close Ask KAI assistant' : 'Ask KAI portfolio assistant'}
        className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--btn-primary-bg)] px-4 py-2.5 text-xs font-semibold text-[var(--btn-primary-fg)] shadow-xl transition hover:opacity-95 sm:bottom-6 sm:right-6"
      >
        <Sparkles className="h-4 w-4" aria-hidden="true" />
        <span>{open ? 'Close KAI' : 'Ask KAI'}</span>
      </button>

      {open && (
        <aside
          aria-label="KAI Holographic Intelligence Assistant"
          className="holo-glass fixed bottom-16 right-4 z-40 flex h-[min(560px,calc(100vh-110px))] w-[min(410px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl shadow-2xl backdrop-blur-md sm:bottom-20 sm:right-6"
        >
          <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg-elev)]/90 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] text-[var(--accent)]">
                <Bot className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-sm font-bold text-[var(--text)]">Ask KAI</h3>
                <p className="font-mono-code text-[10px] text-[var(--accent)]">
                  Holographic Intelligence Assistant
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close KAI drawer"
              className="rounded-lg p-1 text-[var(--text-muted)] hover:text-[var(--text)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-3.5 text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`rounded-xl p-3 ${
                  msg.role === 'user'
                    ? 'ml-8 bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)]'
                    : 'mr-4 border border-[var(--border)] bg-[var(--bg-elev)] text-[var(--text-secondary)]'
                }`}
              >
                <p className="whitespace-pre-line leading-relaxed">{msg.text}</p>
                {msg.links && msg.links.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {msg.links.map((lk) =>
                      lk.external ? (
                        <a
                          key={lk.label}
                          href={lk.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-md border border-[var(--border-strong)] px-2 py-1 text-[11px] font-medium text-[var(--accent)] hover:underline"
                        >
                          {lk.label}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      ) : lk.download ? (
                        <a
                          key={lk.label}
                          href={lk.href}
                          download={PORTFOLIO_PROFILE.resumeFile}
                          className="inline-flex items-center gap-1 rounded-md bg-[var(--btn-primary-bg)] px-2 py-1 text-[11px] font-medium text-[var(--btn-primary-fg)]"
                        >
                          <Download className="h-3 w-3" />
                          {lk.label}
                        </a>
                      ) : (
                        <a
                          key={lk.label}
                          href={lk.href}
                          onClick={() => setOpen(false)}
                          className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] px-2 py-1 text-[11px] font-medium text-[var(--text)]"
                        >
                          {lk.label}
                        </a>
                      )
                    )}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="mr-8 rounded-xl border border-[var(--border)] bg-[var(--bg-elev)] p-3 text-xs text-[var(--text-muted)]">
                Searching verified portfolio context...
              </div>
            )}
          </div>

          {/* Quick Suggestion Chips */}
          <div className="flex gap-1.5 overflow-x-auto border-t border-[var(--border)] px-3 py-2">
            {KAI_SUGGESTIONS.slice(0, 4).map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => submitQuery(q)}
                className="shrink-0 rounded-full border border-[var(--border)] bg-[var(--bg-elev)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text)]"
              >
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              submitQuery(input);
            }}
            className="flex items-center gap-2 border-t border-[var(--border)] bg-[var(--bg-elev)] p-2.5"
          >
            <input
              type="text"
              value={input}
              maxLength={280}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about AWS, EKIA, Power BI, certs..."
              aria-label="Ask KAI a portfolio question"
              className="flex-1 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message to KAI"
              className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)] disabled:opacity-40"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </aside>
      )}
    </>
  );
}
