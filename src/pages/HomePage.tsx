import {
  AlertCircle,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Clock,
  Cpu,
  Database,
  Download,
  GraduationCap,
  Search,
  ShieldCheck,
  Table2,
  Target,
  TrendingUp,
  Upload,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react';
import { ExamCountdownWidget } from '../components/ExamCountdownWidget.tsx';
import { PomodoroTimerWidget } from '../components/PomodoroTimerWidget.tsx';
import { informatykaEkonomicznaData } from '../data/informatykaEkonomiczna.ts';
import { SUBJECT_MODULES_MAP } from '../data/index.ts';
import type { LearningStoreData, StudyProgressState } from '../types/math.ts';
import {
  PORTAL_SUBJECTS,
  type PortalViewId,
  type SubjectId,
} from '../types/portal.ts';
import type {
  ManagedSubjectId,
  PortalSearchTarget,
  SubjectTabId,
} from '../types/subjectContent.ts';
import { getAppleSubjectTheme } from '../utils/appleTheme.ts';
import {
  buildPortalBackupData,
  buildSearchTargetsFromModules,
  calculateMasteryStats,
  getMatchingSubjectIds,
  getModuleTrackableIds,
  parsePortalBackupJson,
  restorePortalBackupData,
  searchPortalTargets,
  type SubjectMasteryMap,
} from '../utils/portalStorage.ts';
import {
  PROGRESS_STORAGE_KEY,
  calculateStudyProgress,
} from '../utils/studyProgress.ts';

interface HomePageProps {
  masteryMap: SubjectMasteryMap;
  wrongQuestionCount: number;
  onSelectSubject: (
    subjectId: PortalViewId,
    options?: { tab?: SubjectTabId; itemId?: string },
  ) => void;
  onOpenErrorReview: () => void;
  onBackupRestored?: () => void;
}

const FALLBACK_MATH_SEARCH_ITEMS = [
  {
    id: 'macierze',
    title: 'Macierze i działania na macierzach',
    subtitle: 'Dodawanie, mnożenie macierzy, macierz transponowana i odwrotna',
  },
  {
    id: 'wyznaczniki',
    title: 'Wyznaczniki (Sarrus, Laplace)',
    subtitle: 'Obliczanie wyznacznika 2x2, 3x3 i wyższych stopni',
  },
  {
    id: 'uklady-rownan',
    title: 'Układy równań (Cramer, Gauss, Kronecker-Capelli)',
    subtitle: 'Rozwiązywanie układów równań liniowych krok po kroku',
  },
  {
    id: 'rzad-macierzy',
    title: 'Rząd macierzy i macierz odwrotna',
    subtitle: 'Operacje elementarne na wierszach oraz metoda Gaussa-Jordana',
  },
  {
    id: 'funkcje-granice',
    title: 'Funkcje, granice i pochodne',
    subtitle: 'Dziedzina, granice ciągów i funkcji, pochodne oraz ekstrema',
  },
];

function loadSavedMathProgress(): StudyProgressState {
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) {
      return {
        masteredSubtopicIds: [],
        completedProblemIds: [],
        reviewSubtopicIds: [],
        reviewProblemIds: [],
        favoriteProblemIds: [],
      };
    }
    const parsed = JSON.parse(raw) as Partial<StudyProgressState>;
    return {
      masteredSubtopicIds: Array.isArray(parsed.masteredSubtopicIds)
        ? parsed.masteredSubtopicIds
        : [],
      completedProblemIds: Array.isArray(parsed.completedProblemIds)
        ? parsed.completedProblemIds
        : [],
      reviewSubtopicIds: Array.isArray(parsed.reviewSubtopicIds)
        ? parsed.reviewSubtopicIds
        : [],
      reviewProblemIds: Array.isArray(parsed.reviewProblemIds)
        ? parsed.reviewProblemIds
        : [],
      favoriteProblemIds: Array.isArray(parsed.favoriteProblemIds)
        ? parsed.favoriteProblemIds
        : [],
    };
  } catch {
    return {
      masteredSubtopicIds: [],
      completedProblemIds: [],
      reviewSubtopicIds: [],
      reviewProblemIds: [],
      favoriteProblemIds: [],
    };
  }
}

