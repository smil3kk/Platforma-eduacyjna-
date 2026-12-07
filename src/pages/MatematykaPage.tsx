import {
  AlertCircle,
  ArrowUp,
  CheckCircle2,
  Loader2,
  Upload,
} from 'lucide-react';
import { MotionConfig } from 'motion/react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FavoritesListView } from '../components/FavoritesListView.tsx';
import { FormulaSheetView } from '../components/FormulaSheetView.tsx';
import { GlossaryView } from '../components/GlossaryView.tsx';
import { ReviewListView } from '../components/ReviewListView.tsx';
import { StudyControlBar } from '../components/StudyControlBar.tsx';
import { TasksView } from '../components/TasksView.tsx';
import { TheoryView } from '../components/TheoryView.tsx';
import { TopBar } from '../components/TopBar.tsx';
import { TopicSidebar } from '../components/TopicSidebar.tsx';
import { UploadMaterialsModal } from '../components/UploadMaterialsModal.tsx';
import type {
  ActiveTab,
  LearningStoreData,
  ProblemSolution,
  StudyProgressState,
  TextScaleLevel,
  ThemeMode,
  TheorySubView,
} from '../types/math.ts';
import {
  PROGRESS_STORAGE_KEY,
  calculateStudyProgress,
  collectFavoriteProblems,
  collectReviewItems,
  filterTopicsByQuery,
  getAdjacentSubtopics,
  toggleIdInList,
} from '../utils/studyProgress.ts';
import {
  TEXT_SCALE_STORAGE_KEY,
  THEME_STORAGE_KEY,
  getTextScaleMultiplier,
  resolveInitialTextScale,
  resolveInitialTheme,
  stepTextScale,
} from '../utils/userPreferences.ts';

function loadSavedProgress(): StudyProgressState {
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

function loadInitialTheme(): ThemeMode {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    const prefersDark =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches;
    return resolveInitialTheme(stored, prefersDark);
  } catch {
    return 'light';
  }
}

function loadInitialTextScale(): TextScaleLevel {
  try {
    const stored = window.localStorage.getItem(TEXT_SCALE_STORAGE_KEY);
    return resolveInitialTextScale(stored);
  } catch {
    return 'md';
  }
}

export interface MatematykaPageProps {
  externalTheme?: ThemeMode;
  onExternalToggleTheme?: () => void;
}

