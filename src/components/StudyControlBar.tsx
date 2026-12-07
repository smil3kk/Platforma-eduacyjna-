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
      {/* Left: TEORIA sub-navigation tabs (hidden in Focus Mode or on ZADANIA) */}
      {showSubNav && activeTab === 'teoria' && !focusMode ? (
        <div
          role="tablist"
          aria-label="Narzędzia w zakładce Teoria"
          className="inline-flex flex-wrap items-center gap-1 rounded-2xl border border-indigo-200/80 bg-white p-1.5 shadow-[0_1px_3px_rgba(15,23,42,0.04)] dark:border-slate-700/80 dark:bg-[#131D33]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={theorySubView === 'lekcja'}
            onClick={() => onChangeTheorySubView('lekcja')}
            className={`inline-flex min-h-[38px] items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-600 ${
              theorySubView === 'lekcja'
                ? 'bg-gradient-to-r from-[#1E3A8A] to-violet-700 text-white shadow-xs'
                : 'text-slate-600 hover:bg-indigo-50/70 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Lekcja</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={theorySubView === 'wzory'}
            onClick={() => onChangeTheorySubView('wzory')}
            className={`inline-flex min-h-[38px] items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-teal-600 ${
              theorySubView === 'wzory'
                ? 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-xs'
                : 'text-slate-600 hover:bg-teal-50/70 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
            }`}
          >
            <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Karta wzorów</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={theorySubView === 'slowniczek'}
            onClick={() => onChangeTheorySubView('slowniczek')}
            className={`inline-flex min-h-[38px] items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-violet-600 ${
              theorySubView === 'slowniczek'
                ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-xs'
                : 'text-slate-600 hover:bg-violet-50/70 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
            }`}
          >
            <BookMarked className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Słowniczek</span>
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-2 text-xs font-semibold text-teal-700 dark:text-teal-300">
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
          className="inline-flex items-center gap-0.5 rounded-xl border border-slate-200 bg-white p-1 shadow-[0_1px_2px_rgba(15,23,42,0.03)] dark:border-slate-700 dark:bg-[#131D33]"
        >
          <button
            type="button"
            onClick={() => onStepTextScale('decrease')}
            disabled={textScale === 'sm'}
            aria-label="Pomniejsz tekst i wzory"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-700 transition-colors hover:bg-slate-100 disabled:opacity-40 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onResetTextScale}
            aria-label={`Aktualny rozmiar tekstu ${scalePercent}%, kliknij aby przywrócić 100%`}
            data-testid="text-scale-percent"
            className="font-mono-num min-w-[46px] rounded-lg px-1.5 py-1 text-center text-xs font-bold text-[#0F2557] hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            {scalePercent}%
          </button>
          <button
            type="button"
            onClick={() => onStepTextScale('increase')}
            disabled={textScale === 'xl'}
            aria-label="Powiększ tekst i wzory"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-700 transition-colors hover:bg-slate-100 disabled:opacity-40 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={onToggleFocusMode}
          aria-pressed={focusMode}
          className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold tracking-wide transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-violet-600 ${
            focusMode
              ? 'border-violet-400 bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-sm hover:from-violet-700 hover:to-indigo-700 dark:border-violet-400/60'
              : 'border-violet-200 bg-white text-violet-900 hover:bg-violet-50 hover:border-violet-300 dark:border-violet-500/40 dark:bg-[#131D33] dark:text-violet-200 dark:hover:bg-violet-950/60'
          }`}
        >
          {focusMode ? (
            <>
              <Minimize2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Wyjdź z trybu skupienia</span>
            </>
          ) : (
            <>
              <Focus className="h-3.5 w-3.5 shrink-0 text-violet-600 dark:text-violet-300" aria-hidden="true" />
              <span>TRYB SKUPIENIA</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
