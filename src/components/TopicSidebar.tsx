import {
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Heart,
  Search,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { ActiveTab, StudyProgressState, Topic } from '../types/math.ts';
import {
  searchProblemsAcrossTopics,
  type ProgressStats,
} from '../utils/studyProgress.ts';

interface TopicSidebarProps {
  allTopics: Topic[];
  topics: Topic[];
  selectedSubtopicId: string;
  activeTab: ActiveTab;
  activeSpecialView: 'none' | 'review' | 'favorites';
  onOpenReviewView: () => void;
  onOpenFavoritesView: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectSubtopic: (subtopicId: string) => void;
  onSelectProblemFromSearch: (subtopicId: string, problemId: string) => void;
  progress: StudyProgressState;
  stats: ProgressStats;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function TopicSidebar({
  allTopics,
  topics,
  selectedSubtopicId,
  activeTab,
  activeSpecialView,
  onOpenReviewView,
  onOpenFavoritesView,
  searchQuery,
  onSearchChange,
  onSelectSubtopic,
  onSelectProblemFromSearch,
  progress,
  stats,
  mobileOpen,
  onCloseMobile,
}: TopicSidebarProps) {
  const [collapsedTopics, setCollapsedTopics] = useState<Record<string, boolean>>({});
  const desktopAsideRef = useRef<HTMLElement>(null);

  const matchingProblems = useMemo(
    () => searchProblemsAcrossTopics(allTopics, searchQuery, 6),
    [allTopics, searchQuery],
  );

  useEffect(() => {
    const aside = desktopAsideRef.current;
    if (!aside || activeSpecialView !== 'none') return;
    const activeBtn = aside.querySelector<HTMLElement>('[aria-current="page"]');
    activeBtn?.scrollIntoView({ block: 'nearest' });
  }, [selectedSubtopicId, topics.length, activeSpecialView]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseMobile();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen, onCloseMobile]);

  const toggleTopic = (topicId: string) => {
    setCollapsedTopics((prev) => ({ ...prev, [topicId]: !prev[topicId] }));
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-white transition-colors dark:bg-[#0F172A]">
      {/* Study Progress Bar + Review & Favorites Shortcuts */}
      <div className="border-b border-slate-200 p-5 dark:border-slate-800">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-sm font-bold text-[#0F2557] dark:text-slate-100">
            Postęp nauki
          </span>
          <span
            data-testid="overall-progress-percent"
            className="font-mono-num text-sm font-bold text-teal-700 dark:text-teal-300"
          >
            {stats.overallPercent}%
          </span>
        </div>
        <div
          role="progressbar"
          aria-label="Ogólny postęp nauki"
          aria-valuenow={stats.overallPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-600 via-violet-500 to-teal-400 transition-all duration-200"
            style={{ width: `${stats.overallPercent}%` }}
          />
        </div>
        <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600 dark:text-slate-400 font-mono-num">
          <span>
            Teoria: {stats.masteredSubtopics}/{stats.totalSubtopics}
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Zadania: {stats.completedProblems}/{stats.totalProblems}
          </span>
        </div>

        {/* Dedicated "Do powtórki" & "Ulubione" Access Buttons */}
        <div className="mt-3.5 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => {
              onOpenReviewView();
              onCloseMobile();
            }}
            aria-current={activeSpecialView === 'review' ? 'page' : undefined}
            className={`flex min-h-[40px] items-center justify-between gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-orange-500 ${
              activeSpecialView === 'review'
                ? 'border-orange-400 bg-orange-50 text-orange-950 shadow-xs dark:border-orange-400/60 dark:bg-orange-950/55 dark:text-orange-100'
                : stats.reviewCount > 0
                  ? 'border-orange-200 bg-orange-50/60 text-orange-900 hover:bg-orange-100/70 dark:border-orange-500/35 dark:bg-orange-950/30 dark:text-orange-200 dark:hover:bg-orange-950/50'
                  : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:bg-orange-50/50 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <span className="inline-flex items-center gap-1.5 truncate">
              <Bookmark
                className={`h-3.5 w-3.5 shrink-0 ${
                  stats.reviewCount > 0 || activeSpecialView === 'review'
                    ? 'text-orange-600 dark:text-orange-400'
                    : 'text-slate-400'
                }`}
                aria-hidden="true"
              />
              <span className="truncate">Powtórka</span>
            </span>
            <span
              data-testid="sidebar-review-count"
              className="font-mono-num font-bold text-orange-700 dark:text-orange-300"
            >
              {stats.reviewCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              onOpenFavoritesView();
              onCloseMobile();
            }}
            aria-current={activeSpecialView === 'favorites' ? 'page' : undefined}
            className={`flex min-h-[40px] items-center justify-between gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-pink-500 ${
              activeSpecialView === 'favorites'
                ? 'border-pink-400 bg-pink-50 text-pink-950 shadow-xs dark:border-pink-400/60 dark:bg-pink-950/55 dark:text-pink-100'
                : stats.favoriteCount > 0
                  ? 'border-pink-200 bg-pink-50/60 text-pink-900 hover:bg-pink-100/70 dark:border-pink-500/35 dark:bg-pink-950/30 dark:text-pink-200 dark:hover:bg-pink-950/50'
                  : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:bg-pink-50/50 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <span className="inline-flex items-center gap-1.5 truncate">
              <Heart
                className={`h-3.5 w-3.5 shrink-0 ${
                  stats.favoriteCount > 0 || activeSpecialView === 'favorites'
                    ? 'fill-pink-500 text-pink-600 dark:text-pink-400'
                    : 'text-slate-400'
                }`}
                aria-hidden="true"
              />
              <span className="truncate">Ulubione</span>
            </span>
            <span
              data-testid="sidebar-favorite-count"
              className="font-mono-num font-bold text-pink-700 dark:text-pink-300"
            >
              {stats.favoriteCount}
            </span>
          </button>
        </div>
      </div>

      {/* Topic & Task Search */}
      <div className="border-b border-slate-200 p-4 dark:border-slate-800">
        <label htmlFor="topic-search-input" className="sr-only">
          Wyszukaj temat, podpunkt lub zadanie
        </label>
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id="topic-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Szukaj tematu lub zadania..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-teal-400 dark:focus:bg-slate-900"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Wyczyść wyszukiwanie"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Topics, Subtopics & Direct Task Search Results */}
      <nav aria-label="Spis tematów i podpunktów" className="flex-1 overflow-y-auto p-3">
        {searchQuery.trim().length >= 2 && matchingProblems.length > 0 && (
          <div className="mb-4 rounded-xl border border-teal-200/80 bg-teal-50/50 p-2.5 dark:border-teal-500/30 dark:bg-teal-950/30">
            <div className="px-1.5 text-[11px] font-bold text-teal-800 dark:text-teal-300">
              Pasujące zadania ({matchingProblems.length})
            </div>
            <ul className="mt-1.5 space-y-1">
              {matchingProblems.map(({ subtopic, problem }) => (
                <li key={problem.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectProblemFromSearch(subtopic.id, problem.id);
                      onCloseMobile();
                    }}
                    className="flex w-full flex-col rounded-lg px-2 py-1.5 text-left text-xs transition-colors hover:bg-white/90 dark:hover:bg-slate-800/90"
                  >
                    <span className="font-mono-num font-bold text-[#0F2557] dark:text-teal-200">
                      {problem.numberLabel} · {subtopic.code}
                    </span>
                    <span className="truncate text-[11px] text-slate-600 dark:text-slate-300">
                      {problem.statement.replace(/\$\$?|\\\[|\\\]/g, '').slice(0, 56)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {topics.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
            Brak tematów pasujących do frazy „{searchQuery}”.
          </div>
        ) : (
          <ul className="space-y-2">
            {topics.map((topic) => {
              const isCollapsed = Boolean(collapsedTopics[topic.id]) && !searchQuery;
              return (
                <li
                  key={topic.id}
                  className="border-b border-slate-100 pb-2 last:border-b-0 dark:border-slate-800/80"
                >
                  <button
                    type="button"
                    aria-expanded={!isCollapsed}
                    onClick={() => toggleTopic(topic.id)}
                    className="flex w-full items-start justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-sm font-bold text-violet-950 transition-colors hover:bg-violet-50/70 focus-visible:outline-2 focus-visible:outline-violet-600 dark:text-violet-200 dark:hover:bg-violet-950/40"
                  >
                    <span className="leading-snug">{topic.title}</span>
                    {isCollapsed ? (
                      <ChevronRight
                        className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                        aria-hidden="true"
                      />
                    ) : (
                      <ChevronDown
                        className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                        aria-hidden="true"
                      />
                    )}
                  </button>

                  {!isCollapsed && (
                    <ul className="mt-1 space-y-1 pl-2">
                      {topic.subtopics.map((sub) => {
                        const isSelected =
                          activeSpecialView === 'none' && sub.id === selectedSubtopicId;
                        const isMastered = progress.masteredSubtopicIds.includes(sub.id);
                        const isFlaggedReview = (progress.reviewSubtopicIds ?? []).includes(
                          sub.id,
                        );
                        const doneCount = sub.problems.filter((p) =>
                          progress.completedProblemIds.includes(p.id),
                        ).length;

                        return (
                          <li key={sub.id}>
                            <button
                              type="button"
                              onClick={() => {
                                onSelectSubtopic(sub.id);
                                onCloseMobile();
                              }}
                              aria-current={isSelected ? 'page' : undefined}
                              className={`flex w-full items-start gap-2.5 rounded-xl border px-3 py-2.5 text-left text-sm transition-all duration-150 focus-visible:outline-2 focus-visible:outline-blue-600 ${
                                isSelected
                                  ? 'border-indigo-200/90 bg-gradient-to-r from-indigo-50 via-blue-50/70 to-violet-50/70 font-semibold text-[#1E3A8A] shadow-xs dark:border-indigo-500/40 dark:from-indigo-950/80 dark:via-blue-950/60 dark:to-violet-950/60 dark:text-indigo-200'
                                  : 'border-transparent text-slate-700 hover:bg-slate-50 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
                              }`}
                            >
                              <span
                                className={`font-mono-num mt-0.5 shrink-0 text-xs font-bold ${
                                  isSelected
                                    ? 'text-teal-700 dark:text-teal-300'
                                    : 'text-slate-500 dark:text-slate-400'
                                }`}
                              >
                                {sub.code}
                              </span>
                              <span className="flex-1 min-w-0">
                                <span className="block leading-snug">{sub.title}</span>
                                <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-normal text-slate-500 dark:text-slate-400">
                                  {activeTab === 'teoria' ? (
                                    isMastered ? (
                                      <span className="inline-flex items-center gap-1 font-medium text-emerald-700 dark:text-emerald-400">
                                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                        Opanowane
                                      </span>
                                    ) : (
                                      <span>Do opanowania</span>
                                    )
                                  ) : (
                                    <span className="font-mono-num">
                                      Zadania: {doneCount}/{sub.problems.length}
                                    </span>
                                  )}
                                  {isFlaggedReview && (
                                    <span className="font-semibold text-orange-700 dark:text-orange-400">
                                      · Do powtórki
                                    </span>
                                  )}
                                </span>
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </nav>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside
        ref={desktopAsideRef}
        className="hidden w-80 shrink-0 border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0F172A] lg:block"
      >
        <div className="sticky top-16 h-[calc(100vh-4rem)]">{sidebarContent}</div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Spis tematów"
        >
          <div
            aria-hidden="true"
            onClick={onCloseMobile}
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-[1px]"
          />
          <div className="relative z-10 flex w-[86vw] max-w-sm flex-col bg-white shadow-xl dark:bg-[#0F172A]">
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-800">
              <span className="font-display text-base font-bold text-[#0F2557] dark:text-slate-100">
                Tematy i podpunkty
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Zamknij menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 overflow-hidden">{sidebarContent}</div>
          </div>
        </div>
      )}
    </>
  );
}
