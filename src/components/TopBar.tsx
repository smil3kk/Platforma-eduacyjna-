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
    <header className="sticky top-[var(--portal-nav-height,0px)] z-30 h-16 border-b border-black/[0.08] bg-white/75 backdrop-blur-2xl backdrop-saturate-150 transition-colors dark:border-white/[0.08] dark:bg-[#0B0B0D]/80">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand Title */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {!focusMode && (
            <button
              type="button"
              onClick={onToggleMobileMenu}
              aria-label="Otwórz listę tematów"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.08] bg-black/[0.03] text-[#1D1D1F] transition-all duration-200 hover:bg-black/[0.07] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A84FF] dark:border-white/[0.1] dark:bg-white/[0.06] dark:text-[#F5F5F7] dark:hover:bg-white/[0.12] sm:h-10 sm:w-10 lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
          <div className="flex items-center gap-2 whitespace-nowrap shrink-0">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-full bg-[#0A84FF]"
            />
            <span className="text-sm font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] sm:text-base">
              <span className="sm:hidden">Matematyka</span>
              <span className="hidden sm:inline">Matematyka od Podstaw</span>
            </span>
          </div>
        </div>

        {/* Zone 2: Two Primary Navigation Tabs (Apple Segmented Control) */}
        <nav
          role="tablist"
          aria-label="Główne sekcje nauki"
          className="inline-flex items-center gap-1 rounded-full bg-black/[0.05] p-1 dark:bg-white/[0.07]"
        >
          <button
            type="button"
            role="tab"
            id="tab-teoria"
            aria-selected={activeTab === 'teoria'}
            onClick={() => onTabChange('teoria')}
            className={`min-h-[34px] rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 ease-out whitespace-nowrap shrink-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A84FF] sm:px-5 sm:text-sm ${
              activeTab === 'teoria'
                ? 'bg-white text-[#1D1D1F] shadow-sm dark:bg-white/[0.15] dark:text-white dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]'
                : 'text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#A1A1A6] dark:hover:text-[#F5F5F7]'
            }`}
          >
            TEORIA
          </button>

          <button
            type="button"
            role="tab"
            id="tab-zadania"
            aria-selected={activeTab === 'zadania'}
            onClick={() => onTabChange('zadania')}
            className={`min-h-[34px] rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 ease-out whitespace-nowrap shrink-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A84FF] sm:px-5 sm:text-sm ${
              activeTab === 'zadania'
                ? 'bg-white text-[#1D1D1F] shadow-sm dark:bg-white/[0.15] dark:text-white dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]'
                : 'text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#A1A1A6] dark:hover:text-[#F5F5F7]'
            }`}
          >
            ZADANIA
          </button>
        </nav>

        {/* Zone 3: Primary Action + Top-Right Light/Dark Theme Switch */}
        <div className="flex shrink-0 items-center gap-2">
          {!focusMode && (
            <button
              type="button"
              onClick={onOpenUpload}
              aria-label="Dodaj moje materiały"
              title="Dodaj moje materiały"
              className="inline-flex h-9 w-9 items-center justify-center gap-1.5 rounded-full bg-[#0A84FF] text-xs font-semibold text-white transition-all duration-200 ease-out hover:bg-[#2994FF] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A84FF] whitespace-nowrap shrink-0 sm:h-9 sm:w-auto sm:gap-2 sm:px-4 sm:text-xs"
            >
              <Upload className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Dodaj moje materiały</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleTheme}
            data-testid="theme-toggle-button"
            aria-pressed={isDark}
            aria-label={isDark ? 'Przełącz na jasny motyw' : 'Przełącz na ciemny motyw'}
            title={isDark ? 'Motyw jasny' : 'Motyw ciemny'}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center gap-1.5 rounded-full border border-black/[0.08] bg-black/[0.03] text-xs font-medium text-[#1D1D1F] transition-all duration-200 ease-out hover:bg-black/[0.07] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A84FF] dark:border-white/[0.1] dark:bg-white/[0.06] dark:text-[#F5F5F7] dark:hover:border-white/[0.18] dark:hover:bg-white/[0.12] sm:w-auto sm:px-3.5"
          >
            {isDark ? (
              <>
                <Sun className="h-3.5 w-3.5 shrink-0 text-[#FF9F0A]" aria-hidden="true" />
                <span className="hidden md:inline whitespace-nowrap">Jasny</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 shrink-0 text-[#BF5AF2]" aria-hidden="true" />
                <span className="hidden md:inline whitespace-nowrap">Ciemny</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
