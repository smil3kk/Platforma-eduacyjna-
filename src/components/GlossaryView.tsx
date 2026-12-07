import { BookMarked, Search, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo, useState } from 'react';
import type { GlossaryTerm } from '../types/math.ts';
import { filterGlossaryTerms } from '../utils/studyProgress.ts';
import { MathText } from './MathText.tsx';

interface GlossaryViewProps {
  terms: GlossaryTerm[];
}

export function GlossaryView({ terms }: GlossaryViewProps) {
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('wszystkie');

  const categories = useMemo(
    () => Array.from(new Set(terms.map((t) => t.category))),
    [terms],
  );

  const filteredTerms = useMemo(
    () => filterGlossaryTerms(terms, query, categoryFilter),
    [terms, query, categoryFilter],
  );

  return (
    <motion.section
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto w-full max-w-4xl pb-16"
    >
      <header className="rounded-2xl border border-violet-200/90 bg-gradient-to-br from-violet-50/75 via-fuchsia-50/35 to-white p-6 shadow-[0_2px_10px_rgba(124,58,237,0.05)] dark:border-violet-500/35 dark:from-violet-950/40 dark:via-fuchsia-950/20 dark:to-[#131D33]">
        <div className="flex items-center gap-2 text-xs font-semibold text-violet-700 dark:text-violet-300">
          <BookMarked className="h-4 w-4" aria-hidden="true" />
          <span>Trudne słowa po ludzku · {filteredTerms.length} pojęć</span>
        </div>
        <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-violet-950 dark:text-violet-100 sm:text-3xl">
          Mały słowniczek matematyczny
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Jeśli podczas nauki trafisz na obce hasło (np. <strong>minor</strong>,{' '}
          <strong>tautologia</strong> albo <strong>macierz osobliwa</strong>), wpisz je
          tutaj — dostaniesz prostą definicję w 1–3 zdaniach i szybki przykład.
        </p>

        <div className="mt-5 space-y-3">
          <div className="relative max-w-md">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <label htmlFor="glossary-search-input" className="sr-only">
              Wyszukaj pojęcie w słowniczku
            </label>
            <input
              id="glossary-search-input"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Wpisz trudne słowo (np. minor, rząd, implikacja)..."
              className="w-full rounded-xl border border-violet-200 bg-white py-2.5 pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-600 focus:outline-none focus:ring-2 focus:ring-violet-500/20 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-100 dark:placeholder:text-slate-400"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Wyczyść wyszukiwanie w słowniczku"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Filtruj słowniczek według działu"
            className="flex flex-wrap items-center gap-1.5"
          >
            <button
              type="button"
              onClick={() => setCategoryFilter('wszystkie')}
              aria-pressed={categoryFilter === 'wszystkie'}
              className={`min-h-[36px] rounded-xl px-3 py-1.5 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-violet-600 ${
                categoryFilter === 'wszystkie'
                  ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-xs'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-violet-50/50 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              Wszystkie ({terms.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                aria-pressed={categoryFilter === cat}
                className={`min-h-[36px] rounded-xl px-3 py-1.5 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-violet-600 ${
                  categoryFilter === cat
                    ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-xs'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-violet-50/50 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </header>

      {filteredTerms.length === 0 ? (
        <div className="mt-7 rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600 dark:border-slate-700 dark:bg-[#131D33] dark:text-slate-300">
          Brak pojęć pasujących do hasła „{query}”.
        </div>
      ) : (
        <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredTerms.map((item) => (
            <article
              key={item.id}
              data-testid={`glossary-card-${item.id}`}
              className="flex flex-col rounded-2xl border border-violet-200/70 bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.04)] transition-all duration-150 hover:shadow-md dark:border-violet-500/30 dark:bg-[#131D33]"
            >
              <div className="text-xs font-semibold text-teal-700 dark:text-teal-300">
                {item.category}
              </div>
              <h2 className="mt-1 font-display text-base font-bold text-violet-950 dark:text-violet-200">
                <MathText text={item.term} className="text-violet-950 dark:text-violet-200" />
              </h2>
              <div className="study-prose-sm mt-2 flex-1 text-slate-700 dark:text-slate-300">
                <MathText text={item.simpleExplanation} />
              </div>
              {item.miniExample && (
                <div className="study-prose-sm mt-3.5 rounded-xl border border-teal-200/80 bg-teal-50/55 px-3.5 py-2.5 text-slate-800 dark:border-teal-500/35 dark:bg-teal-950/35 dark:text-slate-200">
                  <span className="font-bold text-teal-900 dark:text-teal-300">
                    Przykład:{' '}
                  </span>
                  <MathText text={item.miniExample} className="mt-0.5" />
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </motion.section>
  );
}
