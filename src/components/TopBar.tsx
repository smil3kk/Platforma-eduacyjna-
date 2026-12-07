import { Menu, Moon, Sun, Upload } from 'lucide-react';
import type { ActiveTab, ThemeMode } from '../types/math.ts';

interface TopBarProps {
  activeTab: ActiveTab;
  theme: ThemeMode;
  focusMode: boolean;
  onTabChange: (tab: ActiveTab) => void;
  onToggleTheme: () => void;
  onOpenUpload: () => void;
  onToggleMobileMenu: () => void;
}

export function TopBar({
  activeTab,
  theme,
  focusMode,
  onTabChange,
  onToggleTheme,
  onOpenUpload,
  onToggleMobileMenu,
}: TopBarProps) {
  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-30 h-16 border-b border-indigo-100/90 bg-white/95 backdrop-blur-md transition-colors dark:border-slate-800/90 dark:bg-[#0F172A]/95">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-1 px-2 sm:gap-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand Title */}
        <div className="flex items-center gap-1.5 shrink-0 sm:gap-3">
          {!focusMode && (
            <button
              type="button"
              onClick={onToggleMobileMenu}
              aria-label="Otwórz listę tematów"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-[#0F2557] transition-colors hover:bg-indigo-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800 sm:h-10 sm:w-10 lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
          <span className="font-display text-sm font-bold tracking-tight bg-gradient-to-r from-[#0F2557] via-indigo-800 to-violet-700 bg-clip-text text-transparent dark:from-sky-300 dark:via-indigo-300 dark:to-violet-300 whitespace-nowrap shrink-0 sm:text-lg">
            <span className="sm:hidden">Matematyka</span>
            <span className="hidden sm:inline">Matematyka od Podstaw</span>
          </span>
        </div>

        {/* Zone 2: Two Primary Navigation Tabs */}
        <nav
          role="tablist"
          aria-label="Główne sekcje nauki"
          className="flex items-center gap-0.5 sm:gap-2"
        >
          <button
            type="button"
            role="tab"
            id="tab-teoria"
            aria-selected={activeTab === 'teoria'}
            onClick={() => onTabChange('teoria')}
            className={`relative min-h-[38px] rounded-xl px-2 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:min-h-[40px] sm:px-5 sm:text-sm ${
              activeTab === 'teoria'
                ? 'bg-gradient-to-r from-indigo-50 to-violet-50 text-[#1E3A8A] dark:from-indigo-950/80 dark:to-violet-950/70 dark:text-indigo-200'
                : 'text-slate-600 hover:bg-slate-100/80 hover:text-[#0F2557] dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-white'
            }`}
          >
            TEORIA
            {activeTab === 'teoria' && (
              <span
                aria-hidden="true"
                className="absolute inset-x-2 -bottom-[13px] h-0.5 rounded-full bg-gradient-to-r from-blue-600 via-violet-500 to-teal-400 sm:inset-x-3 sm:-bottom-[12px]"
              />
            )}
          </button>

          <button
            type="button"
            role="tab"
            id="tab-zadania"
            aria-selected={activeTab === 'zadania'}
            onClick={() => onTabChange('zadania')}
            className={`relative min-h-[38px] rounded-xl px-2 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:min-h-[40px] sm:px-5 sm:text-sm ${
              activeTab === 'zadania'
                ? 'bg-gradient-to-r from-indigo-50 to-teal-50 text-[#1E3A8A] dark:from-indigo-950/80 dark:to-teal-950/70 dark:text-teal-200'
                : 'text-slate-600 hover:bg-slate-100/80 hover:text-[#0F2557] dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-white'
            }`}
          >
            ZADANIA
            {activeTab === 'zadania' && (
              <span
                aria-hidden="true"
                className="absolute inset-x-2 -bottom-[13px] h-0.5 rounded-full bg-gradient-to-r from-teal-500 via-blue-500 to-violet-500 sm:inset-x-3 sm:-bottom-[12px]"
              />
            )}
          </button>
        </nav>

        {/* Zone 3: Primary Action + Top-Right Light/Dark Theme Switch */}
        <div className="flex items-center gap-1.5 shrink-0 sm:gap-2.5">
          {!focusMode && (
            <button
              type="button"
              onClick={onOpenUpload}
              aria-label="Dodaj moje materiały"
              title="Dodaj moje materiały"
              className="inline-flex h-9 w-9 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#1E3A8A] via-blue-700 to-violet-700 text-xs font-semibold text-white shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:from-blue-800 hover:to-violet-800 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap shrink-0 sm:h-auto sm:min-h-[40px] sm:w-auto sm:gap-2 sm:px-4 sm:py-2 sm:text-sm"
            >
              <Upload className="h-4 w-4 shrink-0 text-teal-200" aria-hidden="true" />
              <span className="hidden sm:inline">Dodaj moje materiały</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleTheme}
            data-testid="theme-toggle-button"
            aria-pressed={isDark}
            aria-label={isDark ? 'Przełącz na jasny motyw' : 'Przełącz na ciemny motyw'}
            title={isDark ? 'Tryb jasny' : 'Tryb ciemny'}
            className="inline-flex h-9 w-9 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-800 transition-all duration-150 hover:border-amber-300 hover:bg-amber-50/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800/90 dark:text-amber-200 dark:hover:border-amber-400/50 dark:hover:bg-slate-800 shrink-0 sm:h-10 sm:w-auto sm:px-3"
          >
            {isDark ? (
              <>
                <Sun className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <span className="hidden md:inline whitespace-nowrap">Jasny</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 shrink-0 text-violet-700" aria-hidden="true" />
                <span className="hidden md:inline whitespace-nowrap">Ciemny</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