export function MatematykaPage({
  externalTheme,
  onExternalToggleTheme,
}: MatematykaPageProps = {}) {
  const [store, setStore] = useState<LearningStoreData | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [internalTheme, setInternalTheme] = useState<ThemeMode>(() =>
    loadInitialTheme(),
  );
  const theme = externalTheme ?? internalTheme;

  const [textScale, setTextScale] = useState<TextScaleLevel>(() =>
    loadInitialTextScale(),
  );
  const [focusMode, setFocusMode] = useState(false);

  const [activeTab, setActiveTab] = useState<ActiveTab>('teoria');
  const [theorySubView, setTheorySubView] = useState<TheorySubView>('lekcja');
  const [specialView, setSpecialView] = useState<'none' | 'review' | 'favorites'>('none');
  const [selectedSubtopicId, setSelectedSubtopicId] = useState<string>('sub-5-1');
  const [highlightedProblemId, setHighlightedProblemId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const [progress, setProgress] = useState<StudyProgressState>(() =>
    loadSavedProgress(),
  );

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2400);
  }, []);

  // Sync Dark/Light theme class immediately on <html> and persist in localStorage
  useEffect(() => {
    if (externalTheme !== undefined) return;
    const root = document.documentElement;
    if (internalTheme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, internalTheme);
    } catch {
      // Ignore storage restrictions
    }
  }, [externalTheme, internalTheme]);

  // Persist text scaling preference
  useEffect(() => {
    try {
      window.localStorage.setItem(TEXT_SCALE_STORAGE_KEY, textScale);
    } catch {
      // Ignore storage restrictions
    }
  }, [textScale]);

  // Escape exits Focus Mode cleanly
  useEffect(() => {
    if (!focusMode) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !uploadModalOpen) {
        setFocusMode(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [focusMode, uploadModalOpen]);

  // Track scroll position for Back-to-Top button
  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 320);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Persist user progress (mastered, completed, review, favorites) in localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota issues in restricted modes
    }
  }, [progress]);

  // Load persisted materials, topics, and glossary from server on mount
  useEffect(() => {
    let active = true;
    async function fetchMaterials() {
      setLoading(true);
      setLoadError(null);
      try {
        const res = await fetch('/api/materials');
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || 'Nie udało się pobrać materiałów.');
        }
        if (!active) return;
        setStore(data as LearningStoreData);

        const allSubs = (data as LearningStoreData).topics.flatMap((t) => t.subtopics);
        if (allSubs.length > 0 && !allSubs.some((s) => s.id === 'sub-5-1')) {
          setSelectedSubtopicId(allSubs[0].id);
        }
      } catch (err) {
        if (!active) return;
        setLoadError(
          err instanceof Error ? err.message : 'Błąd połączenia z serwerem.',
        );
      } finally {
        if (active) setLoading(false);
      }
    }
    void fetchMaterials();
    return () => {
      active = false;
    };
  }, []);

  // Scroll to highlighted problem when jumping from Do powtórki / Ulubione / Search
  useEffect(() => {
    if (!highlightedProblemId || activeTab !== 'zadania' || specialView !== 'none') return;
    const timer = window.setTimeout(() => {
      const el = document.getElementById(`problem-card-${highlightedProblemId}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [highlightedProblemId, activeTab, specialView, selectedSubtopicId]);

  const topics = store?.topics ?? [];
  const glossary = store?.glossary ?? [];

  const filteredTopics = useMemo(
    () => filterTopicsByQuery(topics, searchQuery),
    [topics, searchQuery],
  );

  const progressStats = useMemo(
    () => calculateStudyProgress(topics, progress),
    [topics, progress],
  );

  const reviewItems = useMemo(
    () => collectReviewItems(topics, progress),
    [topics, progress],
  );

  const favoriteProblems = useMemo(
    () => collectFavoriteProblems(topics, progress.favoriteProblemIds ?? []),
    [topics, progress.favoriteProblemIds],
  );

  const activeSelection = useMemo(() => {
    for (const topic of topics) {
      const found = topic.subtopics.find((s) => s.id === selectedSubtopicId);
      if (found) {
        return { topic, subtopic: found };
      }
    }
    const firstTopic = topics[0];
    if (firstTopic && firstTopic.subtopics[0]) {
      return { topic: firstTopic, subtopic: firstTopic.subtopics[0] };
    }
    return null;
  }, [topics, selectedSubtopicId]);

  const adjacentSubtopics = useMemo(
    () =>
      activeSelection
        ? getAdjacentSubtopics(topics, activeSelection.subtopic.id)
        : { prev: null, next: null, currentIndex: -1, total: 0 },
    [topics, activeSelection],
  );

  const handleToggleMastered = (subtopicId: string) => {
    const willBeMastered = !progress.masteredSubtopicIds.includes(subtopicId);
    setProgress((prev) => ({
      ...prev,
      masteredSubtopicIds: toggleIdInList(prev.masteredSubtopicIds, subtopicId),
    }));
    showToast(
      willBeMastered
        ? 'Podpunkt oznaczony jako opanowany · Postęp zapisany'
        : 'Zmieniono status podpunktu · Postęp zapisany',
    );
  };

  const handleToggleSubtopicReview = (subtopicId: string) => {
    const willAdd = !(progress.reviewSubtopicIds ?? []).includes(subtopicId);
    setProgress((prev) => ({
      ...prev,
      reviewSubtopicIds: toggleIdInList(prev.reviewSubtopicIds ?? [], subtopicId),
    }));
    showToast(
      willAdd
        ? 'Dodano podpunkt do powtórki · Postęp zapisany'
        : 'Usunięto podpunkt z listy do powtórki · Postęp zapisany',
    );
  };

  const handleToggleProblemCompleted = (problemId: string) => {
    const willBeDone = !progress.completedProblemIds.includes(problemId);
    setProgress((prev) => ({
      ...prev,
      completedProblemIds: toggleIdInList(prev.completedProblemIds, problemId),
    }));
    showToast(
      willBeDone
        ? 'Zadanie oznaczone jako wykonane · Postęp zapisany'
        : 'Odznaczono zadanie · Postęp zapisany',
    );
  };

  const handleToggleProblemReview = (problemId: string) => {
    const willAdd = !(progress.reviewProblemIds ?? []).includes(problemId);
    setProgress((prev) => ({
      ...prev,
      reviewProblemIds: toggleIdInList(prev.reviewProblemIds ?? [], problemId),
    }));
    showToast(
      willAdd
        ? 'Dodano zadanie do powtórki · Postęp zapisany'
        : 'Usunięto zadanie z listy do powtórki · Postęp zapisany',
    );
  };

  const handleToggleProblemFavorite = (problemId: string) => {
    const willAdd = !(progress.favoriteProblemIds ?? []).includes(problemId);
    setProgress((prev) => ({
      ...prev,
      favoriteProblemIds: toggleIdInList(prev.favoriteProblemIds ?? [], problemId),
    }));
    showToast(
      willAdd
        ? 'Dodano do ulubionych zadań · Postęp zapisany'
        : 'Usunięto z ulubionych zadań · Postęp zapisany',
    );
  };

  const handleSolutionLoaded = (problemId: string, solution: ProblemSolution) => {
    setStore((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        topics: prev.topics.map((topic) => ({
          ...topic,
          subtopics: topic.subtopics.map((sub) => ({
            ...sub,
            problems: sub.problems.map((prob) =>
              prob.id === problemId ? { ...prob, solution } : prob,
            ),
          })),
        })),
      };
    });
  };

  const handleHintLoaded = (problemId: string, hint: string) => {
    setStore((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        topics: prev.topics.map((topic) => ({
          ...topic,
          subtopics: topic.subtopics.map((sub) => ({
            ...sub,
            problems: sub.problems.map((prob) =>
              prob.id === problemId ? { ...prob, hint } : prob,
            ),
          })),
        })),
      };
    });
  };

  const handleStoreUpdated = (nextStore: LearningStoreData) => {
    setStore(nextStore);
    const allSubs = nextStore.topics.flatMap((t) => t.subtopics);
    if (allSubs.length > 0 && !allSubs.some((s) => s.id === selectedSubtopicId)) {
      setSelectedSubtopicId(allSubs[allSubs.length - 1].id);
    }
    showToast('Zaktualizowano materiały w Twojej bibliotece');
  };

  const handleSelectSubtopic = (subtopicId: string) => {
    setSelectedSubtopicId(subtopicId);
    setSpecialView('none');
    setHighlightedProblemId(null);
    if (activeTab === 'teoria') {
      setTheorySubView('lekcja');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSubtopicTheory = (subtopicId: string) => {
    setSelectedSubtopicId(subtopicId);
    setSpecialView('none');
    setActiveTab('teoria');
    setTheorySubView('lekcja');
    setHighlightedProblemId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenProblemInTasks = (subtopicId: string, problemId: string) => {
    setSelectedSubtopicId(subtopicId);
    setSpecialView('none');
    setActiveTab('zadania');
    setHighlightedProblemId(problemId);
  };

  const handleToggleTheme = () => {
    if (onExternalToggleTheme) {
      onExternalToggleTheme();
      return;
    }
    setInternalTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const fontScaleMultiplier = getTextScaleMultiplier(textScale);

  return (
    <MotionConfig reducedMotion={focusMode ? 'always' : 'user'}>
      <div
        data-focus-mode={focusMode ? 'true' : 'false'}
        className="min-h-screen bg-[#F6F8FC] text-slate-900 transition-colors dark:bg-[#0B1221] dark:text-slate-100"
      >
        <TopBar
          activeTab={activeTab}
          theme={theme}
          focusMode={focusMode}
          onTabChange={(tab) => {
            setActiveTab(tab);
            setSpecialView('none');
            setHighlightedProblemId(null);
            if (tab === 'teoria') {
              setTheorySubView('lekcja');
            }
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onToggleTheme={handleToggleTheme}
          onOpenUpload={() => setUploadModalOpen(true)}
          onToggleMobileMenu={() => setMobileMenuOpen(true)}
        />

        {loading ? (
          <main className="mx-auto flex max-w-2xl flex-col items-center justify-center px-6 py-24 text-center">
            <Loader2
              className="h-8 w-8 animate-spin text-[#1E3A8A] dark:text-teal-300"
              aria-hidden="true"
            />
            <p className="mt-4 text-sm font-medium text-slate-600 dark:text-slate-300">
              Wczytuję Twoje materiały, kartę wzorów i zapisany postęp nauki...
            </p>
          </main>
        ) : loadError ? (
          <main className="mx-auto max-w-xl px-6 py-20">
            <div className="rounded-2xl border border-rose-200 bg-white p-6 dark:border-rose-500/40 dark:bg-[#131D33]">
              <div className="flex items-center gap-2.5 text-base font-bold text-rose-800 dark:text-rose-200">
                <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Nie udało się załadować platformy</span>
              </div>
              <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">{loadError}</p>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-4 rounded-xl bg-gradient-to-r from-[#1E3A8A] to-violet-700 px-4 py-2 text-sm font-semibold text-white hover:from-blue-800 hover:to-violet-800"
              >
                Odśwież stronę
              </button>
            </div>
          </main>
        ) : (
          <div className="mx-auto flex max-w-[1440px]">
            {!focusMode && (
              <TopicSidebar
                allTopics={topics}
                topics={filteredTopics}
                selectedSubtopicId={activeSelection?.subtopic.id ?? ''}
                activeTab={activeTab}
                activeSpecialView={specialView}
                onOpenReviewView={() => {
                  setSpecialView('review');
                  setHighlightedProblemId(null);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onOpenFavoritesView={() => {
                  setSpecialView('favorites');
                  setHighlightedProblemId(null);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                onSelectSubtopic={handleSelectSubtopic}
                onSelectProblemFromSearch={handleOpenProblemInTasks}
                progress={progress}
                stats={progressStats}
                mobileOpen={mobileMenuOpen}
                onCloseMobile={() => setMobileMenuOpen(false)}
              />
            )}

            <main
              className={`study-readable-content min-w-0 flex-1 px-4 py-7 sm:px-8 lg:py-9 ${
                focusMode ? 'lg:px-12' : 'lg:px-10'
              }`}
              style={{
                ['--study-font-scale' as string]: String(fontScaleMultiplier),
              }}
            >
              {activeSelection && (
                <StudyControlBar
                  activeTab={activeTab}
                  theorySubView={theorySubView}
                  showSubNav={specialView === 'none'}
                  onChangeTheorySubView={setTheorySubView}
                  textScale={textScale}
                  onStepTextScale={(dir) =>
                    setTextScale((prev) => stepTextScale(prev, dir))
                  }
                  onResetTextScale={() => setTextScale('md')}
                  focusMode={focusMode}
                  onToggleFocusMode={() => {
                    setFocusMode((prev) => {
                      const next = !prev;
                      if (next) {
                        setSpecialView('none');
                        setMobileMenuOpen(false);
                        if (activeTab === 'teoria' && theorySubView !== 'lekcja') {
                          setTheorySubView('lekcja');
                        }
                      }
                      return next;
                    });
                  }}
                />
              )}

              {specialView === 'review' ? (
                <ReviewListView
                  reviewSubtopics={reviewItems.subtopics}
                  reviewProblems={reviewItems.problems}
                  onOpenSubtopicTheory={handleOpenSubtopicTheory}
                  onOpenProblemInTasks={handleOpenProblemInTasks}
                  onRemoveSubtopicReview={handleToggleSubtopicReview}
                  onRemoveProblemReview={handleToggleProblemReview}
                  onCloseReview={() => setSpecialView('none')}
                />
              ) : specialView === 'favorites' ? (
                <FavoritesListView
                  favoriteProblems={favoriteProblems}
                  onOpenProblemInTasks={handleOpenProblemInTasks}
                  onRemoveFavorite={handleToggleProblemFavorite}
                  onClose={() => setSpecialView('none')}
                />
              ) : activeSelection ? (
                activeTab === 'teoria' ? (
                  theorySubView === 'lekcja' ? (
                    <TheoryView
                      topic={activeSelection.topic}
                      subtopic={activeSelection.subtopic}
                      adjacent={adjacentSubtopics}
                      isMastered={progress.masteredSubtopicIds.includes(
                        activeSelection.subtopic.id,
                      )}
                      isForReview={(progress.reviewSubtopicIds ?? []).includes(
                        activeSelection.subtopic.id,
                      )}
                      focusMode={focusMode}
                      onToggleMastered={handleToggleMastered}
                      onToggleReview={handleToggleSubtopicReview}
                      onGoToProblems={() => {
                        setActiveTab('zadania');
                        setHighlightedProblemId(null);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      onSelectSubtopic={handleSelectSubtopic}
                      onNotify={showToast}
                    />
                  ) : theorySubView === 'wzory' ? (
                    <FormulaSheetView
                      topics={topics}
                      onOpenSubtopic={handleOpenSubtopicTheory}
                      onNotify={showToast}
                    />
                  ) : (
                    <GlossaryView terms={glossary} />
                  )
                ) : (
                  <TasksView
                    topic={activeSelection.topic}
                    subtopic={activeSelection.subtopic}
                    adjacent={adjacentSubtopics}
                    completedProblemIds={progress.completedProblemIds}
                    reviewProblemIds={progress.reviewProblemIds ?? []}
                    favoriteProblemIds={progress.favoriteProblemIds ?? []}
                    highlightedProblemId={highlightedProblemId}
                    focusMode={focusMode}
                    onToggleProblemCompleted={handleToggleProblemCompleted}
                    onToggleProblemReview={handleToggleProblemReview}
                    onToggleProblemFavorite={handleToggleProblemFavorite}
                    onSolutionLoaded={handleSolutionLoaded}
                    onHintLoaded={handleHintLoaded}
                    onBackToTheory={() => {
                      setActiveTab('teoria');
                      setTheorySubView('lekcja');
                      setHighlightedProblemId(null);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    onSelectSubtopic={handleSelectSubtopic}
                    onOpenUpload={() => setUploadModalOpen(true)}
                    onNotify={showToast}
                  />
                )
              ) : (
                <div className="mx-auto max-w-xl rounded-2xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50/60 via-white to-violet-50/60 p-8 text-center shadow-sm dark:border-indigo-500/35 dark:from-indigo-950/40 dark:via-[#131D33] dark:to-violet-950/30">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100 text-[#1E3A8A] dark:bg-indigo-900/60 dark:text-indigo-200">
                    <Upload className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h1 className="mt-4 font-display text-xl font-bold text-violet-950 dark:text-violet-100">
                    Dodaj swoje pierwsze materiały z matematyki
                  </h1>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    Kliknij przycisk poniżej i wgraj pliki PDF lub zdjęcia z notatkami i
                    zadaniami — przygotujemy teorię od podstaw i zadania z Twoich plików.
                  </p>
                  <button
                    type="button"
                    onClick={() => setUploadModalOpen(true)}
                    className="mt-5 inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#1E3A8A] to-violet-700 px-5 py-2 text-sm font-semibold text-white hover:from-blue-800 hover:to-violet-800"
                  >
                    <Upload className="h-4 w-4 text-teal-200" aria-hidden="true" />
                    Dodaj moje materiały
                  </button>
                </div>
              )}
            </main>
          </div>
        )}

        {/* Back to Top Floating Button */}
        {showBackToTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Wróć na górę strony"
            data-testid="back-to-top-button"
            className="fixed bottom-5 right-5 z-30 inline-flex h-11 items-center gap-1.5 rounded-xl border border-indigo-200 bg-white/95 px-3.5 text-xs font-semibold text-[#0F2557] shadow-lg backdrop-blur-sm transition-all duration-150 hover:-translate-y-0.5 hover:border-teal-400 hover:bg-teal-50 dark:border-slate-700 dark:bg-[#131D33]/95 dark:text-slate-100 dark:hover:border-teal-400/60 dark:hover:bg-slate-800"
          >
            <ArrowUp className="h-4 w-4 text-teal-600 dark:text-teal-300" aria-hidden="true" />
            <span className="hidden sm:inline">Na górę</span>
          </button>
        )}

        {/* Save Progress & Copy Toast Notification */}
        {toastMessage && (
          <div
            role="status"
            aria-live="polite"
            data-testid="status-toast"
            className="fixed bottom-5 left-1/2 z-40 flex max-w-[92vw] -translate-x-1/2 items-center gap-2 rounded-xl border border-emerald-300/90 bg-emerald-950/95 px-4 py-2.5 text-xs font-semibold text-emerald-50 shadow-xl backdrop-blur-sm dark:border-emerald-400/40 dark:bg-emerald-900/95"
          >
            <CheckCircle2
              className="h-4 w-4 shrink-0 text-emerald-300"
              aria-hidden="true"
            />
            <span>{toastMessage}</span>
          </div>
        )}

        <UploadMaterialsModal
          open={uploadModalOpen}
          documents={store?.documents ?? []}
          onClose={() => setUploadModalOpen(false)}
          onStoreUpdated={handleStoreUpdated}
        />
      </div>
    </MotionConfig>
  );
}

export default MatematykaPage;
