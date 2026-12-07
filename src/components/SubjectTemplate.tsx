import {
  ArrowLeft,
  BookOpen,
  BookmarkPlus,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Copy,
  FilePenLine,
  GraduationCap,
  Grid3x3,
  HelpCircle,
  Layers,
  Lightbulb,
  ListChecks,
  NotebookPen,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Table2,
  Trash2,
  XCircle,
} from 'lucide-react';
import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import type {
  PracticeExercise,
  QuizQuestion,
  SubjectModuleData,
  SubjectTabId,
} from '../types/subjectContent.ts';
import { getAppleSubjectTheme } from '../utils/appleTheme.ts';
import {
  calculateMasteryStats,
  getModuleTrackableIds,
  loadSubjectNotes,
  saveSubjectNotes,
} from '../utils/portalStorage.ts';
import { copyTextToClipboard } from '../utils/userPreferences.ts';
import { ExamSimulatorView } from './ExamSimulatorView.tsx';
import { ExcelFormulaCode } from './ExcelFormulaCode.tsx';
import { ExcelGridLabView } from './ExcelGridLabView.tsx';
import { FormulaSandboxView } from './FormulaSandboxView.tsx';

interface SubjectTemplateProps {
  data: SubjectModuleData;
  masteredIds: readonly string[];
  onToggleMastered: (itemId: string) => void;
  onBackHome: () => void;
  initialTab?: SubjectTabId;
  highlightedItemId?: string | null;
  savedWrongIds?: readonly string[];
  onSaveWrongQuestions?: (ids: string[]) => void;
  onOpenErrorReview?: () => void;
}

interface DrawnQuizItem {
  id: string;
  topicTag: string;
  question: string;
  options: { label: string; isCorrect: boolean }[];
  explanation: string;
}

const BASE_TABS: readonly {
  id: SubjectTabId;
  label: string;
  icon: typeof BookOpen;
}[] = [
  { id: 'sciagawka', label: 'Ściągawka', icon: BookOpen },
  { id: 'quiz', label: 'Quiz Moodle', icon: ClipboardCheck },
  { id: 'zadania', label: 'Zadania praktyczne', icon: ListChecks },
  { id: 'notatki', label: 'Moje notatki', icon: NotebookPen },
];

const INFORMATYKA_TABS: readonly {
  id: SubjectTabId;
  label: string;
  icon: typeof BookOpen;
}[] = [
  { id: 'sciagawka', label: 'Ściągawka / Notatki', icon: BookOpen },
  { id: 'arkusz', label: 'Ćwicz w arkuszu (Rubryki)', icon: Grid3x3 },
  { id: 'piaskownica', label: 'Piaskownica formuł', icon: Table2 },
  { id: 'quiz', label: 'Quiz Moodle', icon: ClipboardCheck },
  { id: 'symulator', label: 'Symulator kolokwium', icon: GraduationCap },
  { id: 'zadania', label: 'Zadania praktyczne', icon: ListChecks },
  { id: 'notatki', label: 'Moje notatki', icon: NotebookPen },
];

function shuffleArray<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function drawQuizSet(
  questions: readonly QuizQuestion[],
  count: number,
): DrawnQuizItem[] {
  const picked = shuffleArray(questions).slice(0, Math.min(count, questions.length));
  return picked.map((q) => {
    const taggedOptions = q.options.map((label, idx) => ({
      label,
      isCorrect: idx === q.correctIndex,
    }));
    return {
      id: q.id,
      topicTag: q.topicTag,
      question: q.question,
      options: shuffleArray(taggedOptions),
      explanation: q.explanation,
    };
  });
}

function getDifficultyBadge(difficulty: PracticeExercise['difficulty']): {
  label: string;
  className: string;
} {
  switch (difficulty) {
    case 'podstawowe':
      return {
        label: 'Podstawowe',
        className:
          'border-[#30D158]/25 bg-[#30D158]/12 text-[#1E8E3E] dark:text-[#30D158]',
      };
    case 'srednie':
      return {
        label: 'Średnie',
        className:
          'border-[#FF9F0A]/25 bg-[#FF9F0A]/12 text-[#C66F00] dark:text-[#FF9F0A]',
      };
    case 'egzaminacyjne':
      return {
        label: 'Na kolokwium',
        className:
          'border-[#FF453A]/25 bg-[#FF453A]/12 text-[#D70015] dark:text-[#FF6961]',
      };
  }
}

