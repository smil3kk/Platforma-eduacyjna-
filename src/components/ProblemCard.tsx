import {
  AlertCircle,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Eye,
  EyeOff,
  Heart,
  Layers,
  Lightbulb,
  Loader2,
  RotateCcw,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo, useState } from 'react';
import type { MathProblem, ProblemSolution } from '../types/math.ts';
import {
  buildGuidedSolutionSteps,
  clampRevealedStepCount,
  type GuidedSolutionStep,
} from '../utils/solutionSteps.ts';
import { getDifficultyLabel } from '../utils/studyProgress.ts';
import { CopyButton } from './CopyButton.tsx';
import { MathBlock, MathText } from './MathText.tsx';

interface ProblemCardProps {
  problem: MathProblem;
  isCompleted: boolean;
  isForReview: boolean;
  isFavorite: boolean;
  isHighlighted?: boolean;
  focusMode?: boolean;
  onToggleCompleted: (problemId: string) => void;
  onToggleReview: (problemId: string) => void;
  onToggleFavorite: (problemId: string) => void;
  onSolutionLoaded: (problemId: string, solution: ProblemSolution) => void;
  onHintLoaded: (problemId: string, hint: string) => void;
  onNotify: (message: string) => void;
}

function getStepCardClasses(
  step: GuidedSolutionStep,
  isLatestActive: boolean,
): string {
  if (step.kind === 'answer') {
    return 'border-emerald-400/90 bg-gradient-to-br from-emerald-50 via-teal-50/60 to-emerald-50/75 shadow-[0_2px_8px_rgba(16,185,129,0.1)] dark:border-emerald-400/55 dark:from-emerald-950/60 dark:via-teal-950/35 dark:to-[#131D33]';
  }
  if (step.kind === 'protip') {
    return 'border-emerald-300/90 bg-gradient-to-br from-emerald-50 to-green-50/60 dark:border-emerald-500/40 dark:from-emerald-950/45 dark:to-[#131D33]';
  }
  if (step.kind === 'plain') {
    return 'border-amber-300/90 bg-gradient-to-br from-amber-50 via-yellow-50/80 to-amber-50/50 dark:border-amber-500/40 dark:from-amber-950/40 dark:via-yellow-950/25 dark:to-[#131D33]';
  }
  if (isLatestActive) {
    return 'border-teal-400/90 bg-gradient-to-br from-teal-50/65 via-cyan-50/35 to-white shadow-[0_2px_10px_rgba(13,148,136,0.1)] dark:border-teal-400/60 dark:from-teal-950/50 dark:via-cyan-950/30 dark:to-[#131D33]';
  }
  if (step.kind === 'calculation') {
    return 'border-indigo-200/80 bg-gradient-to-br from-indigo-50/35 via-white to-slate-50/70 dark:border-indigo-500/30 dark:from-indigo-950/30 dark:via-[#131D33] dark:to-slate-900/90';
  }
  return 'border-slate-200 bg-slate-50/75 dark:border-slate-700/80 dark:bg-slate-800/55';
}

function getStepHeaderColors(step: GuidedSolutionStep): {
  badge: string;
  title: string;
} {
  if (step.kind === 'answer' || step.kind === 'protip') {
    return {
      badge: 'text-emerald-800 dark:text-emerald-300',
      title: 'text-emerald-950 dark:text-emerald-100',
    };
  }
  if (step.kind === 'plain') {
    return {
      badge: 'text-amber-800 dark:text-amber-300',
      title: 'text-amber-950 dark:text-amber-100',
    };
  }
  return {
    badge: 'text-teal-700 dark:text-teal-300',
    title: 'text-violet-950 dark:text-violet-200',
  };
}

