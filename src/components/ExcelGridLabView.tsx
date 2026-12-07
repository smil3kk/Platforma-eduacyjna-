import {
  AlertTriangle,
  Calculator,
  CheckCircle2,
  Eraser,
  Info,
  RotateCcw,
  Sparkles,
  Wand2,
  XCircle,
} from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import {
  EXCEL_LAB_COLS,
  EXCEL_LAB_ROW_COUNT,
  EXCEL_LAB_SCENARIOS,
  diagnoseFormulaSyntax,
  evaluateExcelSheet,
  extractFormulaReferences,
  makeCellKey,
  type FormulaReferenceHighlight,
} from '../utils/excelGridEngine.ts';

const REF_HIGHLIGHT_PALETTE = [
  {
    border: 'ring-2 ring-inset ring-[#0A84FF] bg-[#0A84FF]/15',
    badge: 'border-[#0A84FF]/45 bg-[#0A84FF]/15 text-[#0071E3] dark:text-[#64D2FF]',
  },
  {
    border: 'ring-2 ring-inset ring-[#30D158] bg-[#30D158]/15',
    badge: 'border-[#30D158]/45 bg-[#30D158]/15 text-[#1E8E3E] dark:text-[#30D158]',
  },
  {
    border: 'ring-2 ring-inset ring-[#BF5AF2] bg-[#BF5AF2]/15',
    badge: 'border-[#BF5AF2]/45 bg-[#BF5AF2]/15 text-[#9A34D1] dark:text-[#DA8FFF]',
  },
  {
    border: 'ring-2 ring-inset ring-[#FF9F0A] bg-[#FF9F0A]/15',
    badge: 'border-[#FF9F0A]/45 bg-[#FF9F0A]/15 text-[#C66F00] dark:text-[#FF9F0A]',
  },
  {
    border: 'ring-2 ring-inset ring-[#FF375F] bg-[#FF375F]/15',
    badge: 'border-[#FF375F]/45 bg-[#FF375F]/15 text-[#D70039] dark:text-[#FF6482]',
  },
  {
    border: 'ring-2 ring-inset ring-[#64D2FF] bg-[#64D2FF]/15',
    badge: 'border-[#64D2FF]/45 bg-[#64D2FF]/15 text-[#0077A8] dark:text-[#64D2FF]',
  },
] as const;

const SUPPORTED_FUNCTIONS_LIST = [
  'SUMA',
  'ŚREDNIA',
  'MIN',
  'MAX',
  'JEŻELI',
  'ORAZ',
  'LUB',
  'NIE',
  'LICZ.JEŻELI',
  'SUMA.JEŻELI',
  'ŚREDNIA.JEŻELI',
  'LICZ.WARUNKI',
  'WYSZUKAJ.PIONOWO',
  'WYSZUKAJ.POZIOMO',
  'ZAOKR',
  'DUŻY',
  'DZIŚ',
  'ROK',
  'MIESIĄC',
  'DZIEŃ',
  'DZIEŃ.TYG',
  'ILE.NIEPUSTYCH',
] as const;

function getCellHighlight(
  colIdx: number,
  rowNumber: number,
  highlights: readonly FormulaReferenceHighlight[],
): FormulaReferenceHighlight | null {
  for (const hl of highlights) {
    if (
      colIdx >= hl.startCol &&
      colIdx <= hl.endCol &&
      rowNumber >= hl.startRow &&
      rowNumber <= hl.endRow
    ) {
      return hl;
    }
  }
  return null;
}