function getSubjectIcon(subjectId: SubjectId) {
  switch (subjectId) {
    case 'matematyka-1':
      return Calculator;
    case 'informatyka-ekonomiczna':
      return Database;
    case 'matematyka-finansowa':
      return TrendingUp;
    case 'technologie-informacyjne':
      return Cpu;
  }
}

export function HomePage({
  masteryMap,
  wrongQuestionCount,
  onSelectSubject,
  onOpenErrorReview,
  onBackupRestored,
}: HomePageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [mathStore, setMathStore] = useState<LearningStoreData | null>(null);
  const [backupRefreshSignal, setBackupRefreshSignal] = useState(0);
  const [backupFeedback, setBackupFeedback] = useState<{
    kind: 'success' | 'error';
    message: string;
  } | null>(null);
  const importInputRef = useRef<HTMLInputElement>(null);

  const savedMathProgress = useMemo(
    () => loadSavedMathProgress(),
    [backupRefreshSignal],
  );

  useEffect(() => {
    let active = true;
    async function loadMathMeta() {
      try {
        const res = await fetch('/api/materials');
        if (!res.ok) return;
        const data = (await res.json()) as LearningStoreData;
        if (active && Array.isArray(data.topics)) {
          setMathStore(data);
        }
      } catch {
        // Zapasowe hasła pozostają dostępne bez połączenia
      }
    }
    void loadMathMeta();
    return () => {
      active = false;
    };
  }, []);

  const mathSearchItems = useMemo(() => {
    if (!mathStore?.topics?.length) return FALLBACK_MATH_SEARCH_ITEMS;
    return mathStore.topics.flatMap((topic) =>
      topic.subtopics.map((sub) => ({
        id: sub.id,
        title: `${sub.code} ${sub.title}`,
        subtitle: `${topic.title} · ${topic.shortDescription}`,
      })),
    );
  }, [mathStore]);

  const allSearchTargets = useMemo(
    () => buildSearchTargetsFromModules([informatykaEkonomicznaData], mathSearchItems),
    [mathSearchItems],
  );

  const searchResults = useMemo(
    () => searchPortalTargets(allSearchTargets, searchQuery, 8),
    [allSearchTargets, searchQuery],
  );

  const matchingSubjectIds = useMemo(
    () => getMatchingSubjectIds(allSearchTargets, searchQuery),
    [allSearchTargets, searchQuery],
  );

  const subjectProgressMap = useMemo(() => {
    const map: Record<SubjectId, { percent: number; detail: string }> = {
      'matematyka-1': { percent: 0, detail: 'Postęp z teorii i zadań' },
      'informatyka-ekonomiczna': { percent: 0, detail: '0 z 0 elementów' },
      'matematyka-finansowa': { percent: 0, detail: '0 z 0 elementów' },
      'technologie-informacyjne': { percent: 0, detail: '0 z 0 elementów' },
    };

    if (mathStore?.topics?.length) {
      const stats = calculateStudyProgress(mathStore.topics, savedMathProgress);
      map['matematyka-1'] = {
        percent: stats.overallPercent,
        detail: `${stats.masteredSubtopics}/${stats.totalSubtopics} tematów · ${stats.completedProblems}/${stats.totalProblems} zadań`,
      };
    } else {
      const done =
        savedMathProgress.masteredSubtopicIds.length +
        savedMathProgress.completedProblemIds.length;
      map['matematyka-1'] = {
        percent: done > 0 ? Math.min(100, done * 4) : 0,
        detail:
          done > 0
            ? `${savedMathProgress.masteredSubtopicIds.length} tematów · ${savedMathProgress.completedProblemIds.length} zadań`
            : 'Otwórz, aby zacząć naukę',
      };
    }

    const managedIds: ManagedSubjectId[] = [
      'informatyka-ekonomiczna',
      'matematyka-finansowa',
      'technologie-informacyjne',
    ];
    for (const id of managedIds) {
      const mod = SUBJECT_MODULES_MAP[id];
      const validIds = getModuleTrackableIds(mod);
      const stats = calculateMasteryStats(masteryMap[id] ?? [], validIds);
      map[id] = {
        percent: stats.percent,
        detail: `${stats.mastered} z ${stats.total} kart i zadań`,
      };
    }

    return map;
  }, [mathStore, savedMathProgress, masteryMap]);

  const overallPercent = useMemo(() => {
    const readySubjects = PORTAL_SUBJECTS.filter((s) => s.status === 'ready');
    if (readySubjects.length === 0) return 0;
    const sum = readySubjects.reduce(
      (acc, subject) => acc + subjectProgressMap[subject.id].percent,
      0,
    );
    return Math.round(sum / readySubjects.length);
  }, [subjectProgressMap]);

  const hasQuery = searchQuery.trim().length > 0;
  const visibleSubjects = hasQuery
    ? PORTAL_SUBJECTS.filter((subject) => matchingSubjectIds.has(subject.id))
    : PORTAL_SUBJECTS;

  const handleJumpToResult = (target: PortalSearchTarget) => {
    onSelectSubject(target.subjectId, {
      tab: target.tab,
      itemId: target.itemId,
    });
  };

  const handleExportProgress = () => {
    try {
      const payload = buildPortalBackupData();
      const jsonText = JSON.stringify(payload, null, 2);
      const blob = new Blob([jsonText], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const today = new Date().toISOString().slice(0, 10);
      const link = document.createElement('a');
      link.href = url;
      link.download = `portal-studiow-postepy-${today}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      setBackupFeedback({
        kind: 'success',
        message:
          'Pobrano kopię zapasową postępów („Umiem to ✓”), kolokwiów, notatek oraz listy błędów (JSON).',
      });
    } catch {
      setBackupFeedback({
        kind: 'error',
        message: 'Nie udało się wyeksportować pliku kopii zapasowej.',
      });
    }
  };

  const handleImportFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    try {
      const text = await file.text();
      const parsed = parsePortalBackupJson(text);
      if (!parsed.ok) {
        setBackupFeedback({ kind: 'error', message: parsed.error });
        return;
      }
      restorePortalBackupData(parsed.data);
      setBackupRefreshSignal((prev) => prev + 1);
      onBackupRestored?.();
      setBackupFeedback({
        kind: 'success',
        message:
          'Przywrócono postępy („Umiem to ✓”), daty kolokwiów, notatki oraz listę błędów do powtórki.',
      });
    } catch {
      setBackupFeedback({
        kind: 'error',
        message: 'Nie udało się odczytać wybranego pliku kopii zapasowej.',
      });
    }
  };

  return (
    <div className="min-h-[calc(100vh-52px)] overflow-x-clip">
      <main className="mx-auto max-w-6xl px-3.5 pb-16 pt-8 sm:px-6 sm:pt-14 lg:px-8">
        {/* Sekcja nagłówkowa + wyszukiwarka w stylu Spotlight */}
        <section className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white/80 px-3.5 py-1.5 text-xs font-medium text-[#6E6E73] backdrop-blur-xl dark:border-white/[0.08] dark:bg-white/[0.05] dark:text-[#A1A1A6]">
            <span>Portal akademicki · Semestr I</span>
            <span aria-hidden="true" className="opacity-40">
              ·
            </span>
            <span className="tabular-nums font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
              Opanowano łącznie: {overallPercent}%
            </span>
          </div>

          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-[#1D1D1F] sm:text-5xl dark:text-[#F5F5F7]">
            Twoje centrum nauki
          </h1>

          <p className="mx-auto mt-3.5 max-w-xl text-base leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6]">
            Wszystkie przedmioty, ściągawki z polskiego Excela, losowe quizy i zadania
            krok po kroku w jednym spokojnym miejscu.
          </p>

          {/* Spotlight Search Bar */}
          <div className="relative mx-auto mt-8 max-w-2xl text-left">
            <label htmlFor="portal-home-search" className="sr-only">
              Szukaj zagadnień, wzorów lub funkcji Excela
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-[#86868B]"
                aria-hidden="true"
              />
              <input
                id="portal-home-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Szukaj zagadnień... (np. macierze, JEŻELI, WYSZUKAJ.PIONOWO, tabela przestawna, DZIŚ)"
                data-testid="portal-search-input"
                className="apple-glass w-full rounded-2xl py-3.5 pl-11 pr-11 text-sm text-[#1D1D1F] placeholder:text-[#86868B] transition-all duration-200 focus:border-black/20 focus:outline-none focus:ring-2 focus:ring-black/15 dark:text-[#F5F5F7] dark:placeholder:text-[#6E6E73] dark:focus:border-white/25 dark:focus:ring-2 dark:focus:ring-white/20"
              />
              {hasQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Wyczyść wyszukiwanie"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-[#86868B] transition-colors hover:bg-black/[0.06] hover:text-[#1D1D1F] dark:hover:bg-white/[0.1] dark:hover:text-[#F5F5F7]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            {hasQuery && (
              <div
                data-testid="portal-search-results"
                className="apple-glass mt-2.5 overflow-hidden rounded-2xl shadow-2xl"
              >
                {searchResults.length === 0 ? (
                  <div className="px-4 py-5 text-center text-xs text-[#6E6E73] dark:text-[#A1A1A6]">
                    Brak wyników dla hasła „{searchQuery}”. Spróbuj np. „JEŻELI”,
                    „WYSZUKAJ.PIONOWO”, „macierze” lub „DZIŚ”.
                  </div>
                ) : (
                  <ul className="divide-y divide-black/[0.06] dark:divide-white/[0.06]">
                    {searchResults.map((result) => {
                      const theme = getAppleSubjectTheme(result.subjectId);
                      return (
                        <li key={result.id}>
                          <button
                            type="button"
                            onClick={() => handleJumpToResult(result)}
                            className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
                          >
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                                  <span
                                    aria-hidden="true"
                                    className={`h-1.5 w-1.5 rounded-full ${theme.dotClass}`}
                                  />
                                  {result.subjectTitle}
                                </span>
                                <span className="text-[11px] text-[#6E6E73] dark:text-[#8E8E93]">
                                  {result.kindLabel}
                                </span>
                              </div>
                              <div className="mt-0.5 truncate text-sm font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">
                                {result.title}
                              </div>
                              <div className="truncate text-xs text-[#6E6E73] dark:text-[#A1A1A6]">
                                {result.subtitle}
                              </div>
                            </div>
                            <ArrowRight
                              className="h-4 w-4 shrink-0 text-[#86868B]"
                              aria-hidden="true"
                            />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Bento Row 1: Narzędzia (Najbliższe kolokwia + Timer Pomodoro) */}
        <section
          aria-label="Narzędzia do planowania nauki"
          className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2"
        >
          <ExamCountdownWidget refreshSignal={backupRefreshSignal} />
          <PomodoroTimerWidget />
        </section>

        {/* Bento Row 1.5: Trudne pytania do powtórki (Baza błędów z Informatyki Ekonomicznej) */}
        <section
          aria-labelledby="error-review-card-heading"
          className="mt-5"
        >
          <div
            data-testid="home-error-review-card"
            className="apple-glass relative overflow-hidden rounded-3xl p-5 sm:p-6"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full blur-3xl"
              style={{
                background:
                  wrongQuestionCount > 0
                    ? 'rgba(255, 159, 10, 0.16)'
                    : 'rgba(48, 209, 88, 0.14)',
              }}
            />

            <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-start gap-4">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${
                    wrongQuestionCount > 0
                      ? 'border-[#FF9F0A]/30 bg-[#FF9F0A]/15 text-[#C66F00] dark:text-[#FF9F0A]'
                      : 'border-[#30D158]/30 bg-[#30D158]/15 text-[#1E8E3E] dark:text-[#30D158]'
                  }`}
                >
                  <Target className="h-6 w-6" aria-hidden="true" />
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2
                      id="error-review-card-heading"
                      className="text-base font-semibold tracking-tight text-[#1D1D1F] sm:text-lg dark:text-[#F5F5F7]"
                    >
                      Trudne pytania do powtórki
                    </h2>
                    <span
                      data-testid="home-error-review-count"
                      className={`tabular-nums inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                        wrongQuestionCount > 0
                          ? 'border-[#FF9F0A]/35 bg-[#FF9F0A]/15 text-[#C66F00] dark:text-[#FF9F0A]'
                          : 'border-[#30D158]/30 bg-[#30D158]/12 text-[#1E8E3E] dark:text-[#30D158]'
                      }`}
                    >
                      {wrongQuestionCount}{' '}
                      {wrongQuestionCount === 1
                        ? 'pytanie'
                        : wrongQuestionCount >= 2 && wrongQuestionCount <= 4
                          ? 'pytania'
                          : 'pytań'}
                    </span>
                  </div>

                  <p className="mt-1 text-xs leading-relaxed text-[#6E6E73] sm:text-sm dark:text-[#A1A1A6]">
                    {wrongQuestionCount > 0
                      ? 'Masz zapisane błędy z Informatyki Ekonomicznej. Poprawna odpowiedź w szybkiej powtórce od razu usuwa pytanie z listy.'
                      : 'Nie masz zapisanych błędów. Przetestuj się w Symulatorze kolokwium lub poćwicz wzory w Piaskownicy formuł.'}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                {wrongQuestionCount > 0 ? (
                  <button
                    type="button"
                    onClick={onOpenErrorReview}
                    data-testid="home-quick-review-button"
                    className="inline-flex h-10 items-center gap-2 rounded-full bg-[#FF9F0A] px-5 text-xs font-semibold text-[#050507] transition-all duration-200 hover:bg-[#FFB340] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF9F0A]"
                  >
                    <span>Szybka powtórka</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        onSelectSubject('informatyka-ekonomiczna', { tab: 'piaskownica' })
                      }
                      className="inline-flex h-10 items-center gap-2 rounded-full border border-black/[0.1] bg-black/[0.04] px-4 text-xs font-semibold text-[#1D1D1F] transition-all duration-200 hover:bg-black/[0.08] active:scale-[0.98] dark:border-white/[0.12] dark:bg-white/[0.06] dark:text-[#F5F5F7] dark:hover:bg-white/[0.12]"
                    >
                      <Table2 className="h-3.5 w-3.5 text-[#30D158]" aria-hidden="true" />
                      <span>Piaskownica formuł</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onSelectSubject('informatyka-ekonomiczna', { tab: 'symulator' })
                      }
                      data-testid="home-open-simulator-button"
                      className="inline-flex h-10 items-center gap-2 rounded-full bg-[#30D158] px-5 text-xs font-semibold text-[#050507] transition-all duration-200 hover:bg-[#4ADE6F] active:scale-[0.98]"
                    >
                      <GraduationCap className="h-4 w-4" aria-hidden="true" />
                      <span>Symulator kolokwium</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Bento Row 2: 2x2 Siatka przedmiotów */}
        <section aria-labelledby="subjects-heading" className="mt-10">
          <div className="mb-4 flex items-baseline justify-between gap-3 px-1">
            <h2
              id="subjects-heading"
              className="text-lg font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]"
            >
              Przedmioty
            </h2>
            {hasQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs font-medium text-[#0A84FF] hover:underline"
              >
                Pokaż wszystkie ({PORTAL_SUBJECTS.length})
              </button>
            ) : (
              <span className="text-xs text-[#6E6E73] dark:text-[#6E6E73]">
                Wybierz moduł, aby kontynuować naukę
              </span>
            )}
          </div>

          {visibleSubjects.length === 0 ? (
            <div className="apple-glass rounded-3xl p-8 text-center">
              <p className="text-sm text-[#6E6E73] dark:text-[#A1A1A6]">
                Żaden przedmiot nie pasuje do wyszukiwania „{searchQuery}”.
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="mt-4 rounded-full bg-[#0A84FF] px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-[#2994FF] active:scale-[0.98]"
              >
                Wyczyść wyszukiwanie
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {visibleSubjects.map((subject) => {
                const Icon = getSubjectIcon(subject.id);
                const accent = getAppleSubjectTheme(subject.id);
                const prog = subjectProgressMap[subject.id];
                const isReady = subject.status === 'ready';

                return (
                  <button
                    key={subject.id}
                    type="button"
                    onClick={() => onSelectSubject(subject.id)}
                    data-testid={`subject-card-${subject.id}`}
                    className={`apple-glass group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-6 text-left transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-black/[0.14] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A84FF] dark:hover:border-white/[0.16] sm:p-7 ${
                      !isReady
                        ? 'opacity-75 saturate-[0.8] hover:opacity-95 hover:saturate-100'
                        : ''
                    }`}
                  >
                    {/* Subtelna poświata koloru przedmiotu na hover */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-100"
                      style={{ background: accent.hoverGlowStyle }}
                    />

                    <div className="relative">
                      {/* Górny wiersz: ikona squircle + status */}
                      <div className="flex items-start justify-between gap-4">
                        <div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105 ${accent.squircleClass}`}
                        >
                          <Icon className="h-6 w-6" aria-hidden="true" />
                        </div>

                        <div className="flex flex-col items-end gap-1">
                          {isReady ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#30D158]/25 bg-[#30D158]/12 px-2.5 py-0.5 text-[11px] font-semibold text-[#1E8E3E] dark:text-[#30D158]">
                              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                              <span>{subject.statusLabel}</span>
                            </span>
                          ) : (
                            <div className="flex items-center gap-1.5">
                              <span className="inline-flex items-center gap-1 rounded-full border border-black/[0.08] bg-black/[0.04] px-2.5 py-0.5 text-[11px] font-semibold text-[#6E6E73] dark:border-white/[0.1] dark:bg-white/[0.07] dark:text-[#A1A1A6]">
                                <Clock className="h-3 w-3 text-[#FF9F0A]" aria-hidden="true" />
                                <span>Wkrótce</span>
                              </span>
                              <span className="hidden rounded-full border border-[#FF9F0A]/20 bg-[#FF9F0A]/10 px-2 py-0.5 text-[10px] font-medium text-[#C66F00] sm:inline-flex dark:text-[#FF9F0A]">
                                {subject.statusLabel}
                              </span>
                            </div>
                          )}
                          <span className="text-[11px] font-medium text-[#6E6E73]">
                            {subject.semester}
                          </span>
                        </div>
                      </div>

                      {/* Tytuł i opis */}
                      <h3 className="mt-5 text-2xl font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
                        {subject.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6]">
                        {subject.description}
                      </p>

                      {/* Tagi zakresu */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {subject.highlights.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-black/[0.06] bg-black/[0.035] px-2.5 py-1 text-[11px] font-medium text-[#6E6E73] dark:border-white/[0.07] dark:bg-white/[0.05] dark:text-[#A1A1A6]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Pasek postępu (tylko gotowe przedmioty) lub informacja o statusie */}
                    <div className="relative mt-6 border-t border-black/[0.06] pt-5 dark:border-white/[0.08]">
                      {isReady ? (
                        <>
                          <div className="flex items-baseline justify-between gap-2 text-xs">
                            <span
                              data-testid={`subject-progress-label-${subject.id}`}
                              className={`tabular-nums font-semibold ${accent.textAccentClass}`}
                            >
                              Opanowano: {prog.percent}%
                            </span>
                            <span className="tabular-nums text-[11px] text-[#6E6E73]">
                              {prog.detail}
                            </span>
                          </div>

                          <div
                            role="progressbar"
                            aria-label={`Opanowanie przedmiotu ${subject.title}`}
                            aria-valuenow={prog.percent}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-black/[0.08] dark:bg-white/10"
                          >
                            <div
                              className={`h-full rounded-full transition-all duration-300 ${accent.progressFillClass}`}
                              style={{ width: `${prog.percent}%` }}
                            />
                          </div>

                          <div className="mt-4 flex items-center justify-between text-xs font-semibold">
                            <span className="text-[#6E6E73] dark:text-[#8E8E93]">
                              Otwórz materiały
                            </span>
                            <span
                              className={`inline-flex items-center gap-1 transition-transform duration-200 group-hover:translate-x-0.5 ${accent.textAccentClass}`}
                            >
                              <span>Przejdź</span>
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </span>
                          </div>
                        </>
                      ) : (
                        <div className="flex items-center justify-between gap-3 text-xs">
                          <span className="text-[#6E6E73] dark:text-[#8E8E93]">
                            Status: {subject.statusLabel}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#6E6E73] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#FF9F0A] dark:text-[#A1A1A6]">
                            <span>Zobacz zakres</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </section>
        {/* Stopka: dyskretna kopia zapasowa całego localStorage (JSON) */}
        <footer className="apple-glass mt-12 rounded-3xl p-5 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#30D158]/25 bg-[#30D158]/12 text-[#1E8E3E] dark:text-[#30D158]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h2 className="text-sm font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  Kopia zapasowa postępów
                </h2>
                <p className="mt-0.5 text-xs leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6]">
                  Zapisz lub przywróć jednym plikiem JSON: zaliczone tematy („Umiem to ✓”),
                  daty kolokwiów, własne notatki oraz listę błędów do powtórki.
                </p>
              </div>
            </div>

            <div className="flex w-full shrink-0 flex-col gap-2 sm:w-auto sm:flex-row sm:items-center sm:gap-2.5">
              <button
                type="button"
                onClick={handleExportProgress}
                data-testid="export-progress-button"
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-[#0A84FF] px-4 text-xs font-semibold text-white transition-all duration-200 ease-out hover:bg-[#2994FF] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A84FF] sm:w-auto"
              >
                <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Eksportuj postępy (JSON)</span>
              </button>

              <button
                type="button"
                onClick={() => importInputRef.current?.click()}
                data-testid="import-progress-button"
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full border border-black/[0.1] bg-black/[0.04] px-4 text-xs font-semibold text-[#1D1D1F] transition-all duration-200 ease-out hover:bg-black/[0.08] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A84FF] dark:border-white/[0.12] dark:bg-white/[0.06] dark:text-[#F5F5F7] dark:hover:border-white/[0.2] dark:hover:bg-white/[0.12] sm:w-auto"
              >
                <Upload className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Importuj postępy</span>
              </button>

              <input
                ref={importInputRef}
                type="file"
                accept=".json,application/json"
                onChange={handleImportFileChange}
                className="hidden"
                aria-label="Wybierz plik kopii zapasowej JSON"
              />
            </div>
          </div>

          {backupFeedback && (
            <div
              role="status"
              aria-live="polite"
              data-testid="backup-feedback"
              className={`mt-4 flex items-center gap-2 rounded-2xl border px-3.5 py-2.5 text-xs font-medium ${
                backupFeedback.kind === 'success'
                  ? 'border-[#30D158]/30 bg-[#30D158]/10 text-[#1E8E3E] dark:text-[#30D158]'
                  : 'border-[#FF453A]/30 bg-[#FF453A]/10 text-[#D70015] dark:text-[#FF6961]'
              }`}
            >
              {backupFeedback.kind === 'success' ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>{backupFeedback.message}</span>
            </div>
          )}
        </footer>
      </main>
    </div>
  );
}

export default HomePage;