export function ProblemCard({
  problem,
  isCompleted,
  isForReview,
  isFavorite,
  isHighlighted = false,
  focusMode = false,
  onToggleCompleted,
  onToggleReview,
  onToggleFavorite,
  onSolutionLoaded,
  onHintLoaded,
  onNotify,
}: ProblemCardProps) {
  const [showHint, setShowHint] = useState(false);
  const [loadingHint, setLoadingHint] = useState(false);
  const [hintError, setHintError] = useState<string | null>(null);

  const [showSolution, setShowSolution] = useState(false);
  const [loadingSolution, setLoadingSolution] = useState(false);
  const [solutionError, setSolutionError] = useState<string | null>(null);
  const [revealedSteps, setRevealedSteps] = useState(1);

  const difficultyChipClasses =
    problem.difficulty === 'latwe'
      ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-950/55 dark:text-emerald-200'
      : problem.difficulty === 'srednie'
        ? 'border-orange-300 bg-orange-50 text-orange-800 dark:border-orange-500/40 dark:bg-orange-950/55 dark:text-orange-200'
        : 'border-rose-300 bg-gradient-to-r from-rose-50 to-purple-50 text-rose-800 dark:border-rose-500/45 dark:from-rose-950/55 dark:to-purple-950/55 dark:text-rose-200';

  const handleToggleHint = async () => {
    if (showHint) {
      setShowHint(false);
      return;
    }

    setShowHint(true);
    if (problem.hint) {
      return;
    }

    setLoadingHint(true);
    setHintError(null);
    try {
      const response = await fetch(`/api/problems/${encodeURIComponent(problem.id)}/hint`, {
        method: 'POST',
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Nie udało się pobrać wskazówki.');
      }
      onHintLoaded(problem.id, data.hint);
    } catch (err) {
      setHintError(
        err instanceof Error ? err.message : 'Błąd podczas pobierania wskazówki.',
      );
    } finally {
      setLoadingHint(false);
    }
  };

  const handleToggleSolution = async () => {
    if (showSolution) {
      setShowSolution(false);
      return;
    }

    // Always start guided mode from Step 1 so the student walks through step by step
    setRevealedSteps(1);
    setShowSolution(true);
    if (problem.solution) {
      return;
    }

    setLoadingSolution(true);
    setSolutionError(null);
    try {
      const response = await fetch(
        `/api/problems/${encodeURIComponent(problem.id)}/solution`,
        { method: 'POST' },
      );
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Nie udało się wygenerować rozwiązania.');
      }
      onSolutionLoaded(problem.id, data.solution);
    } catch (err) {
      setSolutionError(
        err instanceof Error ? err.message : 'Błąd podczas generowania rozwiązania.',
      );
    } finally {
      setLoadingSolution(false);
    }
  };

  const sol = problem.solution;
  const guidedSteps = useMemo(
    () => (sol ? buildGuidedSolutionSteps(sol) : []),
    [sol],
  );
  const totalSteps = guidedSteps.length;
  const safeRevealed = clampRevealedStepCount(revealedSteps, totalSteps);
  const visibleSteps = guidedSteps.slice(0, safeRevealed);
  const isAllRevealed = totalSteps > 0 && safeRevealed >= totalSteps;
  const stepProgressPercent =
    totalSteps > 0 ? Math.round((safeRevealed / totalSteps) * 100) : 0;

  return (
    <section
      id={`problem-card-${problem.id}`}
      data-testid={`problem-card-${problem.id}`}
      className={`rounded-2xl border bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-all duration-150 dark:bg-[#131D33] sm:p-6 ${
        isHighlighted
          ? 'border-teal-400 ring-2 ring-teal-500/25 dark:border-teal-400'
          : isCompleted
            ? 'border-emerald-300/90 dark:border-emerald-500/45'
            : isFavorite
              ? 'border-pink-300/90 dark:border-pink-500/45'
              : isForReview
                ? 'border-orange-300/90 dark:border-orange-500/45'
                : 'border-slate-200 dark:border-slate-700/80'
      }`}
    >
      {/* Card Metadata Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span className="font-mono-num text-sm font-bold text-[#0F2557] dark:text-sky-300">
              {problem.numberLabel}
            </span>
            <span
              className={`inline-flex items-center rounded-lg border px-2 py-0.5 text-[11px] font-semibold ${difficultyChipClasses}`}
            >
              Poziom: {getDifficultyLabel(problem.difficulty)}
            </span>
          </div>
          <div className="mt-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
            {problem.subtopicTitle}
          </div>
          <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Źródło: {problem.sourceFile}
            {problem.sourcePage ? `, ${problem.sourcePage}` : ''}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onToggleFavorite(problem.id)}
            aria-pressed={isFavorite}
            aria-label={
              isFavorite
                ? `Usuń ${problem.numberLabel} z ulubionych`
                : `Dodaj ${problem.numberLabel} do ulubionych`
            }
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-pink-500 ${
              isFavorite
                ? 'border-pink-300 bg-pink-50 text-pink-900 hover:bg-pink-100 dark:border-pink-500/50 dark:bg-pink-950/60 dark:text-pink-200'
                : 'border-slate-200 bg-white text-slate-700 hover:border-pink-200 hover:bg-pink-50/50 hover:text-pink-900 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-pink-950/40'
            }`}
          >
            <Heart
              className={`h-4 w-4 shrink-0 ${
                isFavorite
                  ? 'fill-pink-500 text-pink-600 dark:text-pink-400'
                  : 'text-slate-400'
              }`}
              aria-hidden="true"
            />
            <span>{isFavorite ? 'Ulubione' : 'Lubię'}</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleReview(problem.id)}
            aria-pressed={isForReview}
            aria-label={
              isForReview
                ? `Usuń ${problem.numberLabel} z listy do powtórki`
                : `Dodaj ${problem.numberLabel} do powtórki`
            }
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-orange-500 ${
              isForReview
                ? 'border-orange-300 bg-orange-50 text-orange-900 hover:bg-orange-100 dark:border-orange-500/50 dark:bg-orange-950/60 dark:text-orange-200'
                : 'border-slate-200 bg-white text-slate-700 hover:border-orange-200 hover:bg-orange-50/50 hover:text-orange-900 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-orange-950/40'
            }`}
          >
            <Bookmark
              className={`h-4 w-4 shrink-0 ${
                isForReview
                  ? 'fill-orange-500 text-orange-600 dark:text-orange-400'
                  : 'text-slate-400'
              }`}
              aria-hidden="true"
            />
            {isForReview ? 'W powtórce' : 'Do powtórki'}
          </button>

          <button
            type="button"
            onClick={() => onToggleCompleted(problem.id)}
            aria-pressed={isCompleted}
            aria-label={
              isCompleted
                ? `Odznacz ${problem.numberLabel} jako wykonane`
                : `Oznacz ${problem.numberLabel} jako wykonane`
            }
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-emerald-600 ${
              isCompleted
                ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-500/50 dark:bg-emerald-950/60 dark:text-emerald-200'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            {isCompleted ? (
              <>
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                Wykonane
              </>
            ) : (
              <>
                <Circle className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                Oznacz wykonane
              </>
            )}
          </button>
        </div>
      </div>

      {/* Problem Statement */}
      <div className="study-prose mt-4 text-slate-900 dark:text-slate-100">
        <MathText text={problem.statement} />
      </div>

      {/* Interactive Controls: Hint + Guided Solution + Copy Statement */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleToggleHint}
            aria-expanded={showHint}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-amber-300/90 bg-amber-50/75 px-4 py-2 text-xs font-semibold tracking-wide text-amber-950 transition-all duration-150 hover:bg-amber-100/80 dark:border-amber-500/40 dark:bg-amber-950/45 dark:text-amber-100 dark:hover:bg-amber-950/70 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-amber-500"
          >
            <Lightbulb
              className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
              aria-hidden="true"
            />
            {showHint ? 'UKRYJ WSKAZÓWKĘ' : 'POKAŻ WSKAZÓWKĘ'}
          </button>

          <button
            type="button"
            onClick={handleToggleSolution}
            aria-expanded={showSolution}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#1E3A8A] via-blue-700 to-violet-700 px-4 py-2 text-xs font-semibold tracking-wide text-white shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:from-blue-800 hover:to-violet-800 hover:shadow-md whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            {showSolution ? (
              <>
                <EyeOff className="h-4 w-4 shrink-0" aria-hidden="true" />
                UKRYJ ROZWIĄZANIE
              </>
            ) : (
              <>
                <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
                POKAŻ ROZWIĄZANIE
              </>
            )}
          </button>
        </div>

        <CopyButton
          textToCopy={`${problem.numberLabel} (${problem.subtopicTitle}):\n${problem.statement}`}
          label="Kopiuj treść"
          ariaLabel={`Kopiuj treść zadania: ${problem.numberLabel}`}
          onCopied={() => onNotify(`Skopiowano treść: ${problem.numberLabel}`)}
        />
      </div>

      {/* Hint Drawer */}
      {showHint && (
        <motion.div
          initial={focusMode ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: focusMode ? 0 : 0.16 }}
          className="mt-4 rounded-xl border border-amber-300/90 bg-gradient-to-br from-amber-50 via-yellow-50/70 to-amber-50/50 p-4 text-sm dark:border-amber-500/40 dark:from-amber-950/45 dark:via-yellow-950/30 dark:to-[#131D33]"
        >
          <div className="font-bold text-amber-950 dark:text-amber-200">
            Wskazówka na start
          </div>
          {loadingHint ? (
            <div className="mt-2 flex items-center gap-2 text-slate-600 dark:text-slate-300">
              <Loader2 className="h-4 w-4 animate-spin text-amber-600" aria-hidden="true" />
              <span>Przygotowuję podpowiedź...</span>
            </div>
          ) : hintError ? (
            <div className="mt-2 flex items-start gap-2 text-rose-700 dark:text-rose-300">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{hintError}</span>
            </div>
          ) : problem.hint ? (
            <div className="study-prose-sm mt-1.5">
              <MathText text={problem.hint} />
            </div>
          ) : null}
        </motion.div>
      )}

      {/* Guided Step-by-Step Solution Drawer */}
      {showSolution && (
        <div className="mt-5 border-t border-slate-200 pt-5 dark:border-slate-800">
          {loadingSolution ? (
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200">
              <Loader2 className="h-5 w-5 animate-spin text-teal-600 shrink-0" aria-hidden="true" />
              <div>
                <div className="font-semibold text-[#0F2557] dark:text-white">
                  Korepetytor przygotowuje pełne rozwiązanie krok po kroku...
                </div>
                <div className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                  Rozpisuję każde przekształcenie, zmianę znaku i macierz pośrednią. Wynik
                  zostanie zapisany w pamięci aplikacji.
                </div>
              </div>
            </div>
          ) : solutionError ? (
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800 dark:border-rose-500/40 dark:bg-rose-950/45 dark:text-rose-200">
              <div className="flex items-start gap-2 font-semibold">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Nie udało się wygenerować rozwiązania</span>
              </div>
              <p className="mt-1">{solutionError}</p>
              <button
                type="button"
                onClick={() => {
                  setSolutionError(null);
                  setShowSolution(false);
                  setTimeout(() => {
                    void handleToggleSolution();
                  }, 0);
                }}
                className="mt-3 rounded-xl border border-rose-300 bg-white px-3.5 py-2 text-xs font-semibold text-rose-800 hover:bg-rose-50 dark:border-rose-500/40 dark:bg-slate-900 dark:text-rose-200"
              >
                Spróbuj ponownie
              </button>
            </div>
          ) : sol && totalSteps > 0 ? (
            <div className="space-y-4">
              {/* Step-by-Step Tutor Header & Progress */}
              <div className="rounded-xl border border-indigo-200/80 bg-gradient-to-r from-indigo-50/75 via-blue-50/50 to-teal-50/60 p-4 dark:border-indigo-500/35 dark:from-indigo-950/50 dark:via-blue-950/35 dark:to-teal-950/35">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F2557] dark:text-white">
                      <BookOpen
                        className="h-4 w-4 shrink-0 text-teal-600 dark:text-teal-300"
                        aria-hidden="true"
                      />
                      Tryb krok po kroku
                    </span>
                    <span aria-hidden="true" className="text-slate-400">
                      ·
                    </span>
                    <span
                      data-testid={`solution-step-counter-${problem.id}`}
                      className="font-mono-num text-xs font-bold text-teal-700 dark:text-teal-300"
                    >
                      Krok {safeRevealed} z {totalSteps}
                    </span>
                  </div>

                  {!isAllRevealed ? (
                    <button
                      type="button"
                      onClick={() => setRevealedSteps(totalSteps)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-indigo-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#1E3A8A] transition-colors hover:bg-indigo-50 dark:border-indigo-500/40 dark:bg-slate-900 dark:text-indigo-200 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-600"
                    >
                      <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      Pokaż całe rozwiązanie naraz
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setRevealedSteps(1)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-600"
                    >
                      <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      Wróć do 1. kroku
                    </button>
                  )}
                </div>

                <div
                  role="progressbar"
                  aria-label="Postęp odsłaniania kroków rozwiązania"
                  aria-valuenow={stepProgressPercent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white dark:bg-slate-900/90"
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-600 via-violet-500 to-teal-400 transition-all duration-200"
                    style={{ width: `${stepProgressPercent}%` }}
                  />
                </div>
              </div>

              {/* Revealed Steps List — each step in its own clear card */}
              <ol className="space-y-3.5">
                {visibleSteps.map((step, idx) => {
                  const isLatestActive = idx === visibleSteps.length - 1 && !isAllRevealed;
                  const headerColors = getStepHeaderColors(step);

                  return (
                    <motion.li
                      key={step.id}
                      data-testid={`solution-step-${problem.id}-${step.id}`}
                      initial={focusMode ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: focusMode ? 0 : 0.18,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className={`rounded-2xl border p-4 sm:p-5 ${getStepCardClasses(
                        step,
                        isLatestActive,
                      )}`}
                    >
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                        <span
                          className={`font-mono-num text-xs font-bold ${headerColors.badge}`}
                        >
                          {step.badge}
                        </span>
                        <h3 className={`font-display text-sm font-bold ${headerColors.title}`}>
                          {step.title}
                        </h3>
                      </div>

                      {step.bodyText && (
                        <div className="study-prose mt-2.5">
                          <MathText text={step.bodyText} />
                        </div>
                      )}

                      {step.bullets && step.bullets.length > 0 && (
                        <ul className="study-prose mt-2.5 space-y-1.5">
                          {step.bullets.map((item, bIdx) => (
                            <li key={bIdx} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500"
                              />
                              <div className="min-w-0 flex-1">
                                <MathText text={item} />
                              </div>
                            </li>
                          ))}
                        </ul>
                      )}

                      {step.mathLatex && (
                        <MathBlock latex={step.mathLatex} className="mt-3.5" />
                      )}

                      {step.resultSummary && (
                        <div className="study-prose-sm mt-3 rounded-xl border border-teal-200/80 bg-white/90 px-3.5 py-2.5 text-slate-800 dark:border-teal-500/30 dark:bg-[#0D172B]/90 dark:text-slate-200">
                          <span className="font-bold text-teal-800 dark:text-teal-300">
                            Wynik kroku:{' '}
                          </span>
                          <MathText text={step.resultSummary} className="inline" />
                        </div>
                      )}
                    </motion.li>
                  );
                })}
              </ol>

              {/* Guided Navigation Footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/85 px-4 py-3 dark:border-slate-700/80 dark:bg-slate-800/60">
                <div className="flex flex-wrap items-center gap-2.5">
                  {!isAllRevealed ? (
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedSteps((prev) =>
                          clampRevealedStepCount(prev + 1, totalSteps),
                        )
                      }
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition-all duration-150 hover:from-teal-700 hover:to-cyan-700 hover:shadow-md whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
                    >
                      <span>Następny krok</span>
                      <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>
                  ) : (
                    <span className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                      Gotowe — to już wszystkie kroki rozwiązania.
                    </span>
                  )}

                  {safeRevealed > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedSteps((prev) =>
                          clampRevealedStepCount(prev - 1, totalSteps),
                        )
                      }
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-600"
                    >
                      <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Cofnij krok</span>
                    </button>
                  )}
                </div>

                {!isAllRevealed && (
                  <span className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
                    Pozostało kroków: {totalSteps - safeRevealed}
                  </span>
                )}
              </div>
            </div>
          ) : null}
        </div>
      )}
    </section>
  );
}
