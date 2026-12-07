import { ArrowUpRight, Search, Sigma, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo, useState } from 'react';
import type { Topic } from '../types/math.ts';
import { collectFormulaSheet } from '../utils/studyProgress.ts';
import { CopyButton } from './CopyButton.tsx';
import { MathBlock, MathText } from './MathText.tsx';

interface FormulaSheetViewProps {
  topics: Topic[];
  onOpenSubtopic: (subtopicId: string) => void;
  onNotify: (message: string) => void;
}

export function FormulaSheetView({
  topics,
  onOpenSubtopic,
  onNotify,
}: FormulaSheetViewProps) {
  const [query, setQuery] = useState('');
  const [topicFilter, setTopicFilter] = useState<string>('wszystkie');

  const formulas = useMemo(
    () => collectFormulaSheet(topics, query, topicFilter),
    [topics, query, topicFilter],
  );

  return (
    <motion.section
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto w-full max-w-4xl pb-16"
    >
      <header className="rounded-2xl border border-teal-200/90 bg-gradient-to-br from-teal-50/75 via-cyan-50/40 to-white p-6 shadow-[0_2px_10px_rgba(13,148,136,0.05)] dark:border-teal-500/35 dark:from-teal-950/40 dark:via-cyan-950/20 dark:to-[#131D33]">
        <div className="flex items-center gap-2 text-xs font-semibold text-teal-700 dark:text-teal-300">
          <Sigma className="h-4 w-4" aria-hidden="true" />
          <span>Zestawienie z Twoich materiałów · {formulas.length} wzorów</span>
        </div>
        <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-violet-950 dark:text-violet-100 sm:text-3xl">
          Karta wzorów
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Wszystkie najważniejsze wzory w jednym miejscu — przy każdym znajdziesz
          znaczenie symboli, podpowiedź <strong>kiedy go użyć</strong>, krótki przykład
          oraz przycisk szybkiego kopiowania.
        </p>

        {/* Search & Topic Filter Controls */}
        <div className="mt-5 space-y-3">
          <div className="relative max-w-md">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <label htmlFor="formula-search-input" className="sr-only">
              Szukaj wzoru
            </label>
            <input
              id="formula-search-input"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Szukaj wzoru (np. wyznacznik, odwrotna, logarytm)..."
              className="w-full rounded-xl border border-teal-200 bg-white py-2.5 pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-100 dark:placeholder:text-slate-400"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Wyczyść wyszukiwanie wzorów"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Filtruj kartę wzorów według działu"
            className="flex flex-wrap items-center gap-1.5"
          >
            <button
              type="button"
              onClick={() => setTopicFilter('wszystkie')}
              aria-pressed={topicFilter === 'wszystkie'}
              className={`min-h-[36px] rounded-xl px-3 py-1.5 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-teal-600 ${
                topicFilter === 'wszystkie'
                  ? 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-xs'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-teal-50/50 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              Wszystkie działy
            </button>
            {topics.map((topic) => (
              <button
                key={topic.id}
                type="button"
                onClick={() => setTopicFilter(topic.id)}
                aria-pressed={topicFilter === topic.id}
                className={`min-h-[36px] max-w-[260px] truncate rounded-xl px-3 py-1.5 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-teal-600 ${
                  topicFilter === topic.id
                    ? 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-xs'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-teal-50/50 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {topic.title}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Formula Cards */}
      <div className="mt-7 space-y-5">
        {formulas.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600 dark:border-slate-700 dark:bg-[#131D33] dark:text-slate-300">
            Nie znaleziono wzorów pasujących do wyszukiwania „{query}”.
          </div>
        ) : (
          formulas.map((formula) => (
            <article
              key={formula.id}
              data-testid={`formula-card-${formula.id}`}
              className="rounded-2xl border border-teal-200/80 bg-white p-6 shadow-[0_2px_8px_rgba(15,23,42,0.04)] transition-all duration-150 hover:shadow-md dark:border-teal-500/35 dark:bg-[#131D33]"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <span>{formula.topicTitle}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-num font-semibold text-teal-700 dark:text-teal-300">
                      Podpunkt {formula.subtopicCode}
                    </span>
                  </div>
                  <h2 className="mt-1.5 font-display text-lg font-bold text-violet-950 dark:text-violet-200">
                    {formula.label}
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <CopyButton
                    textToCopy={formula.latex}
                    label="Kopiuj wzór"
                    ariaLabel={`Kopiuj wzór: ${formula.label}`}
                    onCopied={() => onNotify(`Skopiowano wzór: ${formula.label}`)}
                  />
                  <button
                    type="button"
                    onClick={() => onOpenSubtopic(formula.subtopicId)}
                    className="inline-flex min-h-[36px] items-center gap-1 rounded-xl border border-indigo-200 bg-indigo-50/60 px-3 py-1.5 text-xs font-semibold text-[#1E3A8A] transition-colors hover:bg-indigo-100/70 dark:border-indigo-500/40 dark:bg-indigo-950/50 dark:text-indigo-200 dark:hover:bg-indigo-950 whitespace-nowrap shrink-0"
                  >
                    <span>Zobacz lekcję</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <MathBlock latex={formula.latex} className="mt-3.5" />

              <div className="mt-4 space-y-3 text-sm">
                <div>
                  <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Co oznaczają symbole?
                  </div>
                  <div className="study-prose-sm mt-1">
                    <MathText text={formula.symbolsExplanation} />
                  </div>
                </div>

                {formula.whenToUse && (
                  <div className="rounded-xl border border-teal-200 bg-teal-50/65 px-4 py-3 dark:border-teal-500/35 dark:bg-teal-950/35">
                    <div className="text-xs font-bold text-teal-900 dark:text-teal-300">
                      Kiedy stosujemy ten wzór?
                    </div>
                    <div className="study-prose-sm mt-1">
                      <MathText text={formula.whenToUse} />
                    </div>
                  </div>
                )}

                {formula.shortExample && (
                  <div className="rounded-xl border border-amber-200/90 bg-amber-50/60 px-4 py-3 dark:border-amber-500/35 dark:bg-amber-950/30">
                    <div className="text-xs font-bold text-amber-950 dark:text-amber-300">
                      Krótki przykład wykorzystania
                    </div>
                    <div className="study-prose-sm mt-1">
                      <MathText text={formula.shortExample} />
                    </div>
                  </div>
                )}
              </div>
            </article>
          ))
        )}
      </div>
    </motion.section>
  );
}
