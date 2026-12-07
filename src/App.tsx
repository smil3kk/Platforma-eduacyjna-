import { useCallback, useEffect, useState } from 'react';
import { ErrorReviewView } from './components/ErrorReviewView.tsx';
import { PortalNavBar } from './components/PortalNavBar.tsx';
import { SubjectTemplate } from './components/SubjectTemplate.tsx';
import { informatykaEkonomicznaData } from './data/informatykaEkonomiczna.ts';
import { SUBJECT_MODULES_MAP } from './data/index.ts';
import { HomePage } from './pages/HomePage.tsx';
import { MatematykaPage } from './pages/MatematykaPage.tsx';
import { SubjectPlaceholderPage } from './pages/SubjectPlaceholderPage.tsx';
import type { ThemeMode } from './types/math.ts';
import {
  PORTAL_VIEW_STORAGE_KEY,
  getSubjectById,
  parseViewFromHash,
  resolveInitialPortalView,
  type PortalViewId,
} from './types/portal.ts';
import type { ManagedSubjectId, SubjectTabId } from './types/subjectContent.ts';
import {
  addWrongQuestionIds,
  loadSubjectMastery,
  loadWrongQuestionIds,
  removeWrongQuestionId,
  saveSubjectMastery,
  saveWrongQuestionIds,
  toggleMasteryItem,
  type SubjectMasteryMap,
} from './utils/portalStorage.ts';
import { THEME_STORAGE_KEY } from './utils/userPreferences.ts';

function loadInitialTheme(): ThemeMode {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') {
      return stored;
    }
    return 'dark';
  } catch {
    return 'dark';
  }
}

function loadInitialPortalView(): PortalViewId {
  try {
    const hash = typeof window !== 'undefined' ? window.location.hash : '';
    const stored =
      typeof window !== 'undefined'
        ? window.localStorage.getItem(PORTAL_VIEW_STORAGE_KEY)
        : null;
    return resolveInitialPortalView(hash, stored);
  } catch {
    return 'home';
  }
}

function isManagedSubjectId(view: PortalViewId): view is ManagedSubjectId {
  return (
    view === 'informatyka-ekonomiczna' ||
    view === 'matematyka-finansowa' ||
    view === 'technologie-informacyjne'
  );
}

