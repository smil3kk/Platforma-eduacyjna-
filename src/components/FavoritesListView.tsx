import { ArrowRight, Heart, HeartOff } from 'lucide-react';
import { motion } from 'motion/react';
import type { ReviewProblemEntry } from '../utils/studyProgress.ts';
import { getDifficultyLabel } from '../utils/studyProgress.ts';
import { MathText } from './MathText.tsx';

interface FavoritesListViewProps {
  favoriteProblems: ReviewProblemEntry[];
  onOpenProblemInTasks: (subtopicId: string, problemId: string) => void;
  onRemoveFavorite: (problemId: string) => void;
  onClose: () => void;
}

export function FavoritesListView({
  favoriteProblems,
  onOpenProblemInTasks,
  onRemoveFavorite,
  onClose,
}: FavoritesListViewProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto w-full max-w-4xl pb-16"
    >
      <header className="border-b border-slate-200 pb-6 dark:border-slate-800">
        <p className="text-xs font-semibold text-pink-700 dark:text-pink-300">
          Twoja kolekcja ulubionych · {favoriteProblems.length}{' '}
          {favoriteProblems.length === 1 ? 'zadanie' : 'zadań'}
        </p>
        <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-violet-950 dark:text-violet-200 sm:text-3xl">
          Ulubione zadania
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Tutaj trafiają zadania oznaczone serduszkiem <strong>„Ulubione”</strong> — np.
          kluczowe zadania egzaminacyjne lub świetne wzorce rozwiązań, do których chcesz
          szybko zaglądać.
        </p>

        <div className="mt-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-[#131D33] dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Wróć do aktualnej lekcji
          </button>
        </div>
      </header>

      {favoriteProblems.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-pink-200 bg-gradient-to-br from-pink-50 via-rose-50/60 to-white p-8 text-center dark:border-pink-500/35 dark:from-pink-950/35 dark:via-rose-950/20 dark:to-[#131D33]">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-pink-100 text-pink-600 dark:bg-pink-900/50 dark:text-pink-300">
            <Heart className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="mt-4 font-display text-lg font-bold text-pink-950 dark:text-pink-200">
            Nie masz jeszcze ulubionych zadań
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            Kliknij ikonę serduszka <strong>„Ulubione”</strong> przy wybranym zadaniu w
            zakładce <strong>ZADANIA</strong>, aby zapisać je tutaj na szybki powrót.
          </p>
        </div>
      ) : (
        <ul className="mt-7 space-y-4">
          {favoriteProblems.map(({ subtopic, problem }) => (
            <li
              key={problem.id}
              data-testid={`favorite-problem-${problem.id}`}
              className="rounded-2xl border border-pink-200/90 bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.04)] transition-all duration-150 hover:shadow-md dark:border-pink-500/35 dark:bg-[#131D33]"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <span className="font-mono-num font-bold text-slate-900 dark:text-white">
                      {problem.numberLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-pink-700 dark:text-pink-300">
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
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-gradient-to-r from-pink-600 to-rose-600 px-3.5 py-2 text-xs font-semibold text-white transition-all hover:from-pink-700 hover:to-rose-700 whitespace-nowrap"
                  >
                    <span>Rozwiąż zadanie</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveFavorite(problem.id)}
                    aria-label={`Usuń ${problem.numberLabel} z ulubionych`}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-pink-50 hover:text-pink-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-pink-950/50 dark:hover:text-pink-200 whitespace-nowrap"
                  >
                    <HeartOff className="h-4 w-4" aria-hidden="true" />
                    <span>Usuń</span>
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </motion.section>
  );
}
