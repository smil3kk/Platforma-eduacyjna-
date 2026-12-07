import {
  AlertTriangle,
  ArrowRight,
  Award,
  BookmarkPlus,
  CheckCircle2,
  Clock,
  GraduationCap,
  Play,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  Timer,
  XCircle,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import type { QuizQuestion } from '../types/subjectContent.ts';
import { calculateStudentGrade } from '../utils/portalStorage.ts';

interface ExamSimulatorViewProps {
  questions: readonly QuizQuestion[];
  savedWrongIds: readonly string[];
  onSaveWrongQuestions: (ids: string[]) => void;
  onOpenErrorReview?: () => void;
}

interface DrawnExamQuestion {
  id: string;
  topicTag: string;
  question: string;
  options: { label: string; isCorrect: boolean }[];
  explanation: string;
}

type SimulatorPhase = 'intro' | 'running' | 'finished';

const EXAM_QUESTION_COUNT = 15;
const EXAM_DURATION_SECONDS = 15 * 60;

function shuffleArray<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function drawExamQuestions(
  pool: readonly QuizQuestion[],
  count: number,
): DrawnExamQuestion[] {
  const picked = shuffleArray(pool).slice(0, Math.min(count, pool.length));
  return picked.map((q) => ({
    id: q.id,
    topicTag: q.topicTag,
    question: q.question,
    options: shuffleArray(
      q.options.map((label, idx) => ({
        label,
        isCorrect: idx === q.correctIndex,
      })),
    ),
    explanation: q.explanation,
  }));
}

function formatTimeRemaining(totalSeconds: number): string {
  const clamped = Math.max(0, totalSeconds);
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function ExamSimulatorView({
  questions,
  savedWrongIds,
  onSaveWrongQuestions,
  onOpenErrorReview,
}: ExamSimulatorViewProps) {
  const [phase, setPhase] = useState<SimulatorPhase>('intro');
  const [examQuestions, setExamQuestions] = useState<DrawnExamQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState<number>(EXAM_DURATION_SECONDS);
  const [finishedByTimeout, setFinishedByTimeout] = useState(false);
  const [savedThisRun, setSavedThisRun] = useState(false);

  const startNewExam = useCallback(() => {
    setExamQuestions(drawExamQuestions(questions, EXAM_QUESTION_COUNT));
    setAnswers({});
    setSecondsLeft(EXAM_DURATION_SECONDS);
    setFinishedByTimeout(false);
    setSavedThisRun(false);
    setPhase('running');
  }, [questions]);

  const finishExam = useCallback((byTimeout: boolean) => {
    setFinishedByTimeout(byTimeout);
    setPhase('finished');
  }, []);

  useEffect(() => {
    if (phase !== 'running') return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          finishExam(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [phase, finishExam]);

  const answeredCount = Object.keys(answers).length;
  const totalCount = examQuestions.length;

  const evaluation = useMemo(() => {
    if (phase !== 'finished') {
      return {
        correctCount: 0,
        percent: 0,
        gradeInfo: calculateStudentGrade(0),
        wrongItems: [] as {
          index: number;
          question: DrawnExamQuestion;
          chosenLabel: string | null;
          correctLabel: string;
        }[],
      };
    }

    let correctCount = 0;
    const wrongItems: {
      index: number;
      question: DrawnExamQuestion;
      chosenLabel: string | null;
      correctLabel: string;
    }[] = [];

    examQuestions.forEach((q, index) => {
      const pickedIdx = answers[q.id];
      const chosenOption =
        pickedIdx !== undefined ? q.options[pickedIdx] : undefined;
      const correctOption = q.options.find((opt) => opt.isCorrect);

      if (chosenOption?.isCorrect) {
        correctCount += 1;
      } else {
        wrongItems.push({
          index,
          question: q,
          chosenLabel: chosenOption ? chosenOption.label : null,
          correctLabel: correctOption ? correctOption.label : '',
        });
      }
    });

    const percent =
      totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

    return {
      correctCount,
      percent,
      gradeInfo: calculateStudentGrade(percent),
      wrongItems,
    };
  }, [phase, examQuestions, answers, totalCount]);

  const handleSaveMistakes = () => {
    const wrongIds = evaluation.wrongItems.map((item) => item.question.id);
    if (wrongIds.length === 0) return;
    onSaveWrongQuestions(wrongIds);
    setSavedThisRun(true);
  };

  const isLowTime = secondsLeft <= 120;
  const elapsedSeconds = EXAM_DURATION_SECONDS - secondsLeft;

  if (phase === 'intro') {
    const actualCount = Math.min(EXAM_QUESTION_COUNT, questions.length);
    return (
      <div className="space-y-5">
        <section className="apple-glass relative overflow-hidden rounded-3xl p-6 sm:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full blur-3xl"
            style={{ background: 'rgba(48, 209, 88, 0.16)' }}
          />

          <div className="relative flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#30D158]/25 bg-[#30D158]/10 px-3 py-1 text-xs font-semibold text-[#1E8E3E] dark:text-[#30D158]">
                <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Tryb egzaminacyjny · Bez podpowiedzi w trakcie</span>
              </div>

              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-[#1D1D1F] sm:text-3xl dark:text-[#F5F5F7]">
                Symulator kolokwium z Excela
              </h2>

              <p className="mt-2.5 text-sm leading-relaxed text-[#6E6E73] sm:text-base dark:text-[#A1A1A6]">
                Sprawdź się jak na prawdziwym zaliczeniu. Losujemy {actualCount} pytań z
                bazy {questions.length} pytań egzaminacyjnych i uruchamiamy zegar na 15
                minut.
              </p>
            </div>
          </div>

          <div className="relative mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            <div className="apple-glass-well rounded-2xl p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                <Timer className="h-4 w-4 text-[#30D158]" aria-hidden="true" />
                <span>15 minut na test</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6]">
                Zegar odlicza w dół bez przerwy. Po upływie czasu test sam się oddaje.
              </p>
            </div>

            <div className="apple-glass-well rounded-2xl p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                <ShieldAlert className="h-4 w-4 text-[#FF9F0A]" aria-hidden="true" />
                <span>Ocena dopiero na końcu</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6]">
                W trakcie rozwiązywania nie pokazujemy podpowiedzi. Możesz zmieniać
                zaznaczenia aż do oddania pracy.
              </p>
            </div>

            <div className="apple-glass-well rounded-2xl p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                <Award className="h-4 w-4 text-[#0A84FF]" aria-hidden="true" />
                <span>Skala ocen 2.0 – 5.0</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6]">
                Zaliczenie zaczyna się od 50% (3.0). Wszystkie błędy zapiszesz jednym
                kliknięciem do szybkiej powtórki.
              </p>
            </div>
          </div>

          <div className="relative mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.06] pt-6 dark:border-white/[0.08]">
            <div className="text-xs text-[#6E6E73] dark:text-[#8E8E93]">
              {savedWrongIds.length > 0 ? (
                <span>
                  Masz zapisane{' '}
                  <strong className="tabular-nums font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    {savedWrongIds.length}
                  </strong>{' '}
                  trudne pytania na liście do powtórki.
                </span>
              ) : (
                <span>Progi ocen: 50% (3.0) · 60% (3.5) · 70% (4.0) · 80% (4.5) · 90% (5.0)</span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {savedWrongIds.length > 0 && onOpenErrorReview && (
                <button
                  type="button"
                  onClick={onOpenErrorReview}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-[#FF9F0A]/35 bg-[#FF9F0A]/12 px-5 text-xs font-semibold text-[#C66F00] transition-all duration-200 hover:bg-[#FF9F0A]/20 active:scale-[0.98] dark:text-[#FF9F0A]"
                >
                  <span>Powtórz błędy ({savedWrongIds.length})</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}

              <button
                type="button"
                onClick={startNewExam}
                data-testid="simulator-start-button"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#30D158] px-6 text-sm font-semibold text-[#050507] transition-all duration-200 hover:bg-[#4ADE6F] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#30D158]"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>Rozpocznij kolokwium</span>
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (phase === 'running') {
    const progressPercent =
      totalCount > 0 ? Math.round((answeredCount / totalCount) * 100) : 0;

    return (
      <div className="space-y-5">
        {/* Przyklejony pasek czasu i postępu kolokwium */}
        <div className="apple-glass sticky top-[62px] z-30 rounded-3xl p-4 sm:px-6 sm:py-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                data-testid="simulator-timer"
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-sm font-semibold tabular-nums ${
                  isLowTime
                    ? 'border-[#FF453A]/45 bg-[#FF453A]/15 text-[#D70015] dark:text-[#FF6961]'
                    : 'border-[#30D158]/30 bg-[#30D158]/12 text-[#1E8E3E] dark:text-[#30D158]'
                }`}
              >
                <Clock className="h-4 w-4" aria-hidden="true" />
                <span>{formatTimeRemaining(secondsLeft)}</span>
              </div>

              <div className="text-xs font-medium text-[#6E6E73] dark:text-[#A1A1A6]">
                Zaznaczono:{' '}
                <span className="tabular-nums font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  {answeredCount} / {totalCount}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => finishExam(false)}
              data-testid="simulator-finish-button"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-[#30D158] px-5 text-xs font-semibold text-[#050507] transition-all duration-200 hover:bg-[#4ADE6F] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#30D158]"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Zakończ i oceń</span>
            </button>
          </div>

          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-black/[0.08] dark:bg-white/10">
            <div
              className="h-full rounded-full bg-[#30D158] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Lista 15 pytań — bez odkrywania odpowiedzi w trakcie */}
        <div className="space-y-4">
          {examQuestions.map((q, qIdx) => {
            const chosenIdx = answers[q.id];
            const isAnswered = chosenIdx !== undefined;

            return (
              <article
                key={q.id}
                className={`apple-glass rounded-3xl p-6 transition-all sm:p-7 ${
                  isAnswered
                    ? 'border-[#30D158]/30 dark:border-[#30D158]/25'
                    : ''
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="tabular-nums text-xs font-semibold text-[#6E6E73] dark:text-[#8E8E93]">
                    Pytanie {qIdx + 1} z {totalCount}
                  </span>
                  <span className="rounded-full border border-black/[0.07] bg-black/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-[#6E6E73] dark:border-white/[0.08] dark:bg-white/[0.06] dark:text-[#A1A1A6]">
                    {q.topicTag}
                  </span>
                </div>

                <h3 className="mt-3 text-base font-semibold leading-snug text-[#1D1D1F] sm:text-lg dark:text-[#F5F5F7]">
                  {q.question}
                </h3>

                <div className="mt-4 grid grid-cols-1 gap-2.5">
                  {q.options.map((opt, optIdx) => {
                    const letter = ['A', 'B', 'C', 'D'][optIdx] ?? '';
                    const isPicked = chosenIdx === optIdx;

                    return (
                      <button
                        key={`${q.id}-opt-${optIdx}`}
                        type="button"
                        aria-pressed={isPicked}
                        onClick={() =>
                          setAnswers((prev) => ({
                            ...prev,
                            [q.id]: optIdx,
                          }))
                        }
                        className={`flex w-full items-start gap-3 rounded-2xl border px-4 py-3.5 text-left text-sm font-medium transition-all duration-200 ease-out active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#30D158] ${
                          isPicked
                            ? 'border-[#30D158]/70 bg-[#30D158]/16 text-[#1D1D1F] dark:text-[#F5F5F7]'
                            : 'border-black/[0.08] bg-black/[0.03] text-[#1D1D1F] hover:border-black/[0.16] hover:bg-black/[0.06] dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-[#F5F5F7] dark:hover:border-white/[0.18] dark:hover:bg-white/[0.08]'
                        }`}
                      >
                        <span
                          className={`tabular-nums mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-semibold ${
                            isPicked
                              ? 'border-[#30D158] bg-[#30D158] text-[#050507]'
                              : 'border-current/20'
                          }`}
                        >
                          {letter}
                        </span>
                        <span className="min-w-0 flex-1 break-words leading-relaxed">
                          {opt.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>

        {/* Dolny przycisk oddania kolokwium */}
        <div className="apple-glass flex flex-wrap items-center justify-between gap-4 rounded-3xl p-6">
          <div className="text-xs leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6]">
            {answeredCount < totalCount ? (
              <span>
                Pozostało bez odpowiedzi:{' '}
                <strong className="tabular-nums font-semibold text-[#FF9F0A]">
                  {totalCount - answeredCount}
                </strong>{' '}
                pytań. Puste odpowiedzi liczą się jako błędne.
              </span>
            ) : (
              <span className="font-medium text-[#1E8E3E] dark:text-[#30D158]">
                Wszystkie {totalCount} pytań mają zaznaczoną odpowiedź. Możesz oddać
                kolokwium.
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => finishExam(false)}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[#30D158] px-6 text-sm font-semibold text-[#050507] transition-all duration-200 hover:bg-[#4ADE6F] active:scale-[0.98]"
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>Zakończ i oceń</span>
          </button>
        </div>
      </div>
    );
  }

  // FAZA: FINISHED (Podsumowanie i ocena studencka)
  const { correctCount, percent, gradeInfo, wrongItems } = evaluation;

  return (
    <div className="space-y-6">
      <section className="apple-glass relative overflow-hidden rounded-3xl p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full blur-3xl"
          style={{
            background: gradeInfo.passed
              ? 'rgba(48, 209, 88, 0.2)'
              : 'rgba(255, 69, 58, 0.18)',
          }}
        />

        {finishedByTimeout && (
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#FF9F0A]/35 bg-[#FF9F0A]/12 px-3.5 py-1 text-xs font-semibold text-[#C66F00] dark:text-[#FF9F0A]">
            <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Czas 15:00 minął — kolokwium zostało automatycznie ocenione.</span>
          </div>
        )}

        <div className="relative flex flex-wrap items-center justify-between gap-6">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-[#6E6E73] dark:text-[#8E8E93]">
              Wynik symulatora kolokwium
            </div>
            <h2
              data-testid="simulator-result-heading"
              className="tabular-nums mt-2 text-3xl font-semibold tracking-tight text-[#1D1D1F] sm:text-4xl dark:text-[#F5F5F7]"
            >
              {correctCount} / {totalCount} pkt ({percent}%)
            </h2>
            <p className="mt-2 text-sm text-[#6E6E73] dark:text-[#A1A1A6]">
              {gradeInfo.passed
                ? 'Kolokwium zaliczone! Przejrzyj ewentualne potknięcia poniżej.'
                : 'Zabrakło trochę do 50%. Zapisz błędne pytania do powtórki i spróbuj jeszcze raz.'}
            </p>
            <p className="tabular-nums mt-1.5 text-xs text-[#6E6E73] dark:text-[#8E8E93]">
              Czas rozwiązywania: {formatTimeRemaining(elapsedSeconds)} z 15:00
            </p>
          </div>

          {/* Karta oceny studenckiej */}
          <div
            data-testid="simulator-grade-card"
            className={`apple-glass-well flex min-w-[168px] flex-col items-center justify-center rounded-3xl border px-6 py-5 text-center ${
              gradeInfo.passed
                ? 'border-[#30D158]/40 bg-[#30D158]/10'
                : 'border-[#FF453A]/40 bg-[#FF453A]/10'
            }`}
          >
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#6E6E73] dark:text-[#A1A1A6]">
              Ocena studencka
            </span>
            <span
              className={`tabular-nums mt-1 text-5xl font-semibold tracking-tight ${
                gradeInfo.passed
                  ? 'text-[#1E8E3E] dark:text-[#30D158]'
                  : 'text-[#D70015] dark:text-[#FF6961]'
              }`}
            >
              {gradeInfo.grade}
            </span>
            <span className="mt-1 text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
              {gradeInfo.label}
            </span>
          </div>
        </div>

        {/* Przyciski akcji po kolokwium */}
        <div className="relative mt-7 flex flex-wrap items-center gap-3 border-t border-black/[0.06] pt-6 dark:border-white/[0.08]">
          {wrongItems.length > 0 && (
            <button
              type="button"
              onClick={handleSaveMistakes}
              disabled={savedThisRun}
              data-testid="simulator-save-wrong-button"
              className={`inline-flex h-11 items-center gap-2 rounded-full px-5 text-xs font-semibold transition-all duration-200 active:scale-[0.98] ${
                savedThisRun
                  ? 'border border-[#30D158]/40 bg-[#30D158]/15 text-[#1E8E3E] dark:text-[#30D158]'
                  : 'bg-[#FF9F0A] text-[#050507] hover:bg-[#FFB340]'
              }`}
            >
              {savedThisRun ? (
                <>
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>Zapisano {wrongItems.length} błędnych do powtórki ✓</span>
                </>
              ) : (
                <>
                  <BookmarkPlus className="h-4 w-4" aria-hidden="true" />
                  <span>Zapisz błędne do powtórki ({wrongItems.length})</span>
                </>
              )}
            </button>
          )}

          {savedThisRun && onOpenErrorReview && (
            <button
              type="button"
              onClick={onOpenErrorReview}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0A84FF] px-5 text-xs font-semibold text-white transition-all duration-200 hover:bg-[#2994FF] active:scale-[0.98]"
            >
              <span>Uruchom szybką powtórkę</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            onClick={startNewExam}
            data-testid="simulator-retry-button"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-black/[0.1] bg-black/[0.04] px-5 text-xs font-semibold text-[#1D1D1F] transition-all duration-200 hover:bg-black/[0.08] active:scale-[0.98] dark:border-white/[0.12] dark:bg-white/[0.06] dark:text-[#F5F5F7] dark:hover:bg-white/[0.12]"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Nowe kolokwium (15 pytań)</span>
          </button>
        </div>
      </section>

      {/* Lista błędnych odpowiedzi z prostym wyjaśnieniem */}
      {wrongItems.length === 0 ? (
        <section className="apple-glass rounded-3xl p-8 text-center">
          <Sparkles className="mx-auto h-7 w-7 text-[#30D158]" aria-hidden="true" />
          <h3 className="mt-3 text-xl font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
            Bezbłędny wynik — 100%!
          </h3>
          <p className="mt-1.5 text-sm text-[#6E6E73] dark:text-[#A1A1A6]">
            Na prawdziwym kolokwium z Informatyki Ekonomicznej masz pewne 5.0.
          </p>
        </section>
      ) : (
        <section className="space-y-4">
          <div className="px-1">
            <h3 className="text-lg font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
              Błędne i pominięte pytania ({wrongItems.length})
            </h3>
            <p className="mt-0.5 text-xs text-[#6E6E73] dark:text-[#A1A1A6]">
              Przeczytaj spokojnie wyjaśnienia — to najszybszy sposób, żeby nie powtórzyć
              błędu na kolokwium.
            </p>
          </div>

          {wrongItems.map(({ index, question, chosenLabel, correctLabel }) => (
            <article
              key={question.id}
              className="apple-glass rounded-3xl border border-[#FF453A]/20 p-6 sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="tabular-nums text-xs font-semibold text-[#D70015] dark:text-[#FF6961]">
                  Pytanie nr {index + 1}
                </span>
                <span className="rounded-full border border-black/[0.07] bg-black/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-[#6E6E73] dark:border-white/[0.08] dark:bg-white/[0.06] dark:text-[#A1A1A6]">
                  {question.topicTag}
                </span>
              </div>

              <h4 className="mt-2.5 text-base font-semibold leading-snug text-[#1D1D1F] dark:text-[#F5F5F7]">
                {question.question}
              </h4>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="min-w-0 rounded-2xl border border-[#FF453A]/30 bg-[#FF453A]/10 p-3.5 text-xs">
                  <div className="flex items-center gap-1.5 font-semibold text-[#D70015] dark:text-[#FF6961]">
                    <XCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Twoja odpowiedź</span>
                  </div>
                  <p className="mt-1.5 break-words leading-relaxed text-[#1D1D1F] dark:text-[#F5F5F7]">
                    {chosenLabel ?? 'Brak odpowiedzi (pominięto)'}
                  </p>
                </div>

                <div className="min-w-0 rounded-2xl border border-[#30D158]/30 bg-[#30D158]/10 p-3.5 text-xs">
                  <div className="flex items-center gap-1.5 font-semibold text-[#1E8E3E] dark:text-[#30D158]">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Poprawna odpowiedź</span>
                  </div>
                  <p className="mt-1.5 break-words leading-relaxed text-[#1D1D1F] dark:text-[#F5F5F7]">
                    {correctLabel}
                  </p>
                </div>
              </div>

              <div className="apple-glass-well mt-3.5 rounded-2xl p-4 text-sm">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6E6E73] dark:text-[#8E8E93]">
                  Wyjaśnienie krok po kroku
                </div>
                <p className="mt-1.5 break-words leading-relaxed text-[#1D1D1F] dark:text-[#E5E5EA]">
                  {question.explanation}
                </p>
              </div>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}

export default ExamSimulatorView;
