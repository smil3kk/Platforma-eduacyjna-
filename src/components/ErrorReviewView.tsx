import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  RotateCcw,
  Sparkles,
  Target,
  XCircle,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import type { QuizQuestion } from '../types/subjectContent.ts';

interface ErrorReviewViewProps {
  wrongQuestionIds: readonly string[];
  allQuestions: readonly QuizQuestion[];
  onMarkResolved: (questionId: string) => void;
  onBackHome: () => void;
  onOpenSimulator: () => void;
}

interface ReviewQuestionItem {
  id: string;
  topicTag: string;
  question: string;
  options: { label: string; isCorrect: boolean }[];
  explanation: string;
}

function shuffleOptions(
  question: QuizQuestion,
): { label: string; isCorrect: boolean }[] {
  const tagged = question.options.map((label, idx) => ({
    label,
    isCorrect: idx === question.correctIndex,
  }));
  for (let i = tagged.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [tagged[i], tagged[j]] = [tagged[j], tagged[i]];
  }
  return tagged;
}

export function ErrorReviewView({
  wrongQuestionIds,
  allQuestions,
  onMarkResolved,
  onBackHome,
  onOpenSimulator,
}: ErrorReviewViewProps) {
  // Zachowaj listę pytań z początku sesji powtórki, aby po poprawnym rozwiązaniu
  // karta nie znikała natychmiast przed przeczytaniem wyjaśnienia (mimo że ID znika z localStorage).
  const [sessionItems] = useState<ReviewQuestionItem[]>(() => {
    const idSet = new Set(wrongQuestionIds);
    return allQuestions
      .filter((q) => idSet.has(q.id))
      .map((q) => ({
        id: q.id,
        topicTag: q.topicTag,
        question: q.question,
        options: shuffleOptions(q),
        explanation: q.explanation,
      }));
  });

  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [resolvedInSession, setResolvedInSession] = useState<string[]>([]);

  const remainingCount = useMemo(
    () => wrongQuestionIds.length,
    [wrongQuestionIds],
  );

  const handlePickAnswer = (item: ReviewQuestionItem, optionIndex: number) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [item.id]: optionIndex,
    }));

    if (item.options[optionIndex]?.isCorrect) {
      if (!resolvedInSession.includes(item.id)) {
        setResolvedInSession((prev) => [...prev, item.id]);
      }
      onMarkResolved(item.id);
    }
  };

  const handleRetryQuestion = (questionId: string) => {
    setSelectedAnswers((prev) => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
  };

  const totalSession = sessionItems.length;
  const resolvedCount = resolvedInSession.length;
  const progressPercent =
    totalSession > 0 ? Math.round((resolvedCount / totalSession) * 100) : 100;

  return (
    <div className="min-h-[calc(100vh-52px)] overflow-x-clip">
      <main className="mx-auto max-w-4xl px-3.5 pb-16 pt-6 sm:px-6 sm:pt-10 lg:px-8">
        {/* Nagłówek szybkiej powtórki */}
        <section className="apple-glass relative overflow-hidden rounded-3xl p-6 sm:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full blur-3xl"
            style={{ background: 'rgba(255, 159, 10, 0.16)' }}
          />

          <div className="relative flex flex-wrap items-start justify-between gap-5">
            <div className="min-w-0 flex-1">
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-black/[0.08] bg-black/[0.03] px-3 text-xs font-medium text-[#6E6E73] transition-all duration-200 hover:bg-black/[0.07] hover:text-[#1D1D1F] active:scale-[0.98] dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-[#A1A1A6] dark:hover:border-white/[0.18] dark:hover:bg-white/[0.1] dark:hover:text-[#F5F5F7]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Wróć do przedmiotów</span>
              </button>

              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#FF9F0A]/30 bg-[#FF9F0A]/12 px-3 py-1 text-xs font-semibold text-[#C66F00] dark:text-[#FF9F0A]">
                <Target className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Informatyka Ekonomiczna · Baza błędów</span>
              </div>

              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#1D1D1F] sm:text-4xl dark:text-[#F5F5F7]">
                Szybka powtórka trudnych pytań
              </h1>

              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6]">
                Ćwiczysz tu wyłącznie pytania, na których wcześniej pojawił się błąd. Gdy
                odpowiesz poprawnie, pytanie od razu znika z listy błędów.
              </p>
            </div>

            <div className="apple-glass-well w-full rounded-2xl p-4 sm:w-56">
              <div className="flex items-baseline justify-between gap-2 text-xs">
                <span className="font-semibold text-[#C66F00] dark:text-[#FF9F0A]">
                  Pozostało błędów
                </span>
                <span
                  data-testid="error-review-remaining"
                  className="tabular-nums text-lg font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]"
                >
                  {remainingCount}
                </span>
              </div>
              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-black/[0.08] dark:bg-white/10">
                <div
                  className="h-full rounded-full bg-[#30D158] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <p className="tabular-nums mt-2 text-[11px] text-[#6E6E73] dark:text-[#8E8E93]">
                Opanowano w tej sesji: {resolvedCount} / {totalSession}
              </p>
            </div>
          </div>
        </section>

        {/* Pusta lista błędów */}
        {sessionItems.length === 0 ? (
          <section className="apple-glass mt-8 rounded-3xl p-8 text-center sm:p-10">
            <Sparkles
              className="mx-auto h-8 w-8 text-[#30D158]"
              aria-hidden="true"
            />
            <h2 className="mt-3 text-xl font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
              Lista trudnych pytań jest pusta!
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6]">
              Nie masz żadnych zaległych błędów. Uruchom Symulator kolokwium, aby
              sprawdzić swoją wiedzę przed zaliczeniem.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onOpenSimulator}
                className="inline-flex h-10 items-center gap-2 rounded-full bg-[#30D158] px-5 text-xs font-semibold text-[#050507] transition-all hover:bg-[#4ADE6F] active:scale-[0.98]"
              >
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                <span>Otwórz Symulator kolokwium</span>
              </button>
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-black/[0.1] bg-black/[0.04] px-5 text-xs font-semibold text-[#1D1D1F] transition-all hover:bg-black/[0.08] active:scale-[0.98] dark:border-white/[0.12] dark:bg-white/[0.06] dark:text-[#F5F5F7] dark:hover:bg-white/[0.12]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Wróć na stronę główną</span>
              </button>
            </div>
          </section>
        ) : (
          <div className="mt-8 space-y-5">
            {sessionItems.map((item, idx) => {
              const chosenIdx = selectedAnswers[item.id];
              const isAnswered = chosenIdx !== undefined;
              const isResolved = resolvedInSession.includes(item.id);
              const isWrongAttempt = isAnswered && !item.options[chosenIdx]?.isCorrect;

              return (
                <article
                  key={item.id}
                  data-testid={`review-question-${item.id}`}
                  className={`apple-glass rounded-3xl p-6 transition-all duration-300 sm:p-7 ${
                    isResolved
                      ? 'border-[#30D158]/40 dark:border-[#30D158]/35'
                      : isWrongAttempt
                        ? 'border-[#FF453A]/35'
                        : ''
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="tabular-nums text-xs font-semibold text-[#6E6E73] dark:text-[#8E8E93]">
                        Pytanie {idx + 1} z {totalSession}
                      </span>
                      {isResolved && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#30D158]/35 bg-[#30D158]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#1E8E3E] dark:text-[#30D158]">
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                          <span>Usunięto z listy błędów ✓</span>
                        </span>
                      )}
                    </div>

                    <span className="rounded-full border border-black/[0.07] bg-black/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-[#6E6E73] dark:border-white/[0.08] dark:bg-white/[0.06] dark:text-[#A1A1A6]">
                      {item.topicTag}
                    </span>
                  </div>

                  <h2 className="mt-3 text-base font-semibold leading-snug text-[#1D1D1F] sm:text-lg dark:text-[#F5F5F7]">
                    {item.question}
                  </h2>

                  <div className="mt-4 grid grid-cols-1 gap-2.5">
                    {item.options.map((opt, optIdx) => {
                      const letter = ['A', 'B', 'C', 'D'][optIdx] ?? '';
                      const isPicked = chosenIdx === optIdx;

                      let optionClass =
                        'border-black/[0.08] bg-black/[0.03] text-[#1D1D1F] hover:border-black/[0.16] hover:bg-black/[0.06] dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-[#F5F5F7] dark:hover:border-white/[0.18] dark:hover:bg-white/[0.08]';

                      if (isAnswered) {
                        if (opt.isCorrect && isResolved) {
                          optionClass =
                            'border-[#30D158]/60 bg-[#30D158]/15 text-[#1E8E3E] dark:text-[#F5F5F7]';
                        } else if (isPicked && !opt.isCorrect) {
                          optionClass =
                            'border-[#FF453A]/60 bg-[#FF453A]/15 text-[#D70015] dark:text-[#F5F5F7]';
                        } else {
                          optionClass =
                            'border-black/[0.05] bg-black/[0.02] text-[#86868B] opacity-65 dark:border-white/[0.05] dark:bg-white/[0.02] dark:text-[#6E6E73]';
                        }
                      }

                      return (
                        <button
                          key={`${item.id}-${optIdx}`}
                          type="button"
                          disabled={isAnswered}
                          onClick={() => handlePickAnswer(item, optIdx)}
                          className={`flex w-full items-start gap-3 rounded-2xl border px-4 py-3.5 text-left text-sm font-medium transition-all duration-200 active:scale-[0.99] disabled:cursor-default disabled:active:scale-100 ${optionClass}`}
                        >
                          <span className="tabular-nums mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current/20 text-xs font-semibold">
                            {letter}
                          </span>
                          <span className="min-w-0 flex-1 break-words leading-relaxed">
                            {opt.label}
                          </span>
                          {isResolved && opt.isCorrect && (
                            <CheckCircle2
                              className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#30D158]"
                              aria-hidden="true"
                            />
                          )}
                          {isAnswered && isPicked && !opt.isCorrect && (
                            <XCircle
                              className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#FF453A]"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {isResolved && (
                    <div className="mt-4 rounded-2xl border border-[#30D158]/30 bg-[#30D158]/10 p-4 text-sm">
                      <div className="text-xs font-semibold text-[#1E8E3E] dark:text-[#30D158]">
                        Świetnie! To pytanie zostało usunięte z listy błędów.
                      </div>
                      <p className="mt-1 leading-relaxed text-[#1D1D1F] dark:text-[#E5E5EA]">
                        {item.explanation}
                      </p>
                    </div>
                  )}

                  {isWrongAttempt && (
                    <div className="mt-4 rounded-2xl border border-[#FF453A]/30 bg-[#FF453A]/10 p-4 text-sm">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#D70015] dark:text-[#FF6961]">
                          Jeszcze nie — przeczytaj wskazówkę i spróbuj ponownie
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRetryQuestion(item.id)}
                          className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#FF453A]/35 bg-[#FF453A]/15 px-3 text-xs font-semibold text-[#D70015] transition-all hover:bg-[#FF453A]/25 active:scale-[0.98] dark:text-[#FF6961]"
                        >
                          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Spróbuj jeszcze raz</span>
                        </button>
                      </div>
                      <p className="mt-1.5 leading-relaxed text-[#1D1D1F] dark:text-[#E5E5EA]">
                        {item.explanation}
                      </p>
                    </div>
                  )}
                </article>
              );
            })}

            {remainingCount === 0 && totalSession > 0 && (
              <section className="apple-glass rounded-3xl border border-[#30D158]/35 p-7 text-center">
                <Sparkles
                  className="mx-auto h-7 w-7 text-[#30D158]"
                  aria-hidden="true"
                />
                <h3 className="mt-2.5 text-xl font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  Wszystkie trudne pytania opanowane!
                </h3>
                <p className="mt-1 text-sm text-[#6E6E73] dark:text-[#A1A1A6]">
                  Lista błędów jest już pusta. Możesz wrócić do przedmiotów albo
                  przetestować się w nowym kolokwium.
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={onOpenSimulator}
                    className="inline-flex h-10 items-center gap-2 rounded-full bg-[#30D158] px-5 text-xs font-semibold text-[#050507] transition-all hover:bg-[#4ADE6F] active:scale-[0.98]"
                  >
                    <span>Nowe kolokwium (15 pytań)</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={onBackHome}
                    className="inline-flex h-10 items-center gap-2 rounded-full border border-black/[0.1] bg-black/[0.04] px-5 text-xs font-semibold text-[#1D1D1F] transition-all hover:bg-black/[0.08] active:scale-[0.98] dark:border-white/[0.12] dark:bg-white/[0.06] dark:text-[#F5F5F7]"
                  >
                    <span>Wróć do przedmiotów</span>
                  </button>
                </div>
              </section>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default ErrorReviewView;