export function ExcelGridLabView() {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const scenario = EXCEL_LAB_SCENARIOS[scenarioIdx];

  const [cells, setCells] = useState<Record<string, string>>(() => ({
    ...EXCEL_LAB_SCENARIOS[0].cells,
  }));
  const [activeCell, setActiveCell] = useState<string>(
    EXCEL_LAB_SCENARIOS[0].defaultCell,
  );
  const [formulaDraft, setFormulaDraft] = useState<string>(
    EXCEL_LAB_SCENARIOS[0].cells[EXCEL_LAB_SCENARIOS[0].defaultCell] ?? '',
  );
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const formulaInputRef = useRef<HTMLInputElement>(null);

  const evaluated = useMemo(
    () => evaluateExcelSheet(cells, scenario.percentCells),
    [cells, scenario.percentCells],
  );

  const liveReferences = useMemo(
    () => extractFormulaReferences(formulaDraft),
    [formulaDraft],
  );

  const liveDiagnosis = useMemo(
    () => diagnoseFormulaSyntax(formulaDraft),
    [formulaDraft],
  );

  const activeEvaluated = evaluated[activeCell];

  const handleSwitchScenario = (nextIndex: number) => {
    const nextScenario = EXCEL_LAB_SCENARIOS[nextIndex];
    setScenarioIdx(nextIndex);
    setCells({ ...nextScenario.cells });
    setActiveCell(nextScenario.defaultCell);
    setFormulaDraft(nextScenario.cells[nextScenario.defaultCell] ?? '');
    setStatusNotice(null);
  };

  const handleResetSheet = () => {
    setCells({ ...scenario.cells });
    setActiveCell(scenario.defaultCell);
    setFormulaDraft(scenario.cells[scenario.defaultCell] ?? '');
    setStatusNotice('Przywrócono początkowe dane wybranego scenariusza.');
  };

  const handleSelectCell = (cellKey: string, focusBar = false) => {
    setActiveCell(cellKey);
    setFormulaDraft(cells[cellKey] ?? '');
    setStatusNotice(null);
    if (focusBar) {
      window.setTimeout(() => formulaInputRef.current?.focus(), 0);
    }
  };

  const handleCommitFormula = (customValue?: string) => {
    const nextVal = customValue !== undefined ? customValue : formulaDraft;
    setCells((prev) => {
      const updated = { ...prev };
      if (nextVal.trim() === '') {
        delete updated[activeCell];
      } else {
        updated[activeCell] = nextVal;
      }
      return updated;
    });
    if (customValue !== undefined) {
      setFormulaDraft(customValue);
    }
    setStatusNotice(`Przeliczono komórkę ${activeCell}.`);
  };

  const handleApplySample = (targetCell: string, formula: string) => {
    setActiveCell(targetCell);
    setFormulaDraft(formula);
    setCells((prev) => ({
      ...prev,
      [targetCell]: formula,
    }));
    setStatusNotice(`Wstawiono i obliczono przykład w komórce ${targetCell}.`);
    formulaInputRef.current?.focus();
  };

  const handleInsertRefByCtrlClick = (cellKey: string) => {
    if (!formulaDraft.trim().startsWith('=')) {
      handleSelectCell(cellKey);
      return;
    }
    const nextDraft = `${formulaDraft}${cellKey}`;
    setFormulaDraft(nextDraft);
    formulaInputRef.current?.focus();
  };

  const headerSet = useMemo(() => new Set(scenario.headerCells), [scenario.headerCells]);
  const subHeaderSet = useMemo(
    () => new Set(scenario.subHeaderCells),
    [scenario.subHeaderCells],
  );

  const evaluatedError =
    activeEvaluated?.result.kind === 'error' ? activeEvaluated.result : null;

  return (
    <div className="space-y-5">
      {/* Górna karta sterowania scenariuszami */}
      <section className="apple-glass rounded-3xl p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#30D158]/25 bg-[#30D158]/10 px-3 py-1 text-xs font-semibold text-[#1E8E3E] dark:text-[#30D158]">
              <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ćwicz w arkuszu (Rubryki Excela na żywo)</span>
            </div>
            <h2 className="mt-3 text-xl font-semibold tracking-tight text-[#1D1D1F] sm:text-2xl dark:text-[#F5F5F7]">
              Interaktywny arkusz z prawdziwymi rubrykami
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6]">
              Kliknij dowolną komórkę, wpisz w pasku <code className="font-mono font-semibold">fx</code>{' '}
              polską formułę i naciśnij <strong className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">Enter</strong>{' '}
              lub <strong className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">Oblicz</strong>.
              Wpisane odwołania (np. <code className="font-mono">D2</code> lub{' '}
              <code className="font-mono">$G$2:$H$5</code>) podświetlą się kolorowymi ramkami!
            </p>
          </div>

          <button
            type="button"
            onClick={handleResetSheet}
            data-testid="excel-lab-reset-button"
            className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-black/[0.1] bg-black/[0.04] px-4 text-xs font-semibold text-[#1D1D1F] transition-all duration-200 hover:bg-black/[0.08] active:scale-[0.98] dark:border-white/[0.12] dark:bg-white/[0.06] dark:text-[#F5F5F7] dark:hover:bg-white/[0.12]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resetuj arkusz</span>
          </button>
        </div>

        {/* 4 przełączniki gotowych scenariuszy */}
        <div
          role="group"
          aria-label="Gotowe zestawy danych do ćwiczeń"
          className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4"
        >
          {EXCEL_LAB_SCENARIOS.map((item, idx) => {
            const isSelected = idx === scenarioIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSwitchScenario(idx)}
                data-testid={`excel-lab-scenario-${item.id}`}
                className={`rounded-2xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all duration-200 active:scale-[0.98] ${
                  isSelected
                    ? 'border-[#30D158]/50 bg-[#30D158]/15 text-[#1E8E3E] shadow-xs dark:text-[#30D158]'
                    : 'border-black/[0.08] bg-black/[0.03] text-[#6E6E73] hover:bg-black/[0.06] hover:text-[#1D1D1F] dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-[#A1A1A6] dark:hover:bg-white/[0.08] dark:hover:text-[#F5F5F7]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <p className="mt-3 text-xs text-[#6E6E73] dark:text-[#8E8E93]">
          {scenario.description}
        </p>
      </section>

      {/* Główny panel Excela: Pole nazwy + Pasek fx + Asystent błędów + Siatka A–H x 1–12 */}
      <section className="apple-glass overflow-hidden rounded-3xl p-4 sm:p-6">
        {/* Pasek formuły fx (w stylu macOS Excel) */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleCommitFormula();
          }}
          className="flex flex-col gap-2.5 sm:flex-row sm:items-center"
        >
          <div className="flex min-w-0 flex-1 items-center overflow-hidden rounded-2xl border border-black/[0.1] bg-[#161618] shadow-inner dark:border-white/[0.14]">
            {/* Pole nazwy aktywnej komórki */}
            <div
              data-testid="excel-lab-active-cell"
              title="Pole nazwy aktywnej komórki"
              className="tabular-nums flex h-11 w-16 shrink-0 items-center justify-center border-r border-white/[0.1] bg-white/[0.05] font-mono text-sm font-bold text-[#30D158]"
            >
              {activeCell}
            </div>

            {/* Etykieta fx */}
            <div
              aria-hidden="true"
              className="flex h-11 shrink-0 items-center justify-center border-r border-white/[0.08] px-3 font-serif text-sm italic text-[#8E8E93]"
            >
              fx
            </div>

            {/* Pole wpisu formuły */}
            <label htmlFor="excel-lab-fx-input" className="sr-only">
              Pasek formuły dla komórki {activeCell}
            </label>
            <input
              ref={formulaInputRef}
              id="excel-lab-fx-input"
              type="text"
              value={formulaDraft}
              onChange={(e) => {
                setFormulaDraft(e.target.value);
                setStatusNotice(null);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  setFormulaDraft(cells[activeCell] ?? '');
                }
              }}
              placeholder="Wpisz liczbę, tekst albo polską formułę od znaku = (np. =SUMA(E2:E6))"
              autoComplete="off"
              spellCheck={false}
              data-testid="excel-lab-fx-input"
              className="h-11 min-w-0 flex-1 bg-transparent px-3.5 font-mono text-xs text-[#F5F5F7] placeholder:text-[#6E6E73] focus:outline-none sm:text-sm"
            />
          </div>

          <div className="flex w-full shrink-0 items-center gap-2 sm:w-auto">
            <button
              type="submit"
              data-testid="excel-lab-calculate-button"
              className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-full bg-[#30D158] px-5 text-xs font-semibold text-[#050507] transition-all duration-200 hover:bg-[#4ADE6F] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#30D158] sm:flex-initial"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Oblicz</span>
            </button>

            <button
              type="button"
              onClick={() => handleCommitFormula('')}
              title="Wyczyść aktywną komórkę"
              className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full border border-black/[0.1] bg-black/[0.04] px-3.5 text-xs font-semibold text-[#6E6E73] transition-all hover:bg-black/[0.08] hover:text-[#1D1D1F] active:scale-[0.98] dark:border-white/[0.12] dark:bg-white/[0.06] dark:text-[#A1A1A6] dark:hover:bg-white/[0.12] dark:hover:text-[#F5F5F7]"
            >
              <Eraser className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Wyczyść</span>
            </button>
          </div>
        </form>

        {/* Pasek kolorowych odwołań (gdy w pasku fx są adresy komórek) */}
        {liveReferences.length > 0 && (
          <div
            data-testid="excel-lab-ref-chips"
            className="mt-3 flex flex-wrap items-center gap-2 text-[11px]"
          >
            <span className="font-medium text-[#6E6E73] dark:text-[#8E8E93]">
              Podświetlone odwołania:
            </span>
            {liveReferences.map((ref) => {
              const palette = REF_HIGHLIGHT_PALETTE[ref.colorIndex];
              return (
                <span
                  key={ref.id}
                  className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono font-semibold ${palette.badge}`}
                >
                  {ref.rawRef}
                </span>
              );
            })}
            <span className="text-[11px] text-[#8E8E93]">
              (Wskazówka: Alt + klik w komórkę dopisuje jej adres do formuły)
            </span>
          </div>
        )}

        {/* Przyjazny asystent błędów pod paskiem fx */}
        {liveDiagnosis && (
          <div
            role="alert"
            data-testid="excel-lab-syntax-error"
            className="mt-3 flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-[#FF453A]/35 bg-[#FF453A]/12 p-3.5 text-xs"
          >
            <div className="flex min-w-0 flex-1 items-start gap-2.5">
              <XCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-[#FF453A]"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <div className="font-semibold text-[#D70015] dark:text-[#FF6961]">
                  {liveDiagnosis.title}
                </div>
                <p className="mt-0.5 leading-relaxed text-[#1D1D1F] dark:text-[#F5F5F7]">
                  {liveDiagnosis.detail}
                </p>
              </div>
            </div>

            {liveDiagnosis.suggestion && (
              <button
                type="button"
                onClick={() => handleCommitFormula(liveDiagnosis.suggestion)}
                className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full bg-[#FF9F0A] px-3.5 text-xs font-semibold text-[#050507] transition-all hover:bg-[#FFB340] active:scale-[0.98]"
              >
                <Wand2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Popraw automatycznie</span>
              </button>
            )}
          </div>
        )}

        {!liveDiagnosis && evaluatedError && (
          <div
            role="alert"
            data-testid="excel-lab-eval-error"
            className="mt-3 flex items-start gap-2.5 rounded-2xl border border-[#FF9F0A]/35 bg-[#FF9F0A]/12 p-3.5 text-xs"
          >
            <AlertTriangle
              className="mt-0.5 h-4 w-4 shrink-0 text-[#FF9F0A]"
              aria-hidden="true"
            />
            <div>
              <div className="font-mono font-semibold text-[#C66F00] dark:text-[#FF9F0A]">
                Błąd w komórce {activeCell}: {evaluatedError.code}
              </div>
              <p className="mt-0.5 leading-relaxed text-[#1D1D1F] dark:text-[#F5F5F7]">
                {evaluatedError.hint}
              </p>
            </div>
          </div>
        )}

        {!liveDiagnosis && !evaluatedError && statusNotice && (
          <div
            role="status"
            className="mt-3 flex items-center gap-2 rounded-2xl border border-[#30D158]/30 bg-[#30D158]/10 px-3.5 py-2 text-xs font-medium text-[#1E8E3E] dark:text-[#30D158]"
          >
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              {statusNotice}{' '}
              {activeEvaluated && activeEvaluated.display !== '' && (
                <strong className="font-mono">
                  Wynik: {activeEvaluated.display}
                </strong>
              )}
            </span>
          </div>
        )}

        {/* Interaktywna siatka rubryk Excela (A–H × 1–12) */}
        <div
          tabIndex={0}
          role="region"
          aria-label="Interaktywny arkusz kalkulacyjny A1:H12"
          className="apple-excel-sheet mt-4 max-w-full overflow-x-auto rounded-2xl focus-visible:outline-2 focus-visible:outline-[#30D158]"
        >
          <table className="w-full min-w-[740px] border-collapse text-left text-xs">
            <thead>
              <tr className="bg-[#1C1C1E] text-[#8E8E93]">
                <th
                  scope="col"
                  className="w-10 border-b border-r border-white/[0.08] px-2 py-2 text-center font-mono text-[11px] font-semibold"
                >
                  #
                </th>
                {EXCEL_LAB_COLS.map((col) => {
                  const isActiveCol = activeCell.startsWith(col);
                  return (
                    <th
                      key={col}
                      scope="col"
                      className={`border-b border-r border-white/[0.08] px-2.5 py-2 text-center font-mono text-[11px] font-semibold last:border-r-0 ${
                        isActiveCol
                          ? 'bg-[#30D158]/20 text-[#30D158]'
                          : 'text-[#A1A1A6]'
                      }`}
                    >
                      {col}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: EXCEL_LAB_ROW_COUNT }, (_, rIdx) => {
                const rowNumber = rIdx + 1;
                const isActiveRow = activeCell.slice(1) === String(rowNumber);

                return (
                  <tr key={rowNumber}>
                    <th
                      scope="row"
                      className={`tabular-nums border-b border-r border-white/[0.08] px-2 py-2 text-center font-mono text-[11px] font-semibold ${
                        isActiveRow
                          ? 'bg-[#30D158]/20 text-[#30D158]'
                          : 'bg-[#1C1C1E] text-[#8E8E93]'
                      }`}
                    >
                      {rowNumber}
                    </th>

                    {EXCEL_LAB_COLS.map((col, colIdx) => {
                      const cellKey = makeCellKey(colIdx, rowNumber);
                      const cellData = evaluated[cellKey];
                      const isSelected = activeCell === cellKey;
                      const refHighlight = getCellHighlight(
                        colIdx,
                        rowNumber,
                        liveReferences,
                      );
                      const isHeader = headerSet.has(cellKey);
                      const isSubHeader = subHeaderSet.has(cellKey);
                      const isErr = cellData?.result.kind === 'error';
                      const isNumeric = cellData?.result.kind === 'number';

                      let cellStyle = 'bg-[#121214] text-[#F5F5F7] hover:bg-white/[0.05]';
                      if (isHeader) {
                        cellStyle =
                          'bg-[#232327] font-semibold text-[#F5F5F7] hover:bg-[#2A2A2F]';
                      } else if (isSubHeader) {
                        cellStyle =
                          'bg-[#1B1B1F] font-medium text-[#A1A1A6] hover:bg-[#242429]';
                      }

                      if (isErr) {
                        cellStyle =
                          'bg-[#FF453A]/14 font-mono font-semibold text-[#FF6961]';
                      } else if (cellData?.isFormula && !isHeader && !isSubHeader) {
                        cellStyle =
                          'bg-[#30D158]/[0.06] font-medium text-[#E5F9EB] hover:bg-[#30D158]/[0.12]';
                      }

                      const highlightClass = refHighlight
                        ? REF_HIGHLIGHT_PALETTE[refHighlight.colorIndex].border
                        : '';
                      const selectedClass = isSelected
                        ? 'ring-2 ring-inset ring-[#30D158] bg-[#30D158]/14 z-10'
                        : '';

                      return (
                        <td
                          key={cellKey}
                          data-testid={`excel-cell-${cellKey}`}
                          onClick={(e) => {
                            if (e.altKey) {
                              handleInsertRefByCtrlClick(cellKey);
                            } else {
                              handleSelectCell(cellKey);
                            }
                          }}
                          onDoubleClick={() => handleSelectCell(cellKey, true)}
                          className={`relative cursor-pointer select-none whitespace-nowrap border-b border-r border-white/[0.07] px-2.5 py-2 font-mono text-xs transition-colors last:border-r-0 ${
                            isNumeric && !isHeader && !isSubHeader
                              ? 'tabular-nums text-right'
                              : 'text-left'
                          } ${cellStyle} ${highlightClass} ${selectedClass}`}
                        >
                          <span className="block min-h-[16px]">
                            {cellData?.display ?? ''}
                          </span>
                          {cellData?.isFormula && !isErr && (
                            <span
                              aria-hidden="true"
                              title={`Formuła: ${cellData.raw}`}
                              className="pointer-events-none absolute right-0.5 top-0.5 h-1.5 w-1.5 rounded-full bg-[#30D158]/80"
                            />
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Szybkie gotowe formuły do przetestowania w tym scenariuszu */}
        <div className="mt-5 border-t border-black/[0.06] pt-4 dark:border-white/[0.08]">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
            <Sparkles className="h-3.5 w-3.5 text-[#30D158]" aria-hidden="true" />
            <span>Wypróbuj jednym kliknięciem (wstawi i przeliczy na żywo):</span>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {scenario.sampleFormulas.map((sample) => (
              <button
                key={`${scenario.id}-${sample.cell}-${sample.label}`}
                type="button"
                onClick={() => handleApplySample(sample.cell, sample.formula)}
                className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-black/[0.03] px-3.5 py-1.5 text-xs font-medium text-[#1D1D1F] transition-all hover:border-[#30D158]/45 hover:bg-[#30D158]/10 active:scale-[0.98] dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-[#F5F5F7] dark:hover:border-[#30D158]/45 dark:hover:bg-[#30D158]/12"
              >
                <span className="font-mono text-[11px] font-bold text-[#30D158]">
                  {sample.cell}
                </span>
                <span>{sample.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Ściągawka obsługiwanych polskich funkcji w tym arkuszu */}
      <section className="apple-glass rounded-3xl p-5">
        <div className="flex items-start gap-2.5 text-xs text-[#6E6E73] dark:text-[#A1A1A6]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0A84FF]" aria-hidden="true" />
          <div>
            <span className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
              Obsługiwane działania i polskie funkcje na żywo:
            </span>{' '}
            <span className="font-mono text-[11px]">+ - * / ^ %</span> oraz{' '}
            <span className="font-mono text-[11px] text-[#1D1D1F] dark:text-[#E5E5EA]">
              {SUPPORTED_FUNCTIONS_LIST.join(', ')}
            </span>
            . Pamiętaj o znaku <code className="font-mono font-semibold">=</code> na
            początku, średnikach <code className="font-mono font-semibold">;</code> oraz
            cudzysłowach <code className="font-mono font-semibold">&quot;&quot;</code>{' '}
            wokół tekstów.
          </div>
        </div>
      </section>
    </div>
  );
}

export default ExcelGridLabView;
