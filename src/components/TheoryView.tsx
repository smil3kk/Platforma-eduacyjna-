import {
  AlertTriangle,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Circle,
  Compass,
  Lightbulb,
  Sigma,
  Sparkles,
  Star,
} from 'lucide-react';
import { motion } from 'motion/react';
import type { Subtopic, Topic } from '../types/math.ts';
import type { AdjacentSubtopicInfo } from '../utils/studyProgress.ts';
import { CopyButton } from './CopyButton.tsx';
import { MathBlock, MathText } from './MathText.tsx';
import { SubtopicPager } from './SubtopicPager.tsx';

interface TheoryViewProps {
  topic: Topic;
  subtopic: Subtopic;
  adjacent: AdjacentSubtopicInfo;
  isMastered: boolean;
  isForReview: boolean;
  focusMode: boolean;
  onToggleMastered: (subtopicId: string) => void;
  onToggleReview: (subtopicId: string) => void;
  onGoToProblems: () => void;
  onSelectSubtopic: (subtopicId: string) => void;
  onNotify: (message: string) => void;
}

export function TheoryView({
  topic,
  subtopic,
  adjacent,
  isMastered,
  isForReview,
  focusMode,
  onToggleMastered,
  onToggleReview,
  onGoToProblems,
  onSelectSubtopic,
  onNotify,
}: TheoryViewProps) {
  const { theory } = subtopic;

  return (
    <motion.article
      key={subtopic.id}
      initial={focusMode ? false : { opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: focusMode ? 0 : 0.18, ease: [0.16, 1, 0.3, 1] }}
      className={`mx-auto w-full pb-16 ${focusMode ? 'max-w-3xl' : 'max-w-4xl'}`}
    >
      {/* Subtopic Header */}
      <header className="rounded-2xl border border-indigo-200/80 bg-gradient-to-br from-white via-indigo-50/40 to-violet-50/50 p-6 shadow-[0_2px_10px_rgba(30,58,138,0.04)] dark:border-indigo-500/30 dark:from-[#131D33] dark:via-indigo-950/35 dark:to-violet-950/30">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400">
          <span className="font-semibold text-[#1E3A8A] dark:text-sky-300">
            {topic.title}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-mono-num font-semibold text-teal-700 dark:text-teal-300">
            Podpunkt {subtopic.code}
          </span>
        </div>
        {subtopic.sourceRefs.length > 0 && (
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Źródła: {subtopic.sourceRefs.join(', ')}
          </div>
        )}

        <h1 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-violet-950 dark:text-violet-100 sm:text-3xl">
          {subtopic.code}. {subtopic.title}
        </h1>

        {subtopic.note && (
          <p className="mt-3 rounded-xl border border-orange-200 bg-orange-50/80 px-4 py-3 text-sm text-orange-950 dark:border-orange-500/35 dark:bg-orange-950/40 dark:text-orange-100">
            {subtopic.note}
          </p>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onToggleMastered(subtopic.id)}
            aria-pressed={isMastered}
            className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
              isMastered
                ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-500/50 dark:bg-emerald-950/60 dark:text-emerald-200 dark:hover:bg-emerald-950'
                : 'border-slate-300 bg-white text-slate-800 hover:border-emerald-300 hover:bg-emerald-50/40 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {isMastered ? (
              <>
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                Podpunkt opanowany
              </>
            ) : (
              <>
                <Circle className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                Oznacz jako opanowane
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onToggleReview(subtopic.id)}
            aria-pressed={isForReview}
            className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 ${
              isForReview
                ? 'border-orange-300 bg-orange-50 text-orange-900 hover:bg-orange-100 dark:border-orange-500/50 dark:bg-orange-950/60 dark:text-orange-200 dark:hover:bg-orange-950'
                : 'border-slate-300 bg-white text-slate-700 hover:border-orange-300 hover:bg-orange-50/60 hover:text-orange-900 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-orange-950/40'
            }`}
          >
            <Bookmark
              className={`h-4 w-4 shrink-0 ${
                isForReview
                  ? 'fill-orange-500 text-orange-600 dark:text-orange-400'
                  : 'text-orange-500'
              }`}
              aria-hidden="true"
            />
            {isForReview ? 'Na liście do powtórki' : 'Do powtórki'}
          </button>

          {subtopic.problems.length > 0 && (
            <button
              type="button"
              onClick={onGoToProblems}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#1E3A8A] via-blue-700 to-violet-700 px-4 py-2 text-sm font-semibold text-white shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:from-blue-800 hover:to-violet-800 hover:shadow-md whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <span>Przejdź do zadań ({subtopic.problems.length})</span>
              <ArrowRight className="h-4 w-4 shrink-0 text-teal-200" aria-hidden="true" />
            </button>
          )}
        </div>
      </header>

      {/* Exact 8-Part Didactic Structure with Semantic Color Coding */}
      <div className="mt-7 space-y-6">
        {/* 1. O co chodzi? (Blue + Violet Theory Card) */}
        <section className="rounded-2xl border border-indigo-200/90 bg-gradient-to-br from-white via-blue-50/35 to-violet-50/45 p-6 shadow-[0_2px_8px_rgba(15,23,42,0.04)] dark:border-indigo-500/35 dark:from-[#131D33] dark:via-blue-950/25 dark:to-violet-950/30">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-900/60 dark:text-violet-300">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
            </span>
            <h2 className="font-display text-lg font-bold text-violet-950 dark:text-violet-200">
              1. O co chodzi?
            </h2>
          </div>
          <div className="study-prose mt-3.5">
            <MathText text={theory.oCoChodzi} />
          </div>
        </section>

        {/* 2. Wyjaśnienie od podstaw (Blue + Violet Theory Card) */}
        <section className="rounded-2xl border border-blue-200/80 bg-white p-6 shadow-[0_2px_8px_rgba(15,23,42,0.04)] dark:border-blue-500/30 dark:bg-[#131D33]">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-[#1E3A8A] dark:bg-blue-900/60 dark:text-sky-300">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </span>
            <h2 className="font-display text-lg font-bold text-violet-950 dark:text-violet-200">
              2. Wyjaśnienie od podstaw
            </h2>
          </div>
          <ol className="mt-4 space-y-4">
            {theory.wyjasnienieOdPodstaw.map((paragraph, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3.5 border-b border-slate-100 pb-4 last:border-b-0 last:pb-0 dark:border-slate-800"
              >
                <span className="font-mono-num mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-violet-600 text-xs font-bold text-white shadow-xs">
                  {idx + 1}
                </span>
                <div className="study-prose min-w-0 flex-1">
                  <MathText text={paragraph} />
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* 3. Wzory (Turquoise Formula Card + Copy Formula buttons) */}
        {theory.wzory.length > 0 && (
          <section className="rounded-2xl border border-teal-300/80 bg-gradient-to-br from-teal-50/75 via-cyan-50/35 to-white p-6 shadow-[0_2px_8px_rgba(13,148,136,0.05)] dark:border-teal-500/40 dark:from-teal-950/40 dark:via-cyan-950/20 dark:to-[#131D33]">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-800 dark:bg-teal-900/70 dark:text-teal-200">
                <Sigma className="h-4 w-4" aria-hidden="true" />
              </span>
              <h2 className="font-display text-lg font-bold text-teal-950 dark:text-teal-200">
                3. Wzory i znaczenie symboli
              </h2>
            </div>
            <div className="mt-4 space-y-5">
              {theory.wzory.map((item, idx) => (
                <div
                  key={idx}
                  className="border-b border-teal-200/70 pb-5 last:border-b-0 last:pb-0 dark:border-teal-500/20"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-teal-950 dark:text-teal-200">
                      {item.label}
                    </h3>
                    <CopyButton
                      textToCopy={item.latex}
                      label="Kopiuj wzór"
                      ariaLabel={`Kopiuj wzór: ${item.label}`}
                      onCopied={() => onNotify(`Skopiowano wzór: ${item.label}`)}
                    />
                  </div>
                  <MathBlock latex={item.latex} className="mt-2.5" />
                  <div className="study-prose-sm mt-2.5 text-slate-700 dark:text-slate-300">
                    <MathText text={item.symbolsExplanation} />
                  </div>
                  {item.shortExample && (
                    <div className="study-prose-sm mt-2.5 rounded-xl border border-teal-200/80 bg-white/80 px-3.5 py-2.5 text-slate-800 dark:border-teal-500/30 dark:bg-[#0D172B]/80 dark:text-slate-200">
                      <span className="font-bold text-teal-900 dark:text-teal-300">
                        Szybki przykład:{' '}
                      </span>
                      <MathText text={item.shortExample} className="inline" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 4. Przykłady krok po kroku */}
        {theory.przyklady.length > 0 && (
          <section className="rounded-2xl border border-violet-200/90 bg-white p-6 shadow-[0_2px_8px_rgba(15,23,42,0.04)] dark:border-violet-500/35 dark:bg-[#131D33]">
            <h2 className="font-display text-lg font-bold text-violet-950 dark:text-violet-200">
              4. Przykłady krok po kroku ({theory.przyklady.length})
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Zobacz dokładnie, jak wykonujemy każde przekształcenie — od najprostszego
              startu aż po przykłady kolokwialne.
            </p>
            <div className="mt-5 space-y-7">
              {theory.przyklady.map((example, idx) => (
                <div
                  key={idx}
                  data-testid={`theory-example-${idx}`}
                  className="border-b border-slate-100 pb-6 last:border-b-0 last:pb-0 dark:border-slate-800"
                >
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-semibold">
                    <span
                      className={
                        example.isEducationalExample
                          ? 'text-teal-700 dark:text-teal-300'
                          : 'text-[#1E3A8A] dark:text-sky-300'
                      }
                    >
                      {example.isEducationalExample
                        ? 'Przykład edukacyjny'
                        : 'Przykład z Twoich materiałów'}
                    </span>
                    {example.difficultyLevel && (
                      <>
                        <span
                          aria-hidden="true"
                          className="text-slate-300 dark:text-slate-600"
                        >
                          ·
                        </span>
                        <span className="text-slate-600 dark:text-slate-400">
                          Poziom:{' '}
                          {example.difficultyLevel === 'podstawowy'
                            ? 'Podstawowy (od zera)'
                            : 'Rozszerzony'}
                        </span>
                      </>
                    )}
                  </div>

                  <h3 className="mt-1 font-display text-base font-bold text-slate-950 dark:text-white">
                    {example.title}
                  </h3>
                  <div className="study-prose mt-2.5 rounded-xl border border-indigo-200/80 bg-indigo-50/45 px-4 py-3 dark:border-indigo-500/35 dark:bg-indigo-950/35">
                    <MathText text={example.problem} />
                  </div>
                  <ol className="mt-4 space-y-3">
                    {example.steps.map((step, sIdx) => (
                      <li key={sIdx} className="study-prose flex items-start gap-3">
                        <span className="font-mono-num mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-teal-100 text-xs font-bold text-teal-900 dark:bg-teal-900/70 dark:text-teal-200">
                          {sIdx + 1}
                        </span>
                        <div className="min-w-0 flex-1">
                          <MathText text={step} />
                        </div>
                      </li>
                    ))}
                  </ol>

                  {example.howToRecognize && (
                    <div className="study-prose-sm mt-4 rounded-xl border border-teal-200 bg-teal-50/65 px-4 py-3 text-teal-950 dark:border-teal-500/35 dark:bg-teal-950/35 dark:text-teal-100">
                      <span className="font-bold text-teal-900 dark:text-teal-300">
                        Jak rozpoznać podobny typ zadania?{' '}
                      </span>
                      <MathText text={example.howToRecognize} className="mt-1" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 5. Kiedy stosujemy daną metodę? (Blue/Indigo Card) */}
        <section className="rounded-2xl border border-blue-200/80 bg-gradient-to-br from-blue-50/50 via-white to-indigo-50/40 p-6 shadow-[0_2px_8px_rgba(15,23,42,0.04)] dark:border-blue-500/35 dark:from-blue-950/30 dark:via-[#131D33] dark:to-indigo-950/25">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-sky-300">
              <Compass className="h-4 w-4" aria-hidden="true" />
            </span>
            <h2 className="font-display text-lg font-bold text-violet-950 dark:text-violet-200">
              5. Kiedy stosujemy daną metodę?
            </h2>
          </div>
          <ul className="study-prose mt-3.5 space-y-2.5">
            {theory.kiedyStosujemy.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="font-mono-num mt-0.5 shrink-0 text-xs font-bold text-teal-700 dark:text-teal-300">
                  →
                </span>
                <div className="min-w-0 flex-1">
                  <MathText text={item} />
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* 6. Co muszę zapamiętać? (YELLOW / AMBER — Ważne informacje!) */}
        <section
          data-testid="theory-important-box"
          className="rounded-2xl border border-amber-300/90 bg-gradient-to-br from-amber-50 via-yellow-50/90 to-amber-50/60 p-6 shadow-[0_2px_8px_rgba(217,119,6,0.06)] dark:border-amber-500/40 dark:from-amber-950/45 dark:via-yellow-950/30 dark:to-[#131D33]"
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-200/80 text-amber-900 dark:bg-amber-900/70 dark:text-amber-200">
              <Star className="h-4 w-4" aria-hidden="true" />
            </span>
            <h2 className="font-display text-lg font-bold text-amber-950 dark:text-amber-200">
              6. Co muszę zapamiętać?
            </h2>
          </div>
          <ul className="study-prose mt-3.5 space-y-2.5">
            {theory.coZapamietac.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="font-mono-num mt-0.5 shrink-0 text-xs font-bold text-amber-800 dark:text-amber-300">
                  0{idx + 1}.
                </span>
                <div className="min-w-0 flex-1">
                  <MathText text={item} />
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* 7. PROTIPY (GREEN) & 8. Najczęstsze błędy (ORANGE / RED) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-emerald-300/90 bg-gradient-to-br from-emerald-50 via-teal-50/40 to-emerald-50/75 p-6 shadow-[0_2px_8px_rgba(16,185,129,0.06)] dark:border-emerald-500/40 dark:from-emerald-950/45 dark:via-teal-950/25 dark:to-[#131D33]">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-200/80 text-emerald-900 dark:bg-emerald-900/70 dark:text-emerald-200">
                <Lightbulb className="h-4 w-4" aria-hidden="true" />
              </span>
              <h2 className="font-display text-lg font-bold text-emerald-950 dark:text-emerald-200">
                7. PROTIPY
              </h2>
            </div>
            <ul className="study-prose-sm mt-3.5 space-y-3">
              {theory.protipy.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="font-mono-num mt-0.5 shrink-0 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                    {idx + 1}.
                  </span>
                  <div className="min-w-0 flex-1">
                    <MathText text={tip} />
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-orange-300/90 bg-gradient-to-br from-orange-50 via-rose-50/55 to-orange-50/65 p-6 shadow-[0_2px_8px_rgba(234,88,12,0.06)] dark:border-orange-500/40 dark:from-orange-950/45 dark:via-rose-950/25 dark:to-[#131D33]">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-orange-200/80 text-orange-900 dark:bg-orange-900/70 dark:text-orange-200">
                <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              </span>
              <h2 className="font-display text-lg font-bold text-orange-950 dark:text-orange-200">
                8. Najczęstsze błędy i ostrzeżenia
              </h2>
            </div>
            <ul className="study-prose-sm mt-3.5 space-y-3">
              {theory.najczestszeBledy.map((mistake, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="font-mono-num mt-0.5 shrink-0 text-xs font-bold text-rose-700 dark:text-orange-300">
                    {idx + 1}.
                  </span>
                  <div className="min-w-0 flex-1">
                    <MathText text={mistake} />
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      {/* Prev / Next Subtopic Navigation */}
      <SubtopicPager adjacent={adjacent} onSelectSubtopic={onSelectSubtopic} />
    </motion.article>
  );
}
