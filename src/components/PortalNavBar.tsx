import {
  ArrowLeft,
  GraduationCap,
  LayoutGrid,
  Moon,
  Sun,
} from 'lucide-react';
import type { ThemeMode } from '../types/math.ts';
import {
  PORTAL_SUBJECTS,
  type PortalViewId,
} from '../types/portal.ts';
import { getAppleSubjectTheme } from '../utils/appleTheme.ts';

interface PortalNavBarProps {
  activeView: PortalViewId;
  theme: ThemeMode;
  showThemeToggle: boolean;
  onSelectView: (view: PortalViewId) => void;
  onToggleTheme: () => void;
}

export function PortalNavBar({
  activeView,
  theme,
  showThemeToggle,
  onSelectView,
  onToggleTheme,
}: PortalNavBarProps) {
  const isHome = activeView === 'home';
  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-50 h-[52px] max-w-full overflow-x-clip border-b border-black/[0.08] bg-white/75 backdrop-blur-2xl backdrop-saturate-150 transition-colors dark:border-white/[0.08] dark:bg-black/70">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 lg:px-8">
        {/* Lewa strona: marka portalu i minimalistyczny powrót */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectView('home')}
            aria-label="Strona główna portalu studiów"
            className="inline-flex h-8 items-center gap-2 rounded-full px-2.5 text-xs font-semibold tracking-tight text-[#1D1D1F] transition-all duration-200 ease-out hover:bg-black/[0.05] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A84FF] dark:text-[#F5F5F7] dark:hover:bg-white/[0.08] sm:text-sm"
          >
            <GraduationCap
              className="h-4 w-4 shrink-0 text-[#0A84FF]"
              aria-hidden="true"
            />
            <span className="hidden sm:inline whitespace-nowrap">Portal Studiów</span>
          </button>

          <span
            aria-hidden="true"
            className="hidden h-4 w-px bg-black/[0.1] dark:bg-white/[0.12] sm:inline-block"
          />

          <button
            type="button"
            onClick={() => onSelectView('home')}
            aria-current={isHome ? 'page' : undefined}
            data-testid="back-to-all-subjects-button"
            className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-medium transition-all duration-200 ease-out whitespace-nowrap shrink-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A84FF] ${
              isHome
                ? 'bg-black/[0.08] text-[#1D1D1F] dark:bg-white/[0.12] dark:text-[#F5F5F7]'
                : 'border border-black/[0.08] bg-black/[0.03] text-[#1D1D1F] hover:bg-black/[0.07] dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-[#F5F5F7] dark:hover:border-white/[0.18] dark:hover:bg-white/[0.1]'
            }`}
          >
            {isHome ? (
              <>
                <LayoutGrid className="h-3.5 w-3.5 shrink-0 opacity-75" aria-hidden="true" />
                <span className="hidden sm:inline">Wszystkie przedmioty</span>
                <span className="sm:hidden">Start</span>
              </>
            ) : (
              <>
                <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="hidden md:inline">Wszystkie przedmioty</span>
                <span className="md:hidden">Wróć</span>
              </>
            )}
          </button>
        </div>

        {/* Szybki przełącznik przedmiotów (pill toolbar — ml-auto zapobiega ucinaniu z lewej na 360px) */}
        <nav
          aria-label="Szybki przełącznik przedmiotów"
          className="flex min-w-0 flex-1 items-center overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <ul className="ml-auto inline-flex items-center gap-1 rounded-full border border-black/[0.06] bg-black/[0.035] p-1 dark:border-white/[0.08] dark:bg-white/[0.04]">
            {PORTAL_SUBJECTS.map((subject) => {
              const isActive = activeView === subject.id;
              const accent = getAppleSubjectTheme(subject.id);

              return (
                <li key={subject.id} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => onSelectView(subject.id)}
                    aria-current={isActive ? 'page' : undefined}
                    data-testid={`nav-subject-${subject.id}`}
                    className={`inline-flex h-7 items-center gap-1.5 rounded-full px-3 text-xs font-medium transition-all duration-200 ease-out whitespace-nowrap active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A84FF] ${
                      isActive
                        ? 'bg-white text-[#1D1D1F] shadow-xs dark:bg-white/[0.14] dark:text-white dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]'
                        : 'text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#A1A1A6] dark:hover:bg-white/[0.06] dark:hover:text-[#F5F5F7]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 shrink-0 rounded-full ${accent.dotClass} ${
                        isActive ? 'opacity-100' : 'opacity-75'
                      }`}
                    />
                    <span className="hidden xl:inline">{subject.title}</span>
                    <span className="xl:hidden">{subject.shortTitle}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Przełącznik motywu na stronie głównej i widokach szablonu */}
        {showThemeToggle && (
          <div className="shrink-0 pl-1">
            <button
              type="button"
              onClick={onToggleTheme}
              data-testid="portal-theme-toggle-button"
              aria-pressed={isDark}
              aria-label={isDark ? 'Przełącz na jasny motyw' : 'Przełącz na ciemny motyw'}
              title={isDark ? 'Motyw jasny' : 'Motyw ciemny'}
              className="inline-flex h-8 w-8 items-center justify-center gap-1.5 rounded-full border border-black/[0.08] bg-black/[0.03] text-xs font-medium text-[#1D1D1F] transition-all duration-200 ease-out hover:bg-black/[0.07] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A84FF] dark:border-white/[0.1] dark:bg-white/[0.06] dark:text-[#F5F5F7] dark:hover:border-white/[0.18] dark:hover:bg-white/[0.12] sm:w-auto sm:px-3"
            >
              {isDark ? (
                <>
                  <Sun className="h-3.5 w-3.5 shrink-0 text-[#FF9F0A]" aria-hidden="true" />
                  <span className="hidden md:inline">Jasny</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 shrink-0 text-[#BF5AF2]" aria-hidden="true" />
                  <span className="hidden md:inline">Ciemny</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
