import { ArrowRight, Bookmark, BookmarkX, BookOpen, Calculator } from 'lucide-react';
import { motion } from 'motion/react';
import type {
  ReviewProblemEntry,
  ReviewSubtopicEntry,
} from '../utils/studyProgress.ts';
import { getDifficultyLabel } from '../utils/studyProgress.ts';
import { MathText } from './MathText.tsx';

interface ReviewListViewProps {
  reviewSubtopics: ReviewSubtopicEntry[];
  reviewProblems: ReviewProblemEntry[];
  onOpenSubtopicTheory: (subtopicId: string) => void;
  onOpenProblemInTasks: (subtopicId: string, problemId: string) => void;
  onRemoveSubtopicReview: (subtopicId: string) => void;
  onRemoveProblemReview: (problemId: string) => void;
  onCloseReview: () => void;
}

export function ReviewListView({
  reviewSubtopics,
  reviewProblems,
  onOpenSubtopicTheory,
  onOpenProblemInTasks,
  onRemoveSubtopicReview,
  onRemoveProblemReview,
  onCloseReview,
}: ReviewListViewProps) {
  const totalCount = reviewSubtopics.length + reviewProblems.length;

  return (
    <motion.section
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto w-full max-w-4xl pb-16"
    >
      <header className="rounded-2xl border border-orange-200/90 bg-gradient-to-br from-orange-50/80 via-amber-50/40 to-white p-6 shadow-[0_2px_10px_rgba(234,88,12,0.05)] dark:border-orange-500/35 dark:from-orange-950/40 dark:via-amber-950/20 dark:to-[#131D33]">
        <p className="text-xs font-semibold text-orange-700 dark:text-orange-300">
          Twoja osobista lista powtórkowa · {totalCount}{' '}
          {totalCount === 1 ? 'pozycja' : 'pozycji'}
        </p>
        <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-violet-950 dark:text-violet-100 sm:text-3xl">
          Do powtórki
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Tutaj zbierają się wszystkie tematy i zadania oznaczone przyciskiem{' '}
          <strong>„Do powtórki”</strong>. Wracaj do nich przed kolokwium, dopóki nie
          poczujesz pełnej pewności.
        </p>

        <div className="mt-4">
          <button
            type="button"
            onClick={onCloseReview}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Wróć do aktualnej lekcji
          </button>
        </div>
      </header>

      {totalCount === 0 ? (
        <div className="mt-8 rounded-2xl border border-orange-200 bg-gradient-to-br from-orange-50 via-amber-50/50 to-white p-8 text-center dark:border-orange-500/35 dark:from-orange-950/35 dark:via-amber-950/20 dark:to-[#131D33]">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 text-orange-600 dark:bg-orange-900/50 dark:text-orange-300">
            <Bookmark className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="mt-4 font-display text-lg font-bold text-orange-950 dark:text-orange-200">
            Lista „Do powtórki” jest na razie pusta
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            Gdy natrafisz na trudniejszy podpunkt w zakładce <strong>TEORIA</strong> lub
            wymagające zadanie w zakładce <strong>ZADANIA</strong>, kliknij przycisk{' '}
            <strong>„Do powtórki”</strong> — natychmiast pojawi się tutaj, żebyś mógł do
            niego szybko wrócić.
          </p>
        </div>
      ) : (
        <div className="mt-7 space-y-8">
          {/* Subtopics marked for review */}
          {reviewSubtopics.length > 0 && (
            <div>
              <div className="flex items-center gap-2 text-sm font-bold text-violet-900 dark:text-violet-200">
                <BookOpen className="h-4 w-4 text-teal-600 dark:text-teal-300" aria-hidden="true" />
                <h2>Tematy i podpunkty do powtórki ({reviewSubtopics.length})</h2>
              </div>
              <ul className="mt-3 space-y-3">
                {reviewSubtopics.map(({ topic, subtopic }) => (
                  <li
                    key={subtopic.id}
                    data-testid={`review-subtopic-${subtopic.id}`}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-orange-200/90 bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.04)] dark:border-orange-500/35 dark:bg-[#131D33]"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {topic.title} · Podpunkt {subtopic.code}
                      </div>
                      <div className="mt-1 font-display text-base font-bold text-slate-950 dark:text-white">
                        {subtopic.code}. {subtopic.title}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onOpenSubtopicTheory(subtopic.id)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#1E3A8A] to-violet-700 px-3.5 py-2 text-xs font-semibold text-white transition-all hover:from-blue-800 hover:to-violet-800 whitespace-nowrap"
                      >
                        <span>Otwórz teorię</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveSubtopicReview(subtopic.id)}
                        aria-label={`Usuń podpunkt ${subtopic.code} z listy do powtórki`}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-orange-50 hover:text-orange-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-orange-950/50 dark:hover:text-orange-200 whitespace-nowrap"
                      >
                        <BookmarkX className="h-4 w-4" aria-hidden="true" />
                        <span>Usuń</span>
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Problems marked for review */}
          {reviewProblems.length > 0 && (
            <div>
              <div className="flex items-center gap-2 text-sm font-bold text-violet-900 dark:text-violet-200">
                <Calculator className="h-4 w-4 text-teal-600 dark:text-teal-300" aria-hidden="true" />
                <h2>Zadania do powtórki ({reviewProblems.length})</h2>
              </div>
              <ul className="mt-3 space-y-3">
                {reviewProblems.map(({ subtopic, problem }) => (
                  <li
                    key={problem.id}
                    data-testid={`review-problem-${problem.id}`}
                    className="rounded-2xl border border-orange-200/90 bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.04)] dark:border-orange-500/35 dark:bg-[#131D33]"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                          <span className="font-mono-num font-bold text-slate-900 dark:text-white">
                            {problem.numberLabel}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-orange-700 dark:text-orange-300">
                            Poziom: {getDifficultyLabel(problem.difficulty)}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>
                            Podpunkt {subtopic.code}: {subtopic.title}
                          </span>
                        </div>
                        <div className="study-prose mt-2.5 text-slate-800 dark:text-slate-200">
                          <MathText text={problem.statement} />
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onOpenProblemInTasks(subtopic.id, problem.id)}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 px-3.5 py-2 text-xs font-semibold text-white transition-all hover:from-teal-700 hover:to-cyan-700 whitespace-nowrap"
                        >
                          <span>Rozwiąż zadanie</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveProblemReview(problem.id)}
                          aria-label={`Usuń ${problem.numberLabel} z listy do powtórki`}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-orange-50 hover:text-orange-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-orange-950/50 dark:hover:text-orange-200 whitespace-nowrap"
                        >
                          <BookmarkX className="h-4 w-4" aria-hidden="true" />
                          <span>Usuń</span>
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </motion.section>
  );
}
