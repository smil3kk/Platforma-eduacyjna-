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
    <div className="flex h-full flex-col bg-white/90 transition-colors dark:bg-[#0B0B0D]/90">
      {/* Study Progress Bar + Review & Favorites Shortcuts */}
      <div className="border-b border-black/[0.06] p-5 dark:border-white/[0.08]">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
            Postęp nauki
          </span>
          <span
            data-testid="overall-progress-percent"
            className="tabular-nums text-xs font-semibold text-[#0071E3] dark:text-[#409CFF]"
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
          className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-black/[0.08] dark:bg-white/10"
        >
          <div
            className="h-full rounded-full bg-[#0A84FF] transition-all duration-300"
            style={{ width: `${stats.overallPercent}%` }}
          />
        </div>
        <div className="tabular-nums mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-[#6E6E73] dark:text-[#A1A1A6]">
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
            className={`flex h-9 items-center justify-between gap-1.5 rounded-2xl border px-3 text-xs font-medium transition-all duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#FF9F0A] ${
              activeSpecialView === 'review'
                ? 'border-[#FF9F0A]/50 bg-[#FF9F0A]/15 text-[#C66F00] dark:text-[#FF9F0A]'
                : 'border-black/[0.07] bg-black/[0.03] text-[#1D1D1F] hover:bg-black/[0.06] dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-[#F5F5F7] dark:hover:bg-white/[0.08]'
            }`}
          >
            <span className="inline-flex items-center gap-1.5 truncate">
              <Bookmark
                className={`h-3.5 w-3.5 shrink-0 ${
                  stats.reviewCount > 0 || activeSpecialView === 'review'
                    ? 'text-[#FF9F0A]'
                    : 'text-[#86868B]'
                }`}
                aria-hidden="true"
              />
              <span className="truncate">Powtórka</span>
            </span>
            <span
              data-testid="sidebar-review-count"
              className="tabular-nums font-semibold text-[#C66F00] dark:text-[#FF9F0A]"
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
            className={`flex h-9 items-center justify-between gap-1.5 rounded-2xl border px-3 text-xs font-medium transition-all duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#FF375F] ${
              activeSpecialView === 'favorites'
                ? 'border-[#FF375F]/50 bg-[#FF375F]/15 text-[#D70015] dark:text-[#FF6482]'
                : 'border-black/[0.07] bg-black/[0.03] text-[#1D1D1F] hover:bg-black/[0.06] dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-[#F5F5F7] dark:hover:bg-white/[0.08]'
            }`}
          >
            <span className="inline-flex items-center gap-1.5 truncate">
              <Heart
                className={`h-3.5 w-3.5 shrink-0 ${
                  stats.favoriteCount > 0 || activeSpecialView === 'favorites'
                    ? 'fill-[#FF375F] text-[#FF375F]'
                    : 'text-[#86868B]'
                }`}
                aria-hidden="true"
              />
              <span className="truncate">Ulubione</span>
            </span>
            <span
              data-testid="sidebar-favorite-count"
              className="tabular-nums font-semibold text-[#D70015] dark:text-[#FF6482]"
            >
              {stats.favoriteCount}
            </span>
          </button>
        </div>
      </div>

      {/* Topic & Task Search */}
      <div className="border-b border-black/[0.06] p-4 dark:border-white/[0.08]">
        <label htmlFor="topic-search-input" className="sr-only">
          Wyszukaj temat, podpunkt lub zadanie
        </label>
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#86868B]"
            aria-hidden="true"
          />
          <input
            id="topic-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Szukaj zagadnień..."
            className="w-full rounded-2xl border border-black/[0.08] bg-black/[0.03] py-2 pl-9 pr-9 text-xs text-[#1D1D1F] placeholder:text-[#86868B] transition-all focus:border-black/20 focus:bg-white focus:outline-none focus:ring-2 focus:ring-black/15 dark:border-white/[0.08] dark:bg-white/[0.05] dark:text-[#F5F5F7] dark:placeholder:text-[#6E6E73] dark:focus:border-white/25 dark:focus:bg-black/60 dark:focus:ring-white/15"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Wyczyść wyszukiwanie"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#86868B] hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Topics, Subtopics & Direct Task Search Results */}
      <nav aria-label="Spis tematów i podpunktów" className="flex-1 overflow-y-auto p-3">
        {searchQuery.trim().length >= 2 && matchingProblems.length > 0 && (
          <div className="mb-4 rounded-2xl border border-[#0A84FF]/25 bg-[#0A84FF]/[0.08] p-2.5">
            <div className="px-1.5 text-[11px] font-semibold text-[#0071E3] dark:text-[#409CFF]">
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
                    className="flex w-full flex-col rounded-xl px-2.5 py-1.5 text-left text-xs transition-colors hover:bg-black/[0.05] dark:hover:bg-white/[0.08]"
                  >
                    <span className="tabular-nums font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                      {problem.numberLabel} · {subtopic.code}
                    </span>
                    <span className="truncate text-[11px] text-[#6E6E73] dark:text-[#A1A1A6]">
                      {problem.statement.replace(/\$\$?|\\\[|\\\]/g, '').slice(0, 56)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {topics.length === 0 ? (
          <div className="rounded-2xl border border-black/[0.06] bg-black/[0.03] p-4 text-center text-xs text-[#6E6E73] dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-[#A1A1A6]">
            Brak tematów pasujących do frazy „{searchQuery}”.
          </div>
        ) : (
          <ul className="space-y-2">
            {topics.map((topic) => {
              const isCollapsed = Boolean(collapsedTopics[topic.id]) && !searchQuery;
              return (
                <li
                  key={topic.id}
                  className="border-b border-black/[0.05] pb-2 last:border-b-0 dark:border-white/[0.06]"
                >
                  <button
                    type="button"
                    aria-expanded={!isCollapsed}
                    onClick={() => toggleTopic(topic.id)}
                    className="flex w-full items-start justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-semibold tracking-tight text-[#1D1D1F] transition-colors hover:bg-black/[0.04] focus-visible:outline-2 focus-visible:outline-[#0A84FF] dark:text-[#F5F5F7] dark:hover:bg-white/[0.06]"
                  >
                    <span className="leading-snug">{topic.title}</span>
                    {isCollapsed ? (
                      <ChevronRight
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#86868B]"
                        aria-hidden="true"
                      />
                    ) : (
                      <ChevronDown
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#86868B]"
                        aria-hidden="true"
                      />
                    )}
                  </button>

                  {!isCollapsed && (
                    <ul className="mt-1 space-y-1 pl-1.5">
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
                              className={`flex w-full items-start gap-2.5 rounded-2xl border px-3 py-2 text-left text-xs transition-all duration-200 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-[#0A84FF] ${
                                isSelected
                                  ? 'border-[#0A84FF]/35 bg-[#0A84FF]/12 font-semibold text-[#0071E3] dark:border-[#0A84FF]/40 dark:bg-[#0A84FF]/16 dark:text-[#F5F5F7]'
                                  : 'border-transparent text-[#6E6E73] hover:bg-black/[0.04] hover:text-[#1D1D1F] dark:text-[#A1A1A6] dark:hover:bg-white/[0.05] dark:hover:text-[#F5F5F7]'
                              }`}
                            >
                              <span
                                className={`tabular-nums mt-0.5 shrink-0 font-mono text-[11px] font-semibold ${
                                  isSelected
                                    ? 'text-[#0A84FF] dark:text-[#409CFF]'
                                    : 'text-[#86868B]'
                                }`}
                              >
                                {sub.code}
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block leading-snug">{sub.title}</span>
                                <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-normal text-[#86868B]">
                                  {activeTab === 'teoria' ? (
                                    isMastered ? (
                                      <span className="inline-flex items-center gap-1 font-medium text-[#1E8E3E] dark:text-[#30D158]">
                                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                                        Opanowane
                                      </span>
                                    ) : (
                                      <span>Do opanowania</span>
                                    )
                                  ) : (
                                    <span className="tabular-nums">
                                      Zadania: {doneCount}/{sub.problems.length}
                                    </span>
                                  )}
                                  {isFlaggedReview && (
                                    <span className="font-medium text-[#C66F00] dark:text-[#FF9F0A]">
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
        className="hidden w-80 shrink-0 border-r border-black/[0.06] bg-white/80 backdrop-blur-2xl dark:border-white/[0.08] dark:bg-[#0B0B0D]/80 lg:block"
      >
        <div className="sticky top-[calc(var(--portal-nav-height,0px)+4rem)] h-[calc(100vh-var(--portal-nav-height,0px)-4rem)]">
          {sidebarContent}
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Spis tematów"
        >
          <div
            aria-hidden="true"
            onClick={onCloseMobile}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />
          <div className="relative z-10 flex w-[86vw] max-w-sm flex-col border-r border-white/[0.08] bg-white shadow-2xl dark:bg-[#0B0B0D]">
            <div className="flex items-center justify-between border-b border-black/[0.06] px-4 py-3 dark:border-white/[0.08]">
              <span className="text-sm font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                Tematy i podpunkty
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Zamknij menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#6E6E73] hover:bg-black/[0.06] dark:text-[#A1A1A6] dark:hover:bg-white/[0.1]"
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