function formatCurrentTimePl(): string {
  return new Date().toLocaleTimeString('pl-PL', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function getExcelCellAccentClass(cell: string, isLastColumn: boolean): string {
  const trimmed = cell.trim();
  if (trimmed === '?' || trimmed.startsWith('?')) {
    return 'bg-[#FF9F0A]/[0.09] font-semibold text-[#FF9F0A]';
  }
  if (/^(#[A-ZĄĆĘŁŃÓŚŹŻ/]+[!/?]|###)/i.test(trimmed)) {
    return 'bg-[#FF453A]/[0.1] font-semibold text-[#FF6961]';
  }
  if (
    trimmed.startsWith('=') ||
    trimmed.includes('->') ||
    trimmed.includes('Wynik:') ||
    (isLastColumn &&
      /^(TAK|Premia|Kasia|Ania|remis|\d[\d\s,.]*\s*(%|zł)|1\/3|18:10|finał|baraż)/i.test(
        trimmed,
      ))
  ) {
    return 'bg-[#30D158]/[0.08] font-medium text-[#30D158]';
  }
  return 'text-[#F5F5F7]';
}

export function SubjectTemplate({
  data,
  masteredIds,
  onToggleMastered,
  onBackHome,
  initialTab = 'sciagawka',
  highlightedItemId = null,
  savedWrongIds = [],
  onSaveWrongQuestions,
  onOpenErrorReview,
}: SubjectTemplateProps) {
  const isInformatyka = data.subjectId === 'informatyka-ekonomiczna';
  const visibleTabs = isInformatyka ? INFORMATYKA_TABS : BASE_TABS;
  const hasChapters = data.cheatSheetSections.some(
    (sec) => sec.chapterNumber !== undefined,
  );

  const [activeTab, setActiveTab] = useState<SubjectTabId>(initialTab);
  const [selectedChapterId, setSelectedChapterId] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  const [quizSize, setQuizSize] = useState<number>(5);
  const [drawnQuestions, setDrawnQuestions] = useState<DrawnQuizItem[]>(() =>
    drawQuizSet(data.quizQuestions, 5),
  );
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  const [openHelp, setOpenHelp] = useState<
    Record<string, { hint?: boolean; steps?: boolean; solution?: boolean }>
  >({});

  const [notesText, setNotesText] = useState<string>(() =>
    loadSubjectNotes(data.subjectId),
  );
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);
  const [confirmClearNotes, setConfirmClearNotes] = useState(false);

  const tabIdPrefix = useId();
  const tabButtonRefs = useRef<Partial<Record<SubjectTabId, HTMLButtonElement | null>>>(
    {},
  );

  useEffect(() => {
    setActiveTab(initialTab);
    setSelectedChapterId('all');
    setQuizSize(5);
    setDrawnQuestions(drawQuizSet(data.quizQuestions, 5));
    setSelectedAnswers({});
    setOpenHelp({});
    setNotesText(loadSubjectNotes(data.subjectId));
    setLastSavedAt(null);
    setConfirmClearNotes(false);
  }, [data.subjectId, data.quizQuestions, initialTab]);

  useEffect(() => {
    if (!highlightedItemId) return;
    setSelectedChapterId('all');
    const timer = window.setTimeout(() => {
      const target = document.getElementById(`subject-item-${highlightedItemId}`);
      target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [highlightedItemId, activeTab, data.subjectId]);

  const accent = getAppleSubjectTheme(data.subjectId);
  const trackableIds = useMemo(() => getModuleTrackableIds(data), [data]);
  const masteryStats = useMemo(
    () => calculateMasteryStats(masteredIds, trackableIds),
    [masteredIds, trackableIds],
  );

  const chapterStatsMap = useMemo(() => {
    const map: Record<string, { mastered: number; total: number; percent: number }> = {};
    for (const section of data.cheatSheetSections) {
      const cardIds = section.cards.map((c) => c.id);
      const exerciseIds = data.practiceExercises
        .filter((ex) => ex.chapterId === section.id)
        .map((ex) => ex.id);
      map[section.id] = calculateMasteryStats(masteredIds, [...cardIds, ...exerciseIds]);
    }
    return map;
  }, [data.cheatSheetSections, data.practiceExercises, masteredIds]);

  const filteredSections = useMemo(() => {
    if (!hasChapters || selectedChapterId === 'all') {
      return data.cheatSheetSections;
    }
    return data.cheatSheetSections.filter((sec) => sec.id === selectedChapterId);
  }, [data.cheatSheetSections, hasChapters, selectedChapterId]);

  const filteredExercises = useMemo(() => {
    if (!hasChapters || selectedChapterId === 'all') {
      return data.practiceExercises;
    }
    return data.practiceExercises.filter((ex) => ex.chapterId === selectedChapterId);
  }, [data.practiceExercises, hasChapters, selectedChapterId]);

  const handleCopy = useCallback(async (id: string, text: string) => {
    const ok = await copyTextToClipboard(text);
    if (!ok) return;
    setCopiedId(id);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedId(null);
      copyTimerRef.current = null;
    }, 1800);
  }, []);

  const handleDrawNewQuiz = (nextSize: number) => {
    setQuizSize(nextSize);
    setDrawnQuestions(drawQuizSet(data.quizQuestions, nextSize));
    setSelectedAnswers({});
  };

  const handleRepeatCurrentQuiz = () => {
    setSelectedAnswers({});
  };

  const handleToggleExerciseHelp = (
    exerciseId: string,
    panel: 'hint' | 'steps' | 'solution',
  ) => {
    setOpenHelp((prev) => ({
      ...prev,
      [exerciseId]: {
        ...prev[exerciseId],
        [panel]: !prev[exerciseId]?.[panel],
      },
    }));
  };

  const handleNotesChange = (nextValue: string) => {
    setNotesText(nextValue);
    saveSubjectNotes(data.subjectId, nextValue);
    setLastSavedAt(formatCurrentTimePl());
    setConfirmClearNotes(false);
  };

  const handleAppendTemplate = (snippet: string) => {
    const separator = notesText.trim().length > 0 ? '\n\n' : '';
    handleNotesChange(`${notesText}${separator}${snippet}`);
  };

  const handleTabKeyDown = (event: React.KeyboardEvent, currentIndex: number) => {
    if (
      event.key !== 'ArrowRight' &&
      event.key !== 'ArrowLeft' &&
      event.key !== 'Home' &&
      event.key !== 'End'
    ) {
      return;
    }
    event.preventDefault();
    let nextIndex = currentIndex;
    if (event.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % visibleTabs.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + visibleTabs.length) % visibleTabs.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = visibleTabs.length - 1;
    }
    const nextTab = visibleTabs[nextIndex].id;
    setActiveTab(nextTab);
    tabButtonRefs.current[nextTab]?.focus();
  };

  const answeredCount = Object.keys(selectedAnswers).length;
  const correctCount = drawnQuestions.reduce((acc, q) => {
    const pickedIdx = selectedAnswers[q.id];
    if (pickedIdx !== undefined && q.options[pickedIdx]?.isCorrect) {
      return acc + 1;
    }
    return acc;
  }, 0);
  const quizPercent =
    drawnQuestions.length > 0
      ? Math.round((correctCount / drawnQuestions.length) * 100)
      : 0;

  const notesWordCount = notesText
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  return (
    <div className="min-h-[calc(100vh-52px)] overflow-x-clip">
      <main className="mx-auto max-w-5xl px-3.5 pb-16 pt-6 sm:px-6 sm:pt-10 lg:px-8">
        {/* Nagłówek przedmiotu — karta szkła Apple */}
        <section className="apple-glass relative overflow-hidden rounded-3xl p-6 sm:p-7">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full blur-3xl"
            style={{ background: accent.hoverGlowStyle }}
          />

          <div className="relative flex flex-wrap items-start justify-between gap-5">
            <div className="min-w-0 flex-1">
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-black/[0.08] bg-black/[0.03] px-3 text-xs font-medium text-[#6E6E73] transition-all duration-200 hover:bg-black/[0.07] hover:text-[#1D1D1F] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A84FF] dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-[#A1A1A6] dark:hover:border-white/[0.18] dark:hover:bg-white/[0.1] dark:hover:text-[#F5F5F7]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Wróć do przedmiotów</span>
              </button>

              <div className="mt-4 flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className={`h-2.5 w-2.5 rounded-full ${accent.dotClass}`}
                />
                <span className="text-xs font-medium text-[#6E6E73] dark:text-[#A1A1A6]">
                  Moduł przedmiotu
                </span>
              </div>

              <h1 className="mt-1.5 text-3xl font-semibold tracking-tight text-[#1D1D1F] sm:text-4xl dark:text-[#F5F5F7]">
                {data.title}
              </h1>
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#6E6E73] sm:text-base dark:text-[#A1A1A6]">
                {data.subtitle}
              </p>
            </div>

            {/* Panel postępu */}
            <div className="apple-glass-well w-full rounded-2xl p-4 sm:w-64">
              <div className="flex items-baseline justify-between gap-2">
                <span className={`tabular-nums text-xs font-semibold ${accent.textAccentClass}`}>
                  Opanowano: {masteryStats.percent}%
                </span>
                <span className="tabular-nums text-xs text-[#6E6E73] dark:text-[#8E8E93]">
                  {masteryStats.mastered}/{masteryStats.total}
                </span>
              </div>
              <div
                role="progressbar"
                aria-label={`Postęp opanowania przedmiotu ${data.title}`}
                aria-valuenow={masteryStats.percent}
                aria-valuemin={0}
                aria-valuemax={100}
                className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-black/[0.08] dark:bg-white/10"
              >
                <div
                  className={`h-full rounded-full transition-all duration-300 ${accent.progressFillClass}`}
                  style={{ width: `${masteryStats.percent}%` }}
                />
              </div>
              <p className="mt-2.5 text-[11px] leading-relaxed text-[#6E6E73] dark:text-[#8E8E93]">
                Zaznaczaj „Umiem to ✓” na kartach i zadaniach, aby śledzić postęp.
              </p>
            </div>
          </div>

          {/* Apple iOS Segmented Control Tabs */}
          <div className="relative -mx-1 mt-6 overflow-x-auto px-1 pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div
              role="tablist"
              aria-label={`Zakładki przedmiotu ${data.title}`}
              className="inline-flex min-w-full snap-x items-center gap-1 rounded-full bg-black/[0.05] p-1 sm:min-w-0 dark:bg-white/[0.06]"
            >
              {visibleTabs.map((tab, index) => {
                const Icon = tab.icon;
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabButtonRefs.current[tab.id] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`${tabIdPrefix}-tab-${tab.id}`}
                    aria-selected={isSelected}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveTab(tab.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                    className={`inline-flex min-h-[38px] flex-1 shrink-0 items-center justify-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 ease-out whitespace-nowrap active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A84FF] sm:flex-initial sm:text-sm ${
                      isSelected
                        ? 'bg-white text-[#1D1D1F] shadow-sm dark:bg-white/[0.14] dark:text-white dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]'
                        : 'text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#A1A1A6] dark:hover:text-[#F5F5F7]'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        isSelected ? accent.textAccentClass : 'opacity-75'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ZAKŁADKA 1: ŚCIĄGAWKA / NOTATKI */}
        <div
          role="tabpanel"
          aria-labelledby={`${tabIdPrefix}-tab-sciagawka`}
          hidden={activeTab !== 'sciagawka'}
          className="mt-8"
        >
          {activeTab === 'sciagawka' && (
            <div className="space-y-8">
              {/* Nawigacja po 8 działach z paskiem postępu na każdy dział */}
              {hasChapters && (
                <section
                  aria-label="Nawigacja po działach przedmiotu"
                  data-testid="chapter-navigator-sciagawka"
                  className="apple-glass rounded-3xl p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                      <Layers className={`h-4 w-4 ${accent.textAccentClass}`} aria-hidden="true" />
                      <span>Podział na {data.cheatSheetSections.length} działów wykładu</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedChapterId('all')}
                      className={`rounded-full px-3 py-1 text-xs font-semibold transition-all active:scale-[0.98] ${
                        selectedChapterId === 'all'
                          ? 'bg-[#30D158] text-[#050507]'
                          : 'border border-black/[0.08] bg-black/[0.04] text-[#6E6E73] hover:text-[#1D1D1F] dark:border-white/[0.1] dark:bg-white/[0.06] dark:text-[#A1A1A6] dark:hover:text-[#F5F5F7]'
                      }`}
                    >
                      Wszystkie działy ({data.cheatSheetSections.length})
                    </button>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                    {data.cheatSheetSections.map((sec) => {
                      const stats = chapterStatsMap[sec.id] ?? {
                        mastered: 0,
                        total: 0,
                        percent: 0,
                      };
                      const isActive = selectedChapterId === sec.id;
                      const isComplete = stats.total > 0 && stats.percent === 100;

                      return (
                        <button
                          key={sec.id}
                          type="button"
                          onClick={() =>
                            setSelectedChapterId(isActive ? 'all' : sec.id)
                          }
                          data-testid={`chapter-filter-${sec.id}`}
                          className={`flex flex-col justify-between rounded-2xl border p-3.5 text-left transition-all duration-200 active:scale-[0.98] ${
                            isActive
                              ? 'border-[#30D158]/60 bg-[#30D158]/14 shadow-xs'
                              : 'border-black/[0.07] bg-black/[0.025] hover:border-black/[0.14] hover:bg-black/[0.05] dark:border-white/[0.08] dark:bg-white/[0.03] dark:hover:border-white/[0.16] dark:hover:bg-white/[0.07]'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className={`tabular-nums text-[11px] font-semibold uppercase tracking-wider ${
                                  isActive
                                    ? 'text-[#1E8E3E] dark:text-[#30D158]'
                                    : 'text-[#6E6E73] dark:text-[#8E8E93]'
                                }`}
                              >
                                Dział {sec.chapterNumber}
                              </span>
                              <span
                                className={`tabular-nums text-[11px] font-semibold ${
                                  isComplete
                                    ? 'text-[#1E8E3E] dark:text-[#30D158]'
                                    : 'text-[#6E6E73] dark:text-[#A1A1A6]'
                                }`}
                              >
                                {stats.percent}%
                              </span>
                            </div>
                            <div className="mt-1 truncate text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                              {sec.shortTitle ?? sec.title}
                            </div>
                          </div>

                          <div className="mt-2.5">
                            <div className="h-1 w-full overflow-hidden rounded-full bg-black/[0.08] dark:bg-white/10">
                              <div
                                className={`h-full rounded-full transition-all duration-300 ${accent.progressFillClass}`}
                                style={{ width: `${stats.percent}%` }}
                              />
                            </div>
                            <div className="tabular-nums mt-1.5 text-[10px] text-[#6E6E73] dark:text-[#8E8E93]">
                              Opanowano: {stats.mastered}/{stats.total}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </section>
              )}

              <div className="space-y-10">
              {filteredSections.map((section) => {
                const secStats = chapterStatsMap[section.id] ?? {
                  mastered: 0,
                  total: 0,
                  percent: 0,
                };
                return (
                <section key={section.id} aria-labelledby={`sec-${section.id}`}>
                  <div className="mb-4 flex flex-wrap items-end justify-between gap-3 px-1">
                    <div className="min-w-0 flex-1">
                      <h2
                        id={`sec-${section.id}`}
                        className="text-xl font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]"
                      >
                        {section.title}
                      </h2>
                      <p className="mt-1 text-sm text-[#6E6E73] dark:text-[#A1A1A6]">
                        {section.subtitle}
                      </p>
                    </div>

                    {hasChapters && (
                      <div className="apple-glass-well flex shrink-0 items-center gap-3 rounded-full px-3.5 py-1.5">
                        <span className="tabular-nums text-[11px] font-semibold text-[#1E8E3E] dark:text-[#30D158]">
                          Dział: {secStats.percent}% ({secStats.mastered}/{secStats.total})
                        </span>
                        <div className="h-1.5 w-16 overflow-hidden rounded-full bg-black/[0.08] dark:bg-white/10">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${accent.progressFillClass}`}
                            style={{ width: `${secStats.percent}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="space-y-5">
                    {section.cards.map((card) => {
                      const isMastered = masteredIds.includes(card.id);
                      const isHighlighted = highlightedItemId === card.id;
                      const isCopied = copiedId === card.id;

                      return (
                        <article
                          key={card.id}
                          id={`subject-item-${card.id}`}
                          className={`apple-glass rounded-3xl p-6 transition-all duration-300 hover:border-black/[0.12] dark:hover:border-white/[0.14] sm:p-7 ${
                            isHighlighted
                              ? accent.ringHighlightClass
                              : isMastered
                                ? 'border-[#30D158]/35 dark:border-[#30D158]/30'
                                : ''
                          }`}
                        >
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <h3 className="text-lg font-semibold tracking-tight text-[#1D1D1F] sm:text-xl dark:text-[#F5F5F7]">
                              {card.title}
                            </h3>

                            <button
                              type="button"
                              aria-pressed={isMastered}
                              onClick={() => onToggleMastered(card.id)}
                              data-testid={`mastery-toggle-${card.id}`}
                              className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-4 text-xs font-semibold transition-all duration-200 ease-out active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#30D158] ${
                                isMastered
                                  ? 'border-[#30D158] bg-[#30D158] text-[#050507] hover:bg-[#4ADE6F]'
                                  : 'border-black/[0.1] bg-black/[0.03] text-[#1D1D1F] hover:border-[#30D158]/50 hover:bg-[#30D158]/10 dark:border-white/[0.12] dark:bg-white/[0.05] dark:text-[#F5F5F7] dark:hover:border-[#30D158]/50 dark:hover:bg-[#30D158]/12'
                              }`}
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Umiem to ✓</span>
                            </button>
                          </div>

                          {/* Wyjaśnienie + Porównanie z życia (callout) + Prosty przykład */}
                          <div className="mt-5 grid grid-cols-1 gap-3.5 md:grid-cols-3">
                            <div className="apple-glass-well min-w-0 rounded-2xl p-4">
                              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6E6E73] dark:text-[#8E8E93]">
                                O co chodzi?
                              </div>
                              <p className="mt-2 break-words text-sm leading-relaxed text-[#1D1D1F] dark:text-[#F5F5F7]">
                                {card.whatIsIt}
                              </p>
                            </div>

                            <div
                              className={`min-w-0 rounded-2xl border p-4 ${accent.softCalloutClass}`}
                            >
                              <div
                                className={`text-[11px] font-semibold uppercase tracking-wider ${accent.textAccentClass}`}
                              >
                                Porównanie z życia
                              </div>
                              <p className="mt-2 break-words text-sm leading-relaxed">
                                {card.lifeAnalogy}
                              </p>
                            </div>

                            <div className="apple-glass-well min-w-0 rounded-2xl p-4">
                              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6E6E73] dark:text-[#8E8E93]">
                                Przykład z naszych plików
                              </div>
                              <p className="mt-2 break-words text-sm leading-relaxed text-[#1D1D1F] dark:text-[#F5F5F7]">
                                {card.simpleExample}
                              </p>
                            </div>
                          </div>

                          {/* Opcjonalna mini-siatka komórek Apple Numbers / Excel Dark */}
                          {card.miniGrid && (
                            <div
                              tabIndex={0}
                              role="region"
                              aria-label={card.miniGrid.caption || `Mini-tabela: ${card.title}`}
                              className="apple-excel-sheet mt-4 max-w-full overflow-x-auto rounded-2xl focus-visible:outline-2 focus-visible:outline-[#30D158]"
                            >
                              <table className="w-full min-w-[320px] border-collapse text-left text-xs">
                                {card.miniGrid.caption && (
                                  <caption className="border-b border-white/[0.08] bg-white/[0.03] px-3.5 py-2 text-left text-[11px] font-medium text-zinc-400">
                                    {card.miniGrid.caption}
                                  </caption>
                                )}
                                <thead className="bg-white/[0.04] text-zinc-400">
                                  <tr>
                                    {card.miniGrid.columns.map((col, colIdx) => (
                                      <th
                                        key={`${card.id}-mg-col-${colIdx}`}
                                        scope="col"
                                        className="whitespace-nowrap border-b border-r border-white/[0.08] px-3 py-2 font-mono text-xs font-semibold last:border-r-0"
                                      >
                                        {col}
                                      </th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-white/[0.06]">
                                  {card.miniGrid.rows.map((row, rowIdx) => (
                                    <tr
                                      key={`${card.id}-mg-row-${rowIdx}`}
                                      className="transition-colors hover:bg-white/[0.03]"
                                    >
                                      {row.map((cell, cellIdx) => {
                                        const isLastCol = cellIdx === row.length - 1;
                                        return cellIdx === 0 ? (
                                          <th
                                            key={`${card.id}-mg-cell-${rowIdx}-${cellIdx}`}
                                            scope="row"
                                            className="tabular-nums whitespace-nowrap border-r border-white/[0.08] bg-white/[0.04] px-3 py-2 font-mono text-xs font-semibold text-zinc-400"
                                          >
                                            {cell}
                                          </th>
                                        ) : (
                                          <td
                                            key={`${card.id}-mg-cell-${rowIdx}-${cellIdx}`}
                                            className={`tabular-nums whitespace-nowrap border-r border-white/[0.06] px-3 py-2 font-mono text-xs last:border-r-0 ${getExcelCellAccentClass(
                                              cell,
                                              isLastCol,
                                            )}`}
                                          >
                                            {cell}
                                          </td>
                                        );
                                      })}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          )}

                          {/* Ciemny blok kodu / wzoru z kolorowaniem składni + Kopiuj wzór */}
                          <div className="mt-4 flex max-w-full flex-col gap-3 rounded-2xl border border-white/[0.09] bg-[#121214] px-4 py-3.5 text-[#F5F5F7] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] sm:flex-row sm:items-center sm:justify-between">
                            <div className="min-w-0 flex-1">
                              <div className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                                {card.formulaLabel}
                              </div>
                              <code className="mt-1.5 block max-w-full overflow-x-auto whitespace-nowrap pb-1 font-mono text-xs leading-relaxed sm:text-sm">
                                <ExcelFormulaCode code={card.formulaOrSyntax} />
                              </code>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleCopy(card.id, card.formulaOrSyntax)}
                              className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 self-start rounded-full border border-white/[0.14] bg-white/[0.08] px-4 text-xs font-semibold text-[#F5F5F7] transition-all duration-200 ease-out hover:bg-white/[0.15] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#30D158] sm:self-center"
                            >
                              {isCopied ? (
                                <>
                                  <Check
                                    className="h-3.5 w-3.5 text-[#30D158]"
                                    aria-hidden="true"
                                  />
                                  <span className="text-[#30D158]">Skopiowano ✓</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Kopiuj wzór</span>
                                </>
                              )}
                            </button>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </section>
                );
              })}
              </div>
            </div>
          )}
        </div>

        {/* ZAKŁADKA: ĆWICZ W ARKUSZU (RUBRYKI EXCELA NA ŻYWO) */}
        {isInformatyka && (
          <div
            role="tabpanel"
            aria-labelledby={`${tabIdPrefix}-tab-arkusz`}
            hidden={activeTab !== 'arkusz'}
            className="mt-8"
          >
            {activeTab === 'arkusz' && <ExcelGridLabView />}
          </div>
        )}

        {/* ZAKŁADKA 2: QUIZ MOODLE */}
        <div
          role="tabpanel"
          aria-labelledby={`${tabIdPrefix}-tab-quiz`}
          hidden={activeTab !== 'quiz'}
          className="mt-8"
        >
          {activeTab === 'quiz' && (
            <div className="space-y-5">
              {/* Pasek sterowania quizem */}
              <div className="apple-glass flex flex-wrap items-center justify-between gap-4 rounded-3xl p-5 sm:p-6">
                <div>
                  <h2 className="text-lg font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
                    Losowy zestaw pytań (styl Moodle)
                  </h2>
                  <p className="mt-1 text-xs text-[#6E6E73] dark:text-[#A1A1A6]">
                    Kliknij odpowiedź, aby od razu zobaczyć wynik i proste wyjaśnienie.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div
                    role="group"
                    aria-label="Liczba losowanych pytań"
                    className="inline-flex rounded-full bg-black/[0.05] p-1 dark:bg-white/[0.06]"
                  >
                    {Array.from(
                      new Set([
                        5,
                        Math.min(10, data.quizQuestions.length),
                        data.quizQuestions.length,
                      ]),
                    )
                      .filter((size) => size > 0)
                      .map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => handleDrawNewQuiz(size)}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 active:scale-[0.98] ${
                            quizSize === size
                              ? 'bg-white text-[#1D1D1F] shadow-xs dark:bg-white/[0.14] dark:text-white'
                              : 'text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#A1A1A6] dark:hover:text-[#F5F5F7]'
                          }`}
                        >
                          {size === data.quizQuestions.length
                            ? `Wszystkie (${size})`
                            : `${size} pytań`}
                        </button>
                      ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDrawNewQuiz(quizSize)}
                    className={`inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-xs font-semibold transition-all duration-200 ease-out active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A84FF] ${accent.ctaClass}`}
                  >
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Losuj nowy zestaw</span>
                  </button>
                </div>
              </div>

              {/* Pasek wyniku na żywo */}
              <div className="apple-glass rounded-2xl px-5 py-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                  <span className="tabular-nums text-[#6E6E73] dark:text-[#A1A1A6]">
                    Odpowiedziano: {answeredCount} z {drawnQuestions.length}
                  </span>
                  <span className="tabular-nums text-[#1E8E3E] dark:text-[#30D158]">
                    Wynik: {correctCount} / {drawnQuestions.length} ({quizPercent}%)
                  </span>
                </div>
                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-black/[0.08] dark:bg-white/10">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${accent.progressFillClass}`}
                    style={{
                      width: `${
                        drawnQuestions.length > 0
                          ? Math.round((answeredCount / drawnQuestions.length) * 100)
                          : 0
                      }%`,
                    }}
                  />
                </div>
              </div>

              {/* Lista pytań */}
              <div className="space-y-4">
                {drawnQuestions.map((q, qIdx) => {
                  const chosenIdx = selectedAnswers[q.id];
                  const isAnswered = chosenIdx !== undefined;
                  const isCorrect =
                    isAnswered && Boolean(q.options[chosenIdx]?.isCorrect);

                  return (
                    <article
                      key={q.id}
                      id={`subject-item-${q.id}`}
                      className="apple-glass rounded-3xl p-6 sm:p-7"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="tabular-nums text-xs font-medium text-[#6E6E73] dark:text-[#8E8E93]">
                          Pytanie {qIdx + 1} z {drawnQuestions.length}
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

                          let optionClass =
                            'border-black/[0.08] bg-black/[0.03] text-[#1D1D1F] hover:border-black/[0.16] hover:bg-black/[0.06] dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-[#F5F5F7] dark:hover:border-white/[0.18] dark:hover:bg-white/[0.08]';

                          if (isAnswered) {
                            if (opt.isCorrect) {
                              optionClass =
                                'border-[#30D158]/60 bg-[#30D158]/14 text-[#1E8E3E] dark:border-[#30D158]/60 dark:bg-[#30D158]/16 dark:text-[#F5F5F7]';
                            } else if (isPicked && !opt.isCorrect) {
                              optionClass =
                                'border-[#FF453A]/60 bg-[#FF453A]/14 text-[#D70015] dark:border-[#FF453A]/60 dark:bg-[#FF453A]/16 dark:text-[#F5F5F7]';
                            } else {
                              optionClass =
                                'border-black/[0.05] bg-black/[0.02] text-[#86868B] opacity-60 dark:border-white/[0.05] dark:bg-white/[0.02] dark:text-[#6E6E73]';
                            }
                          }

                          return (
                            <button
                              key={`${q.id}-${optIdx}`}
                              type="button"
                              disabled={isAnswered}
                              onClick={() =>
                                setSelectedAnswers((prev) => ({
                                  ...prev,
                                  [q.id]: optIdx,
                                }))
                              }
                              className={`flex w-full items-start gap-3 rounded-2xl border px-4 py-3.5 text-left text-sm font-medium transition-all duration-200 ease-out active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A84FF] disabled:cursor-default disabled:active:scale-100 ${optionClass}`}
                            >
                              <span className="tabular-nums mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current/20 text-xs font-semibold">
                                {letter}
                              </span>
                              <span className="min-w-0 flex-1 break-words leading-relaxed">{opt.label}</span>
                              {isAnswered && opt.isCorrect && (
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

                      {isAnswered && (
                        <div
                          className={`mt-4 rounded-2xl border p-4 text-sm ${
                            isCorrect
                              ? 'border-[#30D158]/30 bg-[#30D158]/10 text-[#1D1D1F] dark:text-[#F5F5F7]'
                              : 'border-[#FF9F0A]/30 bg-[#FF9F0A]/10 text-[#1D1D1F] dark:text-[#F5F5F7]'
                          }`}
                        >
                          <div
                            className={`text-xs font-semibold ${
                              isCorrect
                                ? 'text-[#1E8E3E] dark:text-[#30D158]'
                                : 'text-[#C66F00] dark:text-[#FF9F0A]'
                            }`}
                          >
                            {isCorrect
                              ? 'Poprawna odpowiedź'
                              : 'Sprawdź wyjaśnienie'}
                          </div>
                          <p className="mt-1 leading-relaxed text-[#1D1D1F] dark:text-[#E5E5EA]">
                            {q.explanation}
                          </p>
                          {!isCorrect && isInformatyka && onSaveWrongQuestions && (
                            <div className="mt-3">
                              {savedWrongIds.includes(q.id) ? (
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#30D158]/30 bg-[#30D158]/10 px-3 py-1 text-xs font-semibold text-[#1E8E3E] dark:text-[#30D158]">
                                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Zapisano do szybkiej powtórki ✓</span>
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => onSaveWrongQuestions([q.id])}
                                  className="inline-flex items-center gap-1.5 rounded-full border border-[#FF9F0A]/40 bg-[#FF9F0A]/15 px-3 py-1 text-xs font-semibold text-[#C66F00] transition-all hover:bg-[#FF9F0A]/25 active:scale-[0.98] dark:text-[#FF9F0A]"
                                >
                                  <BookmarkPlus className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Dodaj do trudnych pytań</span>
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>

              {/* Podsumowanie zestawu */}
              {answeredCount === drawnQuestions.length && drawnQuestions.length > 0 && (
                <div className="apple-glass rounded-3xl p-7 text-center">
                  <Sparkles
                    className="mx-auto h-6 w-6 text-[#30D158]"
                    aria-hidden="true"
                  />
                  <h3 className="tabular-nums mt-2.5 text-xl font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
                    Wynik zestawu: {correctCount} / {drawnQuestions.length} ({quizPercent}%)
                  </h3>
                  <p className="mt-1.5 text-sm text-[#6E6E73] dark:text-[#A1A1A6]">
                    {quizPercent >= 80
                      ? 'Bardzo dobry wynik — świetnie opanowałeś ten materiał.'
                      : 'Warto zajrzeć do Ściągawki i wylosować jeszcze jeden zestaw.'}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleDrawNewQuiz(quizSize)}
                      className={`inline-flex h-10 items-center gap-2 rounded-full px-5 text-xs font-semibold transition-all duration-200 active:scale-[0.98] ${accent.ctaClass}`}
                    >
                      <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Losuj nowy zestaw</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleRepeatCurrentQuiz}
                      className="inline-flex h-10 items-center gap-2 rounded-full border border-black/[0.1] bg-black/[0.04] px-4 text-xs font-semibold text-[#1D1D1F] transition-all duration-200 hover:bg-black/[0.08] active:scale-[0.98] dark:border-white/[0.12] dark:bg-white/[0.06] dark:text-[#F5F5F7] dark:hover:bg-white/[0.12]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Rozwiąż ponownie</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* ZAKŁADKA: PIASKOWNICA FORMUŁ (tylko Informatyka Ekonomiczna) */}
        {isInformatyka && (
          <div
            role="tabpanel"
            aria-labelledby={`${tabIdPrefix}-tab-piaskownica`}
            hidden={activeTab !== 'piaskownica'}
            className="mt-8"
          >
            {activeTab === 'piaskownica' && <FormulaSandboxView />}
          </div>
        )}

        {/* ZAKŁADKA: SYMULATOR KOLOKWIUM (tylko Informatyka Ekonomiczna) */}
        {isInformatyka && (
          <div
            role="tabpanel"
            aria-labelledby={`${tabIdPrefix}-tab-symulator`}
            hidden={activeTab !== 'symulator'}
            className="mt-8"
          >
            {activeTab === 'symulator' && (
              <ExamSimulatorView
                questions={data.quizQuestions}
                savedWrongIds={savedWrongIds}
                onSaveWrongQuestions={(ids) => onSaveWrongQuestions?.(ids)}
                onOpenErrorReview={onOpenErrorReview}
              />
            )}
          </div>
        )}

        {/* ZAKŁADKA 3: ZADANIA PRAKTYCZNE */}
        <div
          role="tabpanel"
          aria-labelledby={`${tabIdPrefix}-tab-zadania`}
          hidden={activeTab !== 'zadania'}
          className="mt-8"
        >
          {activeTab === 'zadania' && (
            <div className="space-y-6">
              {/* Filtr 8 działów w zakładce Zadania praktyczne */}
              {hasChapters && (
                <section
                  aria-label="Filtr zadań według działu"
                  className="apple-glass rounded-3xl p-4 sm:p-5"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedChapterId('all')}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all active:scale-[0.98] ${
                        selectedChapterId === 'all'
                          ? 'bg-[#30D158] text-[#050507]'
                          : 'border border-black/[0.08] bg-black/[0.04] text-[#6E6E73] hover:text-[#1D1D1F] dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-[#A1A1A6] dark:hover:text-[#F5F5F7]'
                      }`}
                    >
                      Wszystkie działy ({data.practiceExercises.length})
                    </button>
                    {data.cheatSheetSections.map((sec) => {
                      const isActive = selectedChapterId === sec.id;
                      const stats = chapterStatsMap[sec.id] ?? {
                        mastered: 0,
                        total: 0,
                        percent: 0,
                      };
                      return (
                        <button
                          key={`ex-filter-${sec.id}`}
                          type="button"
                          onClick={() =>
                            setSelectedChapterId(isActive ? 'all' : sec.id)
                          }
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all active:scale-[0.98] ${
                            isActive
                              ? 'border-[#30D158]/60 bg-[#30D158]/16 text-[#1E8E3E] dark:text-[#30D158]'
                              : 'border-black/[0.08] bg-black/[0.03] text-[#6E6E73] hover:text-[#1D1D1F] dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-[#A1A1A6] dark:hover:text-[#F5F5F7]'
                          }`}
                        >
                          <span>Dział {sec.chapterNumber}: {sec.shortTitle}</span>
                          <span className="tabular-nums opacity-75">
                            ({stats.percent}%)
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </section>
              )}

              <div className="space-y-5">
              {filteredExercises.map((exercise) => {
                const isMastered = masteredIds.includes(exercise.id);
                const isHighlighted = highlightedItemId === exercise.id;
                const diffBadge = getDifficultyBadge(exercise.difficulty);
                const helpState = openHelp[exercise.id] ?? {};
                const captionId = `table-caption-${exercise.id}`;
                const isCopied = copiedId === `sol-${exercise.id}`;

                return (
                  <article
                    key={exercise.id}
                    id={`subject-item-${exercise.id}`}
                    className={`apple-glass rounded-3xl p-6 transition-all duration-300 hover:border-black/[0.12] dark:hover:border-white/[0.14] sm:p-7 ${
                      isHighlighted
                        ? accent.ringHighlightClass
                        : isMastered
                          ? 'border-[#30D158]/35 dark:border-[#30D158]/30'
                          : ''
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="tabular-nums text-xs font-medium text-[#6E6E73] dark:text-[#8E8E93]">
                            {exercise.numberLabel}
                          </span>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${diffBadge.className}`}
                          >
                            {diffBadge.label}
                          </span>
                        </div>
                        <h2 className="mt-2 text-lg font-semibold tracking-tight text-[#1D1D1F] sm:text-xl dark:text-[#F5F5F7]">
                          {exercise.title}
                        </h2>
                      </div>

                      <button
                        type="button"
                        aria-pressed={isMastered}
                        onClick={() => onToggleMastered(exercise.id)}
                        data-testid={`mastery-toggle-${exercise.id}`}
                        className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-4 text-xs font-semibold transition-all duration-200 ease-out active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#30D158] ${
                          isMastered
                            ? 'border-[#30D158] bg-[#30D158] text-[#050507] hover:bg-[#4ADE6F]'
                            : 'border-black/[0.1] bg-black/[0.03] text-[#1D1D1F] hover:border-[#30D158]/50 hover:bg-[#30D158]/10 dark:border-white/[0.12] dark:bg-white/[0.05] dark:text-[#F5F5F7] dark:hover:border-[#30D158]/50 dark:hover:bg-[#30D158]/12'
                        }`}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Umiem to ✓</span>
                      </button>
                    </div>

                    <p className="mt-3 break-words text-sm leading-relaxed text-[#1D1D1F] dark:text-[#E5E5EA]">
                      {exercise.task}
                    </p>

                    {/* Dostępna tabela danych w stylu Apple Numbers / Excel Dark */}
                    <div
                      tabIndex={0}
                      role="region"
                      aria-labelledby={captionId}
                      className="apple-excel-sheet mt-5 max-w-full overflow-x-auto rounded-2xl focus-visible:outline-2 focus-visible:outline-[#30D158]"
                    >
                      <table className="w-full min-w-[340px] border-collapse text-left text-xs">
                        <caption
                          id={captionId}
                          className="border-b border-white/[0.08] bg-white/[0.03] px-4 py-2.5 text-left text-xs font-medium text-zinc-400"
                        >
                          {exercise.table.caption}
                        </caption>
                        <thead className="bg-white/[0.04] text-zinc-400">
                          <tr>
                            {exercise.table.columns.map((col, idx) => (
                              <th
                                key={`${exercise.id}-col-${idx}`}
                                scope="col"
                                className="whitespace-nowrap border-b border-r border-white/[0.08] px-3.5 py-2.5 font-mono text-xs font-semibold last:border-r-0"
                              >
                                {col}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/[0.06]">
                          {exercise.table.rows.map((row, rowIdx) => (
                            <tr
                              key={`${exercise.id}-row-${rowIdx}`}
                              className="transition-colors hover:bg-white/[0.03]"
                            >
                              {row.map((cell, cellIdx) => {
                                const isLastCol = cellIdx === row.length - 1;
                                return cellIdx === 0 ? (
                                  <th
                                    key={`${exercise.id}-cell-${rowIdx}-${cellIdx}`}
                                    scope="row"
                                    className="tabular-nums whitespace-nowrap border-r border-white/[0.08] bg-white/[0.04] px-3.5 py-2.5 font-mono text-xs font-semibold text-zinc-400"
                                  >
                                    {cell}
                                  </th>
                                ) : (
                                  <td
                                    key={`${exercise.id}-cell-${rowIdx}-${cellIdx}`}
                                    className={`tabular-nums whitespace-nowrap border-r border-white/[0.06] px-3.5 py-2.5 font-mono text-xs last:border-r-0 sm:text-sm ${getExcelCellAccentClass(
                                      cell,
                                      isLastCol,
                                    )}`}
                                  >
                                    {cell}
                                  </td>
                                );
                              })}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* 3 rozwijane przyciski pomocy (akordeony) */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      <button
                        type="button"
                        aria-expanded={Boolean(helpState.hint)}
                        onClick={() => handleToggleExerciseHelp(exercise.id, 'hint')}
                        className={`inline-flex h-9 items-center gap-2 rounded-full border px-4 text-xs font-semibold transition-all duration-200 ease-out active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF9F0A] ${
                          helpState.hint
                            ? 'border-[#FF9F0A]/50 bg-[#FF9F0A]/15 text-[#C66F00] dark:text-[#FF9F0A]'
                            : 'border-black/[0.08] bg-black/[0.03] text-[#1D1D1F] hover:bg-black/[0.06] dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-[#F5F5F7] dark:hover:border-white/[0.18] dark:hover:bg-white/[0.09]'
                        }`}
                      >
                        <Lightbulb
                          className="h-3.5 w-3.5 text-[#FF9F0A]"
                          aria-hidden="true"
                        />
                        <span>1. Podpowiedź</span>
                        {helpState.hint ? (
                          <ChevronUp className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                        )}
                      </button>

                      <button
                        type="button"
                        aria-expanded={Boolean(helpState.steps)}
                        onClick={() => handleToggleExerciseHelp(exercise.id, 'steps')}
                        className={`inline-flex h-9 items-center gap-2 rounded-full border px-4 text-xs font-semibold transition-all duration-200 ease-out active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A84FF] ${
                          helpState.steps
                            ? 'border-[#0A84FF]/50 bg-[#0A84FF]/15 text-[#0071E3] dark:text-[#409CFF]'
                            : 'border-black/[0.08] bg-black/[0.03] text-[#1D1D1F] hover:bg-black/[0.06] dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-[#F5F5F7] dark:hover:border-white/[0.18] dark:hover:bg-white/[0.09]'
                        }`}
                      >
                        <HelpCircle
                          className="h-3.5 w-3.5 text-[#0A84FF]"
                          aria-hidden="true"
                        />
                        <span>2. Krok po kroku</span>
                        {helpState.steps ? (
                          <ChevronUp className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                        )}
                      </button>

                      <button
                        type="button"
                        aria-expanded={Boolean(helpState.solution)}
                        onClick={() => handleToggleExerciseHelp(exercise.id, 'solution')}
                        className={`inline-flex h-9 items-center gap-2 rounded-full border px-4 text-xs font-semibold transition-all duration-200 ease-out active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#30D158] ${
                          helpState.solution
                            ? 'border-[#30D158]/50 bg-[#30D158]/15 text-[#1E8E3E] dark:text-[#30D158]'
                            : 'border-black/[0.08] bg-black/[0.03] text-[#1D1D1F] hover:bg-black/[0.06] dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-[#F5F5F7] dark:hover:border-white/[0.18] dark:hover:bg-white/[0.09]'
                        }`}
                      >
                        <CheckCircle2
                          className="h-3.5 w-3.5 text-[#30D158]"
                          aria-hidden="true"
                        />
                        <span>3. Gotowe rozwiązanie</span>
                        {helpState.solution ? (
                          <ChevronUp className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                        )}
                      </button>
                    </div>

                    {/* Panele akordeonów */}
                    {(helpState.hint || helpState.steps || helpState.solution) && (
                      <div className="mt-4 space-y-3">
                        {helpState.hint && (
                          <div className="rounded-2xl border border-[#FF9F0A]/25 bg-[#FF9F0A]/[0.08] p-4 text-sm">
                            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#C66F00] dark:text-[#FF9F0A]">
                              1. Podpowiedź
                            </div>
                            <p className="mt-1.5 break-words leading-relaxed text-[#1D1D1F] dark:text-[#F5F5F7]">
                              {exercise.hint}
                            </p>
                          </div>
                        )}

                        {helpState.steps && (
                          <div className="rounded-2xl border border-[#0A84FF]/25 bg-[#0A84FF]/[0.08] p-4 text-sm">
                            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#0071E3] dark:text-[#409CFF]">
                              2. Jak to zrobić krok po kroku
                            </div>
                            <ol className="mt-2 list-decimal space-y-1.5 break-words pl-5 leading-relaxed text-[#1D1D1F] dark:text-[#F5F5F7]">
                              {exercise.stepByStep.map((step, idx) => (
                                <li key={`${exercise.id}-step-${idx}`}>{step}</li>
                              ))}
                            </ol>
                          </div>
                        )}

                        {helpState.solution && (
                          <div className="rounded-2xl border border-[#30D158]/25 bg-[#30D158]/[0.08] p-4 text-sm">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#1E8E3E] dark:text-[#30D158]">
                                3. Gotowe rozwiązanie / wzór
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  handleCopy(`sol-${exercise.id}`, exercise.solutionFormula)
                                }
                                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-white/15 bg-[#1C1C1E] px-3 text-xs font-semibold text-[#F5F5F7] transition-all hover:bg-black active:scale-[0.98]"
                              >
                                {isCopied ? (
                                  <>
                                    <Check
                                      className="h-3.5 w-3.5 text-[#30D158]"
                                      aria-hidden="true"
                                    />
                                    <span className="text-[#30D158]">Skopiowano ✓</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                                    <span>Kopiuj wzór</span>
                                  </>
                                )}
                              </button>
                            </div>
                            <code className="mt-2.5 block max-w-full overflow-x-auto whitespace-nowrap rounded-xl border border-white/10 bg-[#121214] px-3.5 py-3 font-mono text-xs leading-relaxed sm:text-sm">
                              <ExcelFormulaCode code={exercise.solutionFormula} />
                            </code>
                            <p className="mt-2.5 leading-relaxed text-[#1D1D1F] dark:text-[#E5E5EA]">
                              {exercise.solutionExplanation}
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
              </div>
            </div>
          )}
        </div>

        {/* ZAKŁADKA 4: MOJE NOTATKI (styl Apple Notes) */}
        <div
          role="tabpanel"
          aria-labelledby={`${tabIdPrefix}-tab-notatki`}
          hidden={activeTab !== 'notatki'}
          className="mt-8"
        >
          {activeTab === 'notatki' && (
            <section className="apple-glass rounded-3xl p-6 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="flex items-center gap-2 text-lg font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
                    <FilePenLine
                      className={`h-5 w-5 ${accent.textAccentClass}`}
                      aria-hidden="true"
                    />
                    <span>Moje notatki · {data.title}</span>
                  </h2>
                  <p className="mt-1 text-xs text-[#6E6E73] dark:text-[#A1A1A6]">
                    Osobisty notatnik przypisany wyłącznie do tego przedmiotu.
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#30D158]/25 bg-[#30D158]/10 px-3 py-1 text-xs font-medium text-[#1E8E3E] dark:text-[#30D158]">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="tabular-nums">
                    {lastSavedAt
                      ? `Zapisano automatycznie · ${lastSavedAt}`
                      : 'Zapisano automatycznie'}
                  </span>
                </span>
              </div>

              {/* Szybkie wstawianie nagłówków */}
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleAppendTemplate('• Pytanie na zajęcia: ')}
                  className="rounded-full border border-black/[0.08] bg-black/[0.03] px-3 py-1.5 text-xs font-medium text-[#6E6E73] transition-all hover:bg-black/[0.07] hover:text-[#1D1D1F] active:scale-[0.98] dark:border-white/[0.08] dark:bg-white/[0.05] dark:text-[#A1A1A6] dark:hover:bg-white/[0.1] dark:hover:text-[#F5F5F7]"
                >
                  + Pytanie na zajęcia
                </button>
                <button
                  type="button"
                  onClick={() => handleAppendTemplate('• Ważny wzór: ')}
                  className="rounded-full border border-black/[0.08] bg-black/[0.03] px-3 py-1.5 text-xs font-medium text-[#6E6E73] transition-all hover:bg-black/[0.07] hover:text-[#1D1D1F] active:scale-[0.98] dark:border-white/[0.08] dark:bg-white/[0.05] dark:text-[#A1A1A6] dark:hover:bg-white/[0.1] dark:hover:text-[#F5F5F7]"
                >
                  + Ważny wzór
                </button>
                <button
                  type="button"
                  onClick={() => handleAppendTemplate('• Do powtórki przed kolokwium: ')}
                  className="rounded-full border border-black/[0.08] bg-black/[0.03] px-3 py-1.5 text-xs font-medium text-[#6E6E73] transition-all hover:bg-black/[0.07] hover:text-[#1D1D1F] active:scale-[0.98] dark:border-white/[0.08] dark:bg-white/[0.05] dark:text-[#A1A1A6] dark:hover:bg-white/[0.1] dark:hover:text-[#F5F5F7]"
                >
                  + Do powtórki
                </button>
              </div>

              <label htmlFor={`notes-area-${data.subjectId}`} className="sr-only">
                Pole na notatki z przedmiotu {data.title}
              </label>
              <textarea
                id={`notes-area-${data.subjectId}`}
                value={notesText}
                onChange={(e) => handleNotesChange(e.target.value)}
                rows={13}
                placeholder="Zacznij pisać swoje notatki, uwagi z wykładu albo skróty wzorów..."
                className="apple-glass-well mt-4 w-full rounded-2xl p-5 text-[15px] leading-7 text-[#1D1D1F] placeholder:text-[#86868B] transition-all focus:border-black/20 focus:outline-none focus:ring-2 focus:ring-black/15 dark:text-[#F5F5F7] dark:placeholder:text-[#6E6E73] dark:focus:border-white/25 dark:focus:ring-white/20"
              />

              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
                <span className="tabular-nums text-xs text-[#6E6E73] dark:text-[#8E8E93]">
                  Słów: {notesWordCount} · Znaków: {notesText.length}
                </span>

                {notesText.length > 0 &&
                  (confirmClearNotes ? (
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-[#FF453A]">
                        Wyczyścić notatki?
                      </span>
                      <button
                        type="button"
                        onClick={() => handleNotesChange('')}
                        className="rounded-full bg-[#FF453A] px-3.5 py-1.5 text-xs font-semibold text-white transition-all hover:bg-[#FF6961] active:scale-[0.98]"
                      >
                        Tak, wyczyść
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmClearNotes(false)}
                        className="rounded-full border border-black/[0.1] px-3.5 py-1.5 text-xs font-medium text-[#6E6E73] hover:bg-black/[0.05] dark:border-white/[0.12] dark:text-[#A1A1A6] dark:hover:bg-white/[0.08]"
                      >
                        Anuluj
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmClearNotes(true)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#FF453A]/25 bg-[#FF453A]/10 px-3.5 py-1.5 text-xs font-medium text-[#D70015] transition-all hover:bg-[#FF453A]/20 active:scale-[0.98] dark:text-[#FF6961]"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Wyczyść notatki</span>
                    </button>
                  ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}

export default SubjectTemplate;