export default function App() {
  const [activeView, setActiveView] = useState<PortalViewId>(() =>
    loadInitialPortalView(),
  );
  const [theme, setTheme] = useState<ThemeMode>(() => loadInitialTheme());
  const [masteryMap, setMasteryMap] = useState<SubjectMasteryMap>(() =>
    loadSubjectMastery(),
  );
  const [wrongQuestionIds, setWrongQuestionIds] = useState<string[]>(() =>
    loadWrongQuestionIds(),
  );
  const [subjectFocus, setSubjectFocus] = useState<{
    tab?: SubjectTabId;
    itemId?: string;
  }>({});

  // Synchronizuj motyw ciemny/jasny na <html> oraz w localStorage
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignoruj ograniczenia localStorage
    }
  }, [theme]);

  // Synchronizuj motyw między kartami przeglądarki
  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === THEME_STORAGE_KEY) {
        if (event.newValue === 'light' || event.newValue === 'dark') {
          setTheme(event.newValue);
        }
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  // Zapisuj aktywny widok w localStorage i synchronizuj hash URL
  useEffect(() => {
    try {
      window.localStorage.setItem(PORTAL_VIEW_STORAGE_KEY, activeView);
    } catch {
      // Ignoruj ograniczenia localStorage
    }

    const targetHash = `#${activeView}`;
    if (window.location.hash !== targetHash) {
      try {
        window.location.hash = targetHash;
      } catch {
        // Ignoruj ograniczenia zapisu hasha w osadzonych podglądach
      }
    }

    const activeSubject = getSubjectById(activeView);
    if (activeView === 'powtorka-bledow') {
      document.title = 'Szybka powtórka błędów — Portal Studiów';
    } else if (activeSubject) {
      document.title = `${activeSubject.title} — Portal Studiów`;
    } else {
      document.title = 'Portal Studiów — Wszystkie przedmioty';
    }
  }, [activeView]);

  // Obsługa przycisków Wstecz / Dalej w przeglądarce
  useEffect(() => {
    const handleHashChange = () => {
      const fromHash = parseViewFromHash(window.location.hash);
      if (fromHash) {
        setActiveView(fromHash);
      } else if (!window.location.hash || window.location.hash === '#') {
        setActiveView('home');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleSelectView = useCallback(
    (
      nextView: PortalViewId,
      options?: { tab?: SubjectTabId; itemId?: string },
    ) => {
      setSubjectFocus(options ?? {});
      setActiveView(nextView);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [],
  );

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleToggleMastered = useCallback(
    (subjectId: ManagedSubjectId, itemId: string) => {
      setMasteryMap((prev) => {
        const next = toggleMasteryItem(prev, subjectId, itemId);
        saveSubjectMastery(next);
        return next;
      });
    },
    [],
  );

  const handleBackupRestored = useCallback(() => {
    setMasteryMap(loadSubjectMastery());
    setWrongQuestionIds(loadWrongQuestionIds());
  }, []);

  const handleSaveWrongQuestions = useCallback((incomingIds: string[]) => {
    setWrongQuestionIds((prev) => {
      const next = addWrongQuestionIds(prev, incomingIds);
      saveWrongQuestionIds(next);
      return next;
    });
  }, []);

  const handleResolveWrongQuestion = useCallback((questionId: string) => {
    setWrongQuestionIds((prev) => {
      const next = removeWrongQuestionId(prev, questionId);
      saveWrongQuestionIds(next);
      return next;
    });
  }, []);

  const activeSubject = getSubjectById(activeView);
  const isReadyManagedSubject =
    isManagedSubjectId(activeView) && activeSubject?.status === 'ready';

  return (
    <div
      style={{
        ['--portal-nav-height' as string]: '52px',
      }}
      className="min-h-screen text-[#1D1D1F] transition-colors dark:text-[#F5F5F7]"
    >
      <PortalNavBar
        activeView={activeView}
        theme={theme}
        showThemeToggle={activeView !== 'matematyka-1'}
        onSelectView={(view) => handleSelectView(view)}
        onToggleTheme={handleToggleTheme}
      />

      {activeView === 'home' ? (
        <HomePage
          masteryMap={masteryMap}
          wrongQuestionCount={wrongQuestionIds.length}
          onSelectSubject={handleSelectView}
          onOpenErrorReview={() => handleSelectView('powtorka-bledow')}
          onBackupRestored={handleBackupRestored}
        />
      ) : activeView === 'powtorka-bledow' ? (
        <ErrorReviewView
          wrongQuestionIds={wrongQuestionIds}
          allQuestions={informatykaEkonomicznaData.quizQuestions}
          onMarkResolved={handleResolveWrongQuestion}
          onBackHome={() => handleSelectView('home')}
          onOpenSimulator={() =>
            handleSelectView('informatyka-ekonomiczna', { tab: 'symulator' })
          }
        />
      ) : activeView === 'matematyka-1' ? (
        <div className="matematyka-apple-scope">
          <MatematykaPage
            externalTheme={theme}
            onExternalToggleTheme={handleToggleTheme}
          />
        </div>
      ) : isReadyManagedSubject ? (
        <SubjectTemplate
          data={SUBJECT_MODULES_MAP[activeView]}
          masteredIds={masteryMap[activeView] ?? []}
          onToggleMastered={(itemId) => handleToggleMastered(activeView, itemId)}
          onBackHome={() => handleSelectView('home')}
          initialTab={subjectFocus.tab ?? 'sciagawka'}
          highlightedItemId={subjectFocus.itemId ?? null}
          savedWrongIds={wrongQuestionIds}
          onSaveWrongQuestions={handleSaveWrongQuestions}
          onOpenErrorReview={() => handleSelectView('powtorka-bledow')}
        />
      ) : activeSubject ? (
        <SubjectPlaceholderPage
          subject={activeSubject}
          onBackHome={() => handleSelectView('home')}
          onOpenReadySubject={(view) => handleSelectView(view)}
        />
      ) : (
        <HomePage
          masteryMap={masteryMap}
          wrongQuestionCount={wrongQuestionIds.length}
          onSelectSubject={handleSelectView}
          onOpenErrorReview={() => handleSelectView('powtorka-bledow')}
          onBackupRestored={handleBackupRestored}
        />
      )}
    </div>
  );
}
