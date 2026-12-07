import { ArrowLeft, Heart, Upload } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import type {
  Difficulty,
  ProblemSolution,
  Subtopic,
  Topic,
} from '../types/math.ts';
import {
  countDifficulties,
  filterProblemsByDifficulty,
  type AdjacentSubtopicInfo,
} from '../utils/studyProgress.ts';
import { ProblemCard } from './ProblemCard.tsx';
import { SubtopicPager } from './SubtopicPager.tsx';

interface TasksViewProps {
  topic: Topic;
  subtopic: Subtopic;
  adjacent: AdjacentSubtopicInfo;
  completedProblemIds: string[];
  reviewProblemIds: string[];
  favoriteProblemIds: string[];
  highlightedProblemId?: string | null;
  focusMode: boolean;
  onToggleProblemCompleted: (problemId: string) => void;
  onToggleProblemReview: (problemId: string) => void;
  onToggleProblemFavorite: (problemId: string) => void;
  onSolutionLoaded: (problemId: string, solution: ProblemSolution) => void;
  onHintLoaded: (problemId: string, hint: string) => void;
  onBackToTheory: () => void;
  onSelectSubtopic: (subtopicId: string) => void;
  onOpenUpload: () => void;
  onNotify: (message: string) => void;
}

export function TasksView({
  topic,
  subtopic,
  adjacent,
  completedProblemIds,
  reviewProblemIds,
  favoriteProblemIds,
  highlightedProblemId = null,
  focusMode,
  onToggleProblemCompleted,
  onToggleProblemReview,
  onToggleProblemFavorite,
  onSolutionLoaded,
  onHintLoaded,
  onBackToTheory,
  onSelectSubtopic,
  onOpenUpload,
  onNotify,
}: TasksViewProps) {
  const [difficultyFilter, setDifficultyFilter] = useState<
    Difficulty | 'wszystkie' | 'ulubione'
  >('wszystkie');

  const counts = countDifficulties(subtopic.problems);
  const favoritesInSubtopic = subtopic.problems.filter((p) =>
    favoriteProblemIds.includes(p.id),
  ).length;

  const filteredProblems =
    difficultyFilter === 'ulubione'
      ? subtopic.problems.filter((p) => favoriteProblemIds.includes(p.id))
      : filterProblemsByDifficulty(subtopic.problems, difficultyFilter);

  const completedInSubtopic = subtopic.problems.filter((p) =>
    completedProblemIds.includes(p.id),
  ).length;

  const filterOptions = [
    {
      key: 'wszystkie' as const,
      label: `Wszystkie (${subtopic.problems.length})`,
      activeClass: 'bg-gradient-to-r from-[#1E3A8A] to-indigo-700 text-white shadow-xs',
    },
    {
      key: 'latwe' as const,
      label: `Łatwe (${counts.latwe})`,
      activeClass: 'bg-emerald-600 text-white shadow-xs',
    },
    {
      key: 'srednie' as const,
      label: `Średnie (${counts.srednie})`,
      activeClass: 'bg-orange-600 text-white shadow-xs',
    },
    {
      key: 'trudne' as const,
      label: `Trudne (${counts.trudne})`,
      activeClass: 'bg-gradient-to-r from-rose-600 to-purple-600 text-white shadow-xs',
    },
    {
      key: 'ulubione' as const,
      label: `Ulubione (${favoritesInSubtopic})`,
      activeClass: 'bg-gradient-to-r from-pink-600 to-rose-600 text-white shadow-xs',
    },
  ];

  return (
    <motion.div
      key={subtopic.id}
      initial={focusMode ? false : { opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: focusMode ? 0 : 0.18, ease: [0.16, 1, 0.3, 1] }}
      className={`mx-auto w-full pb-16 ${focusMode ? 'max-w-3xl' : 'max-w-4xl'}`}
    >
      <header className="rounded-2xl border border-indigo-200/80 bg-gradient-to-br from-white via-indigo-50/35 to-teal-50/45 p-6 shadow-[0_2px_10px_rgba(15,23,42,0.04)] dark:border-indigo-500/30 dark:from-[#131D33] dark:via-indigo-950/30 dark:to-teal-950/25">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400">
          <span className="font-semibold text-[#1E3A8A] dark:text-sky-300">
            {topic.title}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-mono-num font-semibold text-teal-700 dark:text-teal-300">
            Podpunkt {subtopic.code}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-mono-num">
            Wykonane: {completedInSubtopic}/{subtopic.problems.length}
          </span>
        </div>

        <h1 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-violet-950 dark:text-violet-100 sm:text-3xl">
          Zadania: {subtopic.code}. {subtopic.title}
        </h1>

        {subtopic.note && (
          <p className="mt-3 rounded-xl border border-orange-200 bg-orange-50/80 px-4 py-3 text-sm text-orange-950 dark:border-orange-500/35 dark:bg-orange-950/40 dark:text-orange-100">
            {subtopic.note}
          </p>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          {/* Interactive Difficulty & Favorites Filter Segmented Control */}
          <div
            role="group"
            aria-label="Filtruj zadania według poziomu trudności"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-slate-900/80"
          >
            {filterOptions.map((option) => (
              <button
                key={option.key}
                type="button"
                onClick={() => setDifficultyFilter(option.key)}
                aria-pressed={difficultyFilter === option.key}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-600 ${
                  difficultyFilter === option.key
                    ? option.activeClass
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                }`}
              >
                {option.key === 'ulubione' && (
                  <Heart className="h-3 w-3 shrink-0" aria-hidden="true" />
                )}
                <span>{option.label}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onBackToTheory}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-indigo-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#1E3A8A] transition-colors hover:bg-indigo-50 dark:border-indigo-500/40 dark:bg-slate-900 dark:text-indigo-200 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            Wróć do teorii
          </button>
        </div>
      </header>

      {/* Problems List */}
      <div className="mt-6 space-y-5">
        {subtopic.problems.length === 0 ? (
          <div className="rounded-2xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50/50 via-white to-teal-50/50 p-8 text-center dark:border-indigo-500/30 dark:from-indigo-950/35 dark:via-[#131D33] dark:to-teal-950/25">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100 text-[#1E3A8A] dark:bg-indigo-900/60 dark:text-indigo-200">
              <Upload className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-display text-lg font-bold text-violet-950 dark:text-violet-100">
              Brak osobnych zadań w materiałach dla tego podpunktu
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Zgodnie z zasadą wierności źródłom nie wymyślamy dodatkowych zadań. Możesz
              dodać własny plik PDF lub zdjęcie z zadaniami, a platforma natychmiast je
              dopisze.
            </p>
            <button
              type="button"
              onClick={onOpenUpload}
              className="mt-5 inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#1E3A8A] to-violet-700 px-4 py-2 text-xs font-semibold text-white transition-all hover:from-blue-800 hover:to-violet-800"
            >
              <Upload className="h-4 w-4 text-teal-200" aria-hidden="true" />
              Dodaj moje materiały
            </button>
          </div>
        ) : filteredProblems.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600 dark:border-slate-700 dark:bg-[#131D33] dark:text-slate-300">
            {difficultyFilter === 'ulubione'
              ? 'Nie masz jeszcze oznaczonych ulubionych zadań w tym podpunkcie.'
              : 'Brak zadań na wybranym poziomie trudności w tym podpunkcie.'}
          </div>
        ) : (
          filteredProblems.map((problem) => (
            <ProblemCard
              key={problem.id}
              problem={problem}
              isCompleted={completedProblemIds.includes(problem.id)}
              isForReview={reviewProblemIds.includes(problem.id)}
              isFavorite={favoriteProblemIds.includes(problem.id)}
              isHighlighted={highlightedProblemId === problem.id}
              focusMode={focusMode}
              onToggleCompleted={onToggleProblemCompleted}
              onToggleReview={onToggleProblemReview}
              onToggleFavorite={onToggleProblemFavorite}
              onSolutionLoaded={onSolutionLoaded}
              onHintLoaded={onHintLoaded}
              onNotify={onNotify}
            />
          ))
        )}
      </div>

      {/* Prev / Next Subtopic Navigation */}
      <SubtopicPager adjacent={adjacent} onSelectSubtopic={onSelectSubtopic} />
    </motion.div>
  );
}
