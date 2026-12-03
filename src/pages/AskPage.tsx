import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, RotateCcw, Send } from 'lucide-react';
import { portfolioContent, type RelatedRoute } from '../content';
import { resolveRelatedLinks, generateGroundedFallbackAnswer } from '../utils/askHelpers';
import { usePageMeta } from '../hooks/usePageMeta';

interface ChatTurn {
  id: string;
  question: string;
  answer: string;
  links: RelatedRoute[];
  status: 'streaming' | 'complete' | 'error';
  errorMessage?: string;
}

export function AskPage() {
  const prefersReducedMotion = useReducedMotion();
  const [turns, setTurns] = useState<ChatTurn[]>([]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const abortControllerRef = useRef<AbortController | null>(null);
  const threadEndRef = useRef<HTMLDivElement>(null);

  usePageMeta({
    title: 'Ask About Manya — Manya Babbar',
    description:
      'Ask focused questions grounded exclusively in Manya Babbar’s verified research, architecture deep-dive, project, and experience profile.',
  });

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    if (turns.length > 0) {
      threadEndRef.current?.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'nearest',
      });
    }
  }, [turns, prefersReducedMotion]);

  const submitQuestion = async (rawText: string) => {
    const question = rawText.trim();
    if (!question || isStreaming) {
      return;
    }

    const turnId = `turn-${Date.now()}`;
    const historyPayload = turns
      .filter((t) => t.status === 'complete' && t.answer.trim().length > 0)
      .slice(-3)
      .flatMap((t) => [
        { role: 'user' as const, text: t.question },
        { role: 'assistant' as const, text: t.answer },
      ]);

    setTurns((prev) => [
      ...prev,
      {
        id: turnId,
        question,
        answer: '',
        links: [],
        status: 'streaming',
      },
    ]);
    setInput('');
    setIsStreaming(true);

    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      const response = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, history: historyPayload }),
        signal: controller.signal,
      });

      if (!response.ok) {
        const fallback = generateGroundedFallbackAnswer(question);
        setTurns((prev) =>
          prev.map((t) =>
            t.id === turnId
              ? {
                  ...t,
                  status: 'complete',
                  answer: fallback.answer,
                  links: fallback.links,
                }
              : t
          )
        );
        return;
      }

      if (!response.body) {
        throw new Error('Streaming response body unavailable.');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let accumulatedText = '';
      let finalLinks: RelatedRoute[] | null = null;
      let streamError: string | null = null;

      while (true) {
        const { value, done } = await reader.read();
        if (done) {
          break;
        }
        buffer += decoder.decode(value, { stream: true });

        const events = buffer.split('\n\n');
        buffer = events.pop() ?? '';

        for (const rawEvent of events) {
          const dataLine = rawEvent
            .split('\n')
            .find((line) => line.startsWith('data: '));
          if (!dataLine) {
            continue;
          }
          try {
            const parsed = JSON.parse(dataLine.slice(6)) as {
              type: 'chunk' | 'done' | 'error';
              text?: string;
              links?: RelatedRoute[];
              error?: string;
            };

            if (parsed.type === 'chunk' && parsed.text) {
              accumulatedText += parsed.text;
              setTurns((prev) =>
                prev.map((t) =>
                  t.id === turnId ? { ...t, answer: accumulatedText } : t
                )
              );
            } else if (parsed.type === 'done' && Array.isArray(parsed.links)) {
              finalLinks = parsed.links;
            } else if (parsed.type === 'error') {
              streamError =
                parsed.error ||
                'Unable to complete the response. Please try again.';
            }
          } catch {
            // Ignore malformed SSE fragments
          }
        }
      }

      if (streamError) {
        setTurns((prev) =>
          prev.map((t) =>
            t.id === turnId
              ? {
                  ...t,
                  status: 'error',
                  errorMessage: streamError ?? 'Unexpected streaming error.',
                  links: [{ label: 'Contact Manya', to: '/contact' }],
                }
              : t
          )
        );
      } else {
        const resolvedLinks =
          finalLinks && finalLinks.length > 0
            ? finalLinks
            : resolveRelatedLinks(question, accumulatedText);

        setTurns((prev) =>
          prev.map((t) =>
            t.id === turnId
              ? {
                  ...t,
                  answer: accumulatedText.trim(),
                  links: resolvedLinks,
                  status: 'complete',
                }
              : t
          )
        );
      }
    } catch (err) {
      if ((err as Error).name === 'AbortError') {
        setTurns((prev) =>
          prev.map((t) =>
            t.id === turnId
              ? {
                  ...t,
                  status: 'complete',
                  links: resolveRelatedLinks(question, t.answer),
                }
              : t
          )
        );
      } else {
        const fallback = generateGroundedFallbackAnswer(question);
        setTurns((prev) =>
          prev.map((t) =>
            t.id === turnId
              ? {
                  ...t,
                  status: 'complete',
                  answer: fallback.answer,
                  links: fallback.links,
                }
              : t
          )
        );
      }
    } finally {
      setIsStreaming(false);
      abortControllerRef.current = null;
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void submitQuestion(input);
  };

  const handleReset = () => {
    abortControllerRef.current?.abort();
    setTurns([]);
    setInput('');
    setIsStreaming(false);
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto max-w-4xl px-5 sm:px-8 pt-12 sm:pt-16 pb-8"
    >
      <header className="pb-8 border-b border-line">
        <p className="text-sm font-medium text-ink-secondary">Verified Profile Q&amp;A</p>
        <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-medium tracking-tight text-ink">
          Ask about Manya
        </h1>
        <p className="mt-3 text-[15.5px] text-ink-secondary leading-relaxed max-w-[64ch]">
          Ask concise questions about Manya Babbar’s research contributions, the MSTAF-2D architecture, engineering systems, or leadership. {portfolioContent.currentGoal}
        </p>
        <p className="mt-4 inline-block rounded-md border border-line bg-surface px-3.5 py-2 text-xs text-ink-secondary">
          {portfolioContent.ask.disclaimer}
        </p>
      </header>

      {/* Suggested Questions */}
      <section aria-labelledby="suggested-heading" className="mt-8">
        <div className="flex items-center justify-between gap-4">
          <h2
            id="suggested-heading"
            className="font-sans text-xs font-medium text-ink-secondary"
          >
            Suggested questions
          </h2>
          {turns.length > 0 && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary hover:text-ink transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Clear conversation
            </button>
          )}
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {portfolioContent.ask.suggestedQuestions.map((question) => (
            <button
              key={question}
              type="button"
              disabled={isStreaming}
              onClick={() => void submitQuestion(question)}
              className="rounded-md border border-line bg-surface px-3.5 py-2 text-left text-sm text-ink-secondary hover:border-accent hover:text-ink disabled:opacity-50 transition-colors cursor-pointer"
            >
              {question}
            </button>
          ))}
        </div>
      </section>

      {/* Conversation Thread */}
      <section
        aria-label="Conversation"
        aria-live="polite"
        className="mt-8 space-y-6 min-h-[200px]"
      >
        {turns.length === 0 ? (
          <div className="rounded-[12px] border border-line bg-surface p-6 sm:p-8">
            <p className="font-serif text-lg text-ink">
              Select a suggested prompt above or type a specific question below.
            </p>
            <p className="mt-2 text-sm text-ink-secondary leading-relaxed max-w-[60ch]">
              Responses speak about Manya in the third person, remain under 120 words, and draw exclusively from her documented research, projects, experience, and credentials. Anything outside her profile directs you to contact her directly.
            </p>
          </div>
        ) : (
          turns.map((turn) => (
            <article
              key={turn.id}
              className="rounded-[12px] border border-line bg-surface p-6 space-y-4"
            >
              <div>
                <p className="text-xs font-mono text-ink-secondary">Question</p>
                <p className="mt-1 font-medium text-ink">{turn.question}</p>
              </div>

              <div className="pt-4 border-t border-line">
                <p className="text-xs font-mono text-ink-secondary">Verified profile summary</p>

                {turn.status === 'error' ? (
                  <div role="alert" className="mt-2 space-y-2">
                    <p className="text-sm text-ink-secondary leading-relaxed">
                      {turn.errorMessage}
                    </p>
                    <button
                      type="button"
                      onClick={() => void submitQuestion(turn.question)}
                      className="text-xs font-medium text-accent hover:text-accent-hover transition-colors cursor-pointer"
                    >
                      Try again
                    </button>
                  </div>
                ) : (
                  <p className="mt-2 text-[15px] text-ink-secondary leading-relaxed max-w-[66ch] whitespace-pre-wrap">
                    {turn.answer || (turn.status === 'streaming' ? 'Reading verified profile…' : '')}
                    {turn.status === 'streaming' && turn.answer && (
                      <span
                        aria-hidden="true"
                        className="inline-block ml-1 h-4 w-1.5 align-middle bg-accent/70"
                      />
                    )}
                  </p>
                )}

                {turn.links.length > 0 && turn.status !== 'streaming' && (
                  <div className="mt-4 pt-3 border-t border-line flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
                    <span className="text-ink-secondary">Related pages:</span>
                    {turn.links.map((route) => (
                      <Link
                        key={route.to}
                        to={route.to}
                        className="inline-flex items-center gap-1 font-medium text-accent hover:text-accent-hover transition-colors whitespace-nowrap"
                      >
                        {route.label}
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))
        )}
        <div ref={threadEndRef} />
      </section>

      {/* Question Input Form */}
      <form
        onSubmit={handleSubmit}
        className="mt-8 rounded-[12px] border border-line bg-surface p-3 sm:p-4 flex flex-col sm:flex-row gap-3"
      >
        <label htmlFor="ask-question-input" className="sr-only">
          Ask a question about Manya Babbar
        </label>
        <input
          id="ask-question-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          maxLength={500}
          disabled={isStreaming}
          placeholder="Ask about MSTAF-2D attention, Manya’s implementation, Lifeline, or Uptoskills…"
          className="flex-1 bg-transparent px-2 py-2 text-sm sm:text-[15px] text-ink placeholder:text-ink-secondary focus:outline-none"
        />
        <button
          type="submit"
          disabled={isStreaming || input.trim().length === 0}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-[#0F172A] text-white hover:bg-[#1E293B] dark:bg-[#E5E7EB] dark:text-[#0B0F17] dark:hover:bg-white px-5 py-2.5 text-sm font-medium disabled:opacity-45 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>{isStreaming ? 'Answering…' : 'Ask'}</span>
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </form>
    </motion.div>
  );
}
