import {
  BookMarked,
  BookOpen,
  FileText,
  Focus,
  Minimize2,
  Minus,
  Plus,
} from 'lucide-react';
import type { ActiveTab, TextScaleLevel, TheorySubView } from '../types/math.ts';
import { getTextScalePercent } from '../utils/userPreferences.ts';

interface StudyControlBarProps {
  activeTab: ActiveTab;
  theorySubView: TheorySubView;
  showSubNav: boolean;
  onChangeTheorySubView: (view: TheorySubView) => void;
  textScale: TextScaleLevel;
  onStepTextScale: (direction: 'decrease' | 'increase') => void;
  onResetTextScale: () => void;
  focusMode: boolean;
  onToggleFocusMode: () => void;
}

export function StudyControlBar({
  activeTab,
  theorySubView,
  showSubNav,
  onChangeTheorySubView,
  textScale,
  onStepTextScale,
  onResetTextScale,
  focusMode,
  onToggleFocusMode,
}: StudyControlBarProps) {
  const scalePercent = getTextScalePercent(textScale);

  return (
    <div
      className={`mx-auto mb-6 flex w-full flex-wrap items-center justify-between gap-3 ${
        focusMode ? 'max-w-3xl' : 'max-w-4xl'
      }`}
    >
      {/* Left: TEORIA sub-navigation tabs (Apple Segmented Control) */}
      {showSubNav && activeTab === 'teoria' && !focusMode ? (
        <div
          role="tablist"
          aria-label="Narzędzia w zakładce Teoria"
          className="inline-flex flex-wrap items-center gap-1 rounded-full bg-black/[0.05] p-1 dark:bg-white/[0.06]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={theorySubView === 'lekcja'}
            onClick={() => onChangeTheorySubView('lekcja')}
            className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 ease-out whitespace-nowrap shrink-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#0A84FF] ${
              theorySubView === 'lekcja'
                ? 'bg-white text-[#1D1D1F] shadow-sm dark:bg-white/[0.14] dark:text-white'
                : 'text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#A1A1A6] dark:hover:text-[#F5F5F7]'
            }`}
          >
            <BookOpen
              className={`h-3.5 w-3.5 shrink-0 ${
                theorySubView === 'lekcja' ? 'text-[#0A84FF]' : 'opacity-75'
              }`}
              aria-hidden="true"
            />
            <span>Lekcja</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={theorySubView === 'wzory'}
            onClick={() => onChangeTheorySubView('wzory')}
            className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 ease-out whitespace-nowrap shrink-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#0A84FF] ${
              theorySubView === 'wzory'
                ? 'bg-white text-[#1D1D1F] shadow-sm dark:bg-white/[0.14] dark:text-white'
                : 'text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#A1A1A6] dark:hover:text-[#F5F5F7]'
            }`}
          >
            <FileText
              className={`h-3.5 w-3.5 shrink-0 ${
                theorySubView === 'wzory' ? 'text-[#30D158]' : 'opacity-75'
              }`}
              aria-hidden="true"
            />
            <span>Karta wzorów</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={theorySubView === 'slowniczek'}
            onClick={() => onChangeTheorySubView('slowniczek')}
            className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 ease-out whitespace-nowrap shrink-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#0A84FF] ${
              theorySubView === 'slowniczek'
                ? 'bg-white text-[#1D1D1F] shadow-sm dark:bg-white/[0.14] dark:text-white'
                : 'text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#A1A1A6] dark:hover:text-[#F5F5F7]'
            }`}
          >
            <BookMarked
              className={`h-3.5 w-3.5 shrink-0 ${
                theorySubView === 'slowniczek' ? 'text-[#BF5AF2]' : 'opacity-75'
              }`}
              aria-hidden="true"
            />
            <span>Słowniczek</span>
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-2 text-xs font-medium text-[#0A84FF]">
          {focusMode && (
            <span data-testid="focus-mode-indicator">
              Tryb skupienia aktywny · Naciśnij Esc, aby wrócić
            </span>
          )}
        </div>
      )}

      {/* Right: Text Size Controls + Focus Mode Toggle */}
      <div className="flex flex-wrap items-center gap-2">
        <div
          role="group"
          aria-label="Rozmiar tekstu i wzorów"
          className="inline-flex items-center gap-0.5 rounded-full border border-black/[0.08] bg-white/80 p-1 backdrop-blur-xl dark:border-white/[0.08] dark:bg-white/[0.06]"
        >
          <button
            type="button"
            onClick={() => onStepTextScale('decrease')}
            disabled={textScale === 'sm'}
            aria-label="Pomniejsz tekst i wzory"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#1D1D1F] transition-colors hover:bg-black/[0.06] disabled:opacity-35 dark:text-[#F5F5F7] dark:hover:bg-white/[0.1]"
          >
            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onResetTextScale}
            aria-label={`Aktualny rozmiar tekstu ${scalePercent}%, kliknij aby przywrócić 100%`}
            data-testid="text-scale-percent"
            className="tabular-nums min-w-[46px] rounded-full px-1.5 py-1 text-center text-xs font-semibold text-[#1D1D1F] hover:bg-black/[0.06] dark:text-[#F5F5F7] dark:hover:bg-white/[0.1]"
          >
            {scalePercent}%
          </button>
          <button
            type="button"
            onClick={() => onStepTextScale('increase')}
            disabled={textScale === 'xl'}
            aria-label="Powiększ tekst i wzory"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#1D1D1F] transition-colors hover:bg-black/[0.06] disabled:opacity-35 dark:text-[#F5F5F7] dark:hover:bg-white/[0.1]"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={onToggleFocusMode}
          aria-pressed={focusMode}
          className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition-all duration-200 ease-out whitespace-nowrap shrink-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#BF5AF2] ${
            focusMode
              ? 'border-[#BF5AF2] bg-[#BF5AF2] text-[#050507] hover:bg-[#CF78F7]'
              : 'border-black/[0.08] bg-white/80 text-[#1D1D1F] hover:bg-black/[0.05] dark:border-white/[0.1] dark:bg-white/[0.06] dark:text-[#F5F5F7] dark:hover:border-white/[0.18] dark:hover:bg-white/[0.12]'
          }`}
        >
          {focusMode ? (
            <>
              <Minimize2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Wyjdź z trybu skupienia</span>
            </>
          ) : (
            <>
              <Focus className="h-3.5 w-3.5 shrink-0 text-[#BF5AF2]" aria-hidden="true" />
              <span>TRYB SKUPIENIA</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
