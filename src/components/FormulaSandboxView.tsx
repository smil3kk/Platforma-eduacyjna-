import {
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  Eye,
  Lightbulb,
  Lock,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import {
  SANDBOX_BASE_ROWS,
  SANDBOX_CHALLENGES,
  SANDBOX_COLUMNS,
  validateSandboxFormula,
  type SandboxValidationResult,
} from '../utils/formulaSandbox.ts';
import {
  loadSandboxSolvedIds,
  saveSandboxSolvedIds,
} from '../utils/portalStorage.ts';
import { ExcelFormulaCode } from './ExcelFormulaCode.tsx';

export function FormulaSandboxView() {
  const [solvedIds, setSolvedIds] = useState<string[]>(() =>
    loadSandboxSolvedIds(),
  );
  const [activeIndex, setActiveIndex] = useState<number>(() => {
    const saved = loadSandboxSolvedIds();
    const firstUnsolved = SANDBOX_CHALLENGES.findIndex(
      (ch) => !saved.includes(ch.id),
    );
    return firstUnsolved === -1 ? 0 : firstUnsolved;
  });

  const [formulaInput, setFormulaInput] = useState('');
  const [validation, setValidation] = useState<SandboxValidationResult | null>(
    null,
  );
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  const challenge = SANDBOX_CHALLENGES[activeIndex];
  const isCurrentSolved = solvedIds.includes(challenge.id);
  const highestUnlockedIndex = Math.min(
    SANDBOX_CHALLENGES.length - 1,
    solvedIds.length,
  );

  const selectChallenge = (idx: number) => {
    setActiveIndex(idx);
    const nextCh = SANDBOX_CHALLENGES[idx];
    const alreadyDone = solvedIds.includes(nextCh.id);
    setFormulaInput(alreadyDone ? nextCh.exampleSolution : '');
    setValidation(
      alreadyDone
        ? {
            isValid: true,
            message: nextCh.successNote,
            resultDisplay: nextCh.resultDisplay,
          }
        : null,
    );
    setShowHint(false);
    setShowSolution(false);
  };

  const handleCheckFormula = (event: FormEvent) => {
    event.preventDefault();
    const result = validateSandboxFormula(formulaInput, challenge);
    setValidation(result);

    if (result.isValid && !solvedIds.includes(challenge.id)) {
      const nextSolved = [...solvedIds, challenge.id];
      setSolvedIds(nextSolved);
      saveSandboxSolvedIds(nextSolved);
    }
  };

  const handleResetSandbox = () => {
    setSolvedIds([]);
    saveSandboxSolvedIds([]);
    setActiveIndex(0);
    setFormulaInput('');
    setValidation(null);
    setShowHint(false);
    setShowSolution(false);
  };

  const solvedPercent = Math.round(
    (solvedIds.length / SANDBOX_CHALLENGES.length) * 100,
  );

  return (
    <div className="space-y-6">
      {/* Pasek postępu i kroki 1..10 */}
      <section className="apple-glass rounded-3xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
              Piaskownica formuł (mini-Excel na żywo)
            </h2>
            <p className="mt-1 text-xs text-[#6E6E73] dark:text-[#A1A1A6]">
              Wpisz własną polską formułę w pasku <code className="font-mono">fx</code>{' '}
              i kliknij „Sprawdź formułę”. Poprawny wynik odblokuje kolejne zadanie.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="tabular-nums rounded-full border border-[#30D158]/30 bg-[#30D158]/12 px-3 py-1 text-xs font-semibold text-[#1E8E3E] dark:text-[#30D158]">
              Ukończono: {solvedIds.length} / {SANDBOX_CHALLENGES.length} ({solvedPercent}%)
            </span>
            {solvedIds.length > 0 && (
              <button
                type="button"
                onClick={handleResetSandbox}
                title="Zacznij od nowa"
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-black/[0.08] bg-black/[0.03] px-3 text-xs font-medium text-[#6E6E73] transition-all hover:bg-black/[0.07] hover:text-[#1D1D1F] active:scale-[0.98] dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-[#A1A1A6] dark:hover:text-[#F5F5F7]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Resetuj</span>
              </button>
            )}
          </div>
        </div>

        {/* Przyciski wyzwań 1–10 */}
        <div className="mt-4 flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {SANDBOX_CHALLENGES.map((ch, idx) => {
            const done = solvedIds.includes(ch.id);
            const isActive = idx === activeIndex;
            const isLocked = idx > highestUnlockedIndex && !done;

            return (
              <button
                key={ch.id}
                type="button"
                disabled={isLocked}
                onClick={() => selectChallenge(idx)}
                data-testid={`sandbox-step-${ch.stepNumber}`}
                className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition-all duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45 ${
                  isActive
                    ? 'border-[#30D158]/60 bg-[#30D158]/15 text-[#1E8E3E] dark:text-[#30D158]'
                    : done
                      ? 'border-[#30D158]/30 bg-[#30D158]/8 text-[#1E8E3E] hover:bg-[#30D158]/15 dark:text-[#30D158]'
                      : 'border-black/[0.08] bg-black/[0.03] text-[#6E6E73] hover:bg-black/[0.06] dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-[#A1A1A6]'
                }`}
              >
                {done ? (
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                ) : isLocked ? (
                  <Lock className="h-3 w-3" aria-hidden="true" />
                ) : null}
                <span className="tabular-nums">{ch.stepNumber}.</span>
                <span>{ch.badge}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Aktywne zadanie + pasek formuły fx + mini-Excel */}
      <section className="apple-glass rounded-3xl p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="tabular-nums rounded-full border border-[#30D158]/25 bg-[#30D158]/12 px-2.5 py-0.5 text-[11px] font-semibold text-[#1E8E3E] dark:text-[#30D158]">
                Wyzwanie {challenge.stepNumber} z {SANDBOX_CHALLENGES.length}
              </span>
              <span className="rounded-full border border-[#0A84FF]/25 bg-[#0A84FF]/12 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#0071E3] dark:text-[#409CFF]">
                Komórka docelowa: {challenge.targetCell}
              </span>
            </div>
            <h3 className="mt-2 text-lg font-semibold tracking-tight text-[#1D1D1F] sm:text-xl dark:text-[#F5F5F7]">
              {challenge.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#1D1D1F] dark:text-[#E5E5EA]">
              {challenge.instruction}
            </p>
          </div>
        </div>

        {/* Pasek formuły (fx) */}
        <form onSubmit={handleCheckFormula} className="mt-5">
          <label htmlFor="sandbox-formula-input" className="sr-only">
            Pasek formuły Excela dla komórki {challenge.targetCell}
          </label>
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="flex min-w-0 flex-1 items-center overflow-hidden rounded-2xl border border-black/[0.1] bg-[#141416] text-[#F5F5F7] focus-within:border-[#30D158]/60 focus-within:ring-2 focus-within:ring-[#30D158]/20 dark:border-white/[0.12] dark:bg-black/70">
              <span className="flex h-11 shrink-0 items-center border-r border-white/[0.1] bg-white/[0.06] px-3 font-mono text-xs font-bold text-[#409CFF]">
                {challenge.targetCell}
              </span>
              <span
                aria-hidden="true"
                className="flex h-11 shrink-0 items-center border-r border-white/[0.08] px-3 font-serif text-sm italic text-[#A1A1A6]"
              >
                fx
              </span>
              <input
                id="sandbox-formula-input"
                type="text"
                value={formulaInput}
                onChange={(e) => {
                  setFormulaInput(e.target.value);
                  if (validation && !validation.isValid) setValidation(null);
                }}
                placeholder="Wpisz formułę zaczynającą się od = (np. =JEŻELI(...))"
                autoComplete="off"
                spellCheck={false}
                data-testid="sandbox-formula-input"
                className="h-11 min-w-0 flex-1 bg-transparent px-3.5 font-mono text-xs text-[#F5F5F7] placeholder:text-[#6E6E73] focus:outline-none sm:text-sm"
              />
            </div>

            <button
              type="submit"
              data-testid="sandbox-check-button"
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#30D158] px-5 text-xs font-semibold text-[#050507] transition-all duration-200 ease-out hover:bg-[#4ADE6F] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#30D158]"
            >
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sprawdź formułę</span>
            </button>
          </div>
        </form>

        {/* Komunikat walidatora */}
        {validation && (
          <div
            role="status"
            aria-live="polite"
            data-testid="sandbox-validation-feedback"
            className={`mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 text-sm ${
              validation.isValid
                ? 'border-[#30D158]/40 bg-[#30D158]/12 text-[#1D1D1F] dark:text-[#F5F5F7]'
                : 'border-[#FF453A]/35 bg-[#FF453A]/10 text-[#1D1D1F] dark:text-[#F5F5F7]'
            }`}
          >
            <div className="flex min-w-0 flex-1 items-start gap-2.5">
              {validation.isValid ? (
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#30D158]"
                  aria-hidden="true"
                />
              ) : (
                <AlertCircle
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#FF453A]"
                  aria-hidden="true"
                />
              )}
              <div className="min-w-0">
                <div
                  className={`text-xs font-semibold ${
                    validation.isValid
                      ? 'text-[#1E8E3E] dark:text-[#30D158]'
                      : 'text-[#D70015] dark:text-[#FF6961]'
                  }`}
                >
                  {validation.isValid
                    ? `Poprawna formuła · Wynik w ${challenge.targetCell}: ${validation.resultDisplay}`
                    : 'Popraw formułę'}
                </div>
                <p className="mt-0.5 leading-relaxed">{validation.message}</p>
              </div>
            </div>

            {validation.isValid && activeIndex < SANDBOX_CHALLENGES.length - 1 && (
              <button
                type="button"
                onClick={() => selectChallenge(activeIndex + 1)}
                data-testid="sandbox-next-button"
                className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-[#30D158] px-4 text-xs font-semibold text-[#050507] transition-all hover:bg-[#4ADE6F] active:scale-[0.98]"
              >
                <span>Następne wyzwanie</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        )}

        {/* Pomoc: Podpowiedź / Gotowy wzór */}
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setShowHint((prev) => !prev)}
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-black/[0.08] bg-black/[0.03] px-3.5 text-xs font-medium text-[#6E6E73] transition-all hover:bg-black/[0.06] hover:text-[#1D1D1F] active:scale-[0.98] dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-[#A1A1A6] dark:hover:text-[#F5F5F7]"
          >
            <Lightbulb className="h-3.5 w-3.5 text-[#FF9F0A]" aria-hidden="true" />
            <span>{showHint ? 'Ukryj podpowiedź' : 'Podpowiedź'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowSolution((prev) => !prev)}
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-black/[0.08] bg-black/[0.03] px-3.5 text-xs font-medium text-[#6E6E73] transition-all hover:bg-black/[0.06] hover:text-[#1D1D1F] active:scale-[0.98] dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-[#A1A1A6] dark:hover:text-[#F5F5F7]"
          >
            <Eye className="h-3.5 w-3.5 text-[#0A84FF]" aria-hidden="true" />
            <span>{showSolution ? 'Ukryj wzór' : 'Pokaż gotowy wzór'}</span>
          </button>
        </div>

        {showHint && (
          <div className="mt-3 rounded-2xl border border-[#FF9F0A]/25 bg-[#FF9F0A]/[0.08] px-4 py-3 text-xs leading-relaxed text-[#1D1D1F] dark:text-[#F5F5F7]">
            <strong className="font-semibold text-[#C66F00] dark:text-[#FF9F0A]">
              Podpowiedź:{' '}
            </strong>
            {challenge.hint}
          </div>
        )}

        {showSolution && (
          <div className="mt-3 flex flex-col gap-2.5 rounded-2xl border border-white/10 bg-[#121214] px-4 py-3 text-xs text-[#F5F5F7] sm:flex-row sm:items-center sm:justify-between">
            <code className="max-w-full overflow-x-auto whitespace-nowrap font-mono font-medium">
              <ExcelFormulaCode code={challenge.exampleSolution} />
            </code>
            <button
              type="button"
              onClick={() => setFormulaInput(challenge.exampleSolution)}
              className="shrink-0 self-start rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white transition-all hover:bg-white/20 active:scale-[0.98] sm:self-center"
            >
              Wstaw do paska fx
            </button>
          </div>
        )}

        {/* Realistyczny ciemny mini-arkusz Excela (kolumny A..I, wiersze 1..8) */}
        <div
          tabIndex={0}
          role="region"
          aria-label="Interaktywny mini-arkusz Excela"
          className="apple-excel-sheet mt-5 max-w-full overflow-x-auto rounded-2xl focus-visible:outline-2 focus-visible:outline-[#30D158]"
        >
          <table className="w-full min-w-[680px] border-collapse font-mono text-xs text-[#F5F5F7]">
            <thead>
              <tr className="bg-[#1E1E22] text-[#8E8E93]">
                <th
                  scope="col"
                  className="w-9 border-b border-r border-white/[0.08] px-2 py-2 text-center text-[11px] font-semibold"
                >
                  #
                </th>
                {SANDBOX_COLUMNS.map((colLetter) => {
                  const isTargetCol = challenge.targetCell.startsWith(colLetter);
                  return (
                    <th
                      key={colLetter}
                      scope="col"
                      className={`border-b border-r border-white/[0.08] px-3 py-2 text-center text-[11px] font-semibold last:border-r-0 ${
                        isTargetCol
                          ? 'bg-[#0A84FF]/20 text-[#409CFF]'
                          : 'text-[#8E8E93]'
                      }`}
                    >
                      {colLetter}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {SANDBOX_BASE_ROWS.map((row, rowIdx) => {
                const rowNumber = rowIdx + 1;
                const isTargetRow = challenge.targetCell === `${challenge.targetCell[0]}${rowNumber}`;
                return (
                  <tr
                    key={`sb-row-${rowNumber}`}
                    className="border-b border-white/[0.06] last:border-b-0"
                  >
                    <th
                      scope="row"
                      className={`tabular-nums border-r border-white/[0.08] bg-[#1E1E22] px-2 py-2 text-center text-[11px] font-semibold ${
                        isTargetRow
                          ? 'bg-[#0A84FF]/20 text-[#409CFF]'
                          : 'text-[#8E8E93]'
                      }`}
                    >
                      {rowNumber}
                    </th>
                    {row.map((cell, colIdx) => {
                      const colLetter = SANDBOX_COLUMNS[colIdx];
                      const cellRef = `${colLetter}${rowNumber}`;
                      const isTarget = cellRef === challenge.targetCell;
                      const showSuccessInCell =
                        isTarget && (Boolean(validation?.isValid) || isCurrentSolved);

                      const displayVal = showSuccessInCell
                        ? challenge.resultDisplay
                        : isTarget
                          ? '?'
                          : cell.value;

                      let cellClass = 'text-[#E5E5EA]';
                      if (showSuccessInCell) {
                        cellClass =
                          'bg-[#30D158]/22 font-bold text-[#30D158] ring-2 ring-inset ring-[#30D158]';
                      } else if (isTarget) {
                        cellClass =
                          'bg-[#0A84FF]/18 font-bold text-[#409CFF] ring-2 ring-inset ring-[#0A84FF]';
                      } else if (cell.isHeader) {
                        cellClass = 'bg-white/[0.06] font-semibold text-[#F5F5F7]';
                      } else if (cell.isSubHeader) {
                        cellClass = 'bg-white/[0.04] font-semibold text-[#A1A1A6]';
                      }

                      const alignClass =
                        cell.align === 'right'
                          ? 'text-right'
                          : cell.align === 'center'
                            ? 'text-center'
                            : 'text-left';

                      return (
                        <td
                          key={cellRef}
                          data-cell-ref={cellRef}
                          className={`tabular-nums whitespace-nowrap border-r border-white/[0.06] px-3 py-2 last:border-r-0 ${alignClass} ${cellClass}`}
                        >
                          {displayVal}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Gratulacje po ukończeniu wszystkich 10 wyzwań */}
        {solvedIds.length === SANDBOX_CHALLENGES.length && (
          <div className="mt-5 flex items-center gap-3 rounded-2xl border border-[#30D158]/35 bg-[#30D158]/12 p-4 text-sm text-[#1D1D1F] dark:text-[#F5F5F7]">
            <Sparkles className="h-5 w-5 shrink-0 text-[#30D158]" aria-hidden="true" />
            <span>
              <strong>Wszystkie 10 wyzwań rozwiązane!</strong> Masz opanowane polskie
              formuły Excela od prostego JEŻELI po WYSZUKAJ.PIONOWO i DZIEŃ.TYG.
            </span>
          </div>
        )}
      </section>
    </div>
  );
}
