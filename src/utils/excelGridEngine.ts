export const EXCEL_LAB_COLS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'] as const;
export const EXCEL_LAB_ROW_COUNT = 12;

export type ExcelColLetter = (typeof EXCEL_LAB_COLS)[number];

export type ExcelCellValue =
  | { kind: 'empty' }
  | { kind: 'number'; value: number; isPercent?: boolean; isDateSerial?: boolean }
  | { kind: 'string'; value: string }
  | { kind: 'boolean'; value: boolean }
  | { kind: 'error'; code: string; hint: string };

export interface EvaluatedCell {
  raw: string;
  result: ExcelCellValue;
  display: string;
  isFormula: boolean;
}

export interface FormulaReferenceHighlight {
  id: string;
  rawRef: string;
  startCol: number;
  endCol: number;
  startRow: number;
  endRow: number;
  colorIndex: number;
}

export interface FormulaDiagnosis {
  severity: 'error' | 'warning';
  title: string;
  detail: string;
  suggestion?: string;
}

export interface ExcelLabScenario {
  id: string;
  label: string;
  shortLabel: string;
  description: string;
  defaultCell: string;
  sampleFormulas: { cell: string; label: string; formula: string }[];
  headerCells: string[];
  subHeaderCells: string[];
  percentCells: string[];
  cells: Record<string, string>;
}

const EXCEL_EPOCH_UTC_MS = Date.UTC(1899, 11, 30);
const MS_PER_DAY = 86_400_000;

export function datePartsToExcelSerial(year: number, month: number, day: number): number {
  const utc = Date.UTC(year, month - 1, day);
  return Math.round((utc - EXCEL_EPOCH_UTC_MS) / MS_PER_DAY);
}

export function excelSerialToDateParts(serial: number): {
  year: number;
  month: number;
  day: number;
  weekdayJs: number; // 0 = Sunday .. 6 = Saturday
} {
  const d = new Date(EXCEL_EPOCH_UTC_MS + Math.floor(serial) * MS_PER_DAY);
  return {
    year: d.getUTCFullYear(),
    month: d.getUTCMonth() + 1,
    day: d.getUTCDate(),
    weekdayJs: d.getUTCDay(),
  };
}

export function formatExcelSerialDate(serial: number): string {
  const { year, month, day } = excelSerialToDateParts(serial);
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export function parseIsoDateString(text: string): number | null {
  const m = text.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return null;
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  return datePartsToExcelSerial(year, month, day);
}

export function getTodayExcelSerial(): number {
  const now = new Date();
  return datePartsToExcelSerial(now.getFullYear(), now.getMonth() + 1, now.getDate());
}

export function colLetterToIndex(letter: string): number {
  const upper = letter.toUpperCase();
  const idx = (EXCEL_LAB_COLS as readonly string[]).indexOf(upper);
  return idx;
}

export function parseCellRef(
  ref: string,
): { col: number; row: number; key: string } | null {
  const cleaned = ref.trim().toUpperCase().replace(/\$/g, '');
  const m = cleaned.match(/^([A-H])(\d{1,2})$/);
  if (!m) return null;
  const col = colLetterToIndex(m[1]);
  const row = Number(m[2]);
  if (col < 0 || row < 1 || row > EXCEL_LAB_ROW_COUNT) return null;
  return { col, row, key: `${m[1]}${row}` };
}

export function makeCellKey(colIdx: number, rowNumber: number): string {
  return `${EXCEL_LAB_COLS[colIdx]}${rowNumber}`;
}

export function extractFormulaReferences(formula: string): FormulaReferenceHighlight[] {
  const trimmed = formula.trim();
  if (!trimmed.startsWith('=')) return [];

  // Mask out string literals so "A1" inside quotes isn't highlighted as a cell reference
  let masked = '';
  let inQuotes = false;
  for (let i = 0; i < trimmed.length; i++) {
    const ch = trimmed[i];
    if (ch === '"') {
      inQuotes = !inQuotes;
      masked += ' ';
    } else {
      masked += inQuotes ? ' ' : ch;
    }
  }

  const regex =
    /(?<![A-Z0-9_À-Ż])(\$?[A-H]\$?\d{1,2}(?::\$?[A-H]\$?\d{1,2})?)(?![A-Z0-9_À-Ż(])/gi;
  const seen = new Map<string, number>();
  const highlights: FormulaReferenceHighlight[] = [];
  let match: RegExpExecArray | null;

  while ((match = regex.exec(masked)) !== null) {
    const rawRef = match[1].toUpperCase();
    const parts = rawRef.split(':');
    const start = parseCellRef(parts[0]);
    const end = parts[1] ? parseCellRef(parts[1]) : start;
    if (!start || !end) continue;

    const normalizedKey = `${Math.min(start.col, end.col)},${Math.min(start.row, end.row)}:${Math.max(start.col, end.col)},${Math.max(start.row, end.row)}`;
    let colorIndex = seen.get(normalizedKey);
    if (colorIndex === undefined) {
      colorIndex = seen.size % 6;
      seen.set(normalizedKey, colorIndex);
      highlights.push({
        id: `${normalizedKey}-${highlights.length}`,
        rawRef,
        startCol: Math.min(start.col, end.col),
        endCol: Math.max(start.col, end.col),
        startRow: Math.min(start.row, end.row),
        endRow: Math.max(start.row, end.row),
        colorIndex,
      });
    }
  }

  return highlights;
}

const ENGLISH_FUNCTION_HINTS: readonly {
  regex: RegExp;
  english: string;
  polish: string;
}[] = [
  { regex: /\bSUMIFS\s*\(/i, english: 'SUMIFS', polish: 'SUMA.WARUNKÓW' },
  { regex: /\bCOUNTIFS\s*\(/i, english: 'COUNTIFS', polish: 'LICZ.WARUNKI' },
  { regex: /\bAVERAGEIF\s*\(/i, english: 'AVERAGEIF', polish: 'ŚREDNIA.JEŻELI' },
  { regex: /\bSUMIF\s*\(/i, english: 'SUMIF', polish: 'SUMA.JEŻELI' },
  { regex: /\bCOUNTIF\s*\(/i, english: 'COUNTIF', polish: 'LICZ.JEŻELI' },
  { regex: /\bVLOOKUP\s*\(/i, english: 'VLOOKUP', polish: 'WYSZUKAJ.PIONOWO' },
  { regex: /\bHLOOKUP\s*\(/i, english: 'HLOOKUP', polish: 'WYSZUKAJ.POZIOMO' },
  { regex: /\bIFERROR\s*\(/i, english: 'IFERROR', polish: 'JEŻELI.BŁĄD' },
  { regex: /\bCOUNTA\s*\(/i, english: 'COUNTA', polish: 'ILE.NIEPUSTYCH' },
  { regex: /\bCOUNT\s*\(/i, english: 'COUNT', polish: 'ILE.LICZB' },
  { regex: /\bAVERAGE\s*\(/i, english: 'AVERAGE', polish: 'ŚREDNIA' },
  { regex: /\bSUM\s*\(/i, english: 'SUM', polish: 'SUMA' },
  { regex: /\bIF\s*\(/i, english: 'IF', polish: 'JEŻELI' },
  { regex: /\bAND\s*\(/i, english: 'AND', polish: 'ORAZ' },
  { regex: /\bOR\s*\(/i, english: 'OR', polish: 'LUB' },
  { regex: /\bNOT\s*\(/i, english: 'NOT', polish: 'NIE' },
  { regex: /\bROUND\s*\(/i, english: 'ROUND', polish: 'ZAOKR' },
  { regex: /\bSQRT\s*\(/i, english: 'SQRT', polish: 'PIERWIASTEK' },
  { regex: /\bLARGE\s*\(/i, english: 'LARGE', polish: 'DUŻY' },
  { regex: /\bTODAY\s*\(/i, english: 'TODAY', polish: 'DZIŚ' },
  { regex: /\bNOW\s*\(/i, english: 'NOW', polish: 'TERAZ' },
  { regex: /\bWEEKDAY\s*\(/i, english: 'WEEKDAY', polish: 'DZIEŃ.TYG' },
  { regex: /\bYEAR\s*\(/i, english: 'YEAR', polish: 'ROK' },
  { regex: /\bMONTH\s*\(/i, english: 'MONTH', polish: 'MIESIĄC' },
  { regex: /\bDAY\s*\(/i, english: 'DAY', polish: 'DZIEŃ' },
  { regex: /\bDATE\s*\(/i, english: 'DATE', polish: 'DATA' },
];

function hasArgumentCommaOutsideQuotes(formula: string): boolean {
  let inQuotes = false;
  for (let i = 0; i < formula.length; i++) {
    const ch = formula[i];
    if (ch === '"') {
      inQuotes = !inQuotes;
      continue;
    }
    if (inQuotes) continue;
    if (ch === ',') {
      const prev = i > 0 ? formula[i - 1] : '';
      const next = i + 1 < formula.length ? formula[i + 1] : '';
      // Polish decimal comma is strictly digit,digit (e.g. 0,1 or 365,25)
      const isDecimalComma = /\d/.test(prev) && /\d/.test(next);
      if (!isDecimalComma) {
        return true;
      }
    }
  }
  return false;
}

const KNOWN_POLISH_FUNCTIONS_PATTERN =
  /^(SUMA|ŚREDNIA|SREDNIA|MIN|MAX|JEŻELI|JEZELI|ORAZ|LUB|NIE|LICZ\.JEŻELI|LICZ\.JEZELI|SUMA\.JEŻELI|SUMA\.JEZELI|ŚREDNIA\.JEŻELI|SREDNIA\.JEZELI|LICZ\.WARUNKI|WYSZUKAJ\.PIONOWO|WYSZUKAJ\.POZIOMO|ZAOKR|PIERWIASTEK|DUŻY|DUZY|DZIŚ|DZIS|TERAZ|ROK|MIESIĄC|MIESIAC|DZIEŃ|DZIEN|DZIEŃ\.TYG|DZIEN\.TYG|DATA|ILE\.NIEPUSTYCH|ILE\.LICZB|JEŻELI\.BŁĄD|JEZELI\.BLAD|IF|SUM|AVERAGE|VLOOKUP|COUNTIF|SUMIF)\s*\(/i;

export function diagnoseFormulaSyntax(rawInput: string): FormulaDiagnosis | null {
  const trimmed = rawInput.trim();
  if (!trimmed) return null;

  // Detect formula missing '='
  if (!trimmed.startsWith('=')) {
    if (KNOWN_POLISH_FUNCTIONS_PATTERN.test(trimmed)) {
      return {
        severity: 'error',
        title: 'Brakuje znaku równości (=) na początku!',
        detail:
          'Każda formuła w Excelu musi zaczynać się od znaku =. Bez niego Excel potraktuje wpis jak zwykły tekst.',
        suggestion: `=${trimmed}`,
      };
    }
    return null;
  }

  // Check unbalanced quotes
  let quoteCount = 0;
  for (const ch of trimmed) {
    if (ch === '"') quoteCount += 1;
  }
  if (quoteCount % 2 !== 0) {
    return {
      severity: 'error',
      title: 'Niedomknięty cudzysłów (")',
      detail:
        'Każdy tekst w formule (np. "Kanada" albo "Premia") musi zaczynać się i kończyć cudzysłowem.',
    };
  }

  // Check English function names
  for (const mapping of ENGLISH_FUNCTION_HINTS) {
    if (mapping.regex.test(trimmed)) {
      return {
        severity: 'error',
        title: `Angielska nazwa funkcji: ${mapping.english}`,
        detail: `W polskim Excelu używamy ${mapping.polish} zamiast ${mapping.english}.`,
        suggestion: trimmed.replace(
          new RegExp(`\\b${mapping.english}(?=\\s*\\()`, 'gi'),
          mapping.polish,
        ),
      };
    }
  }

  // Check comma argument separator
  if (hasArgumentCommaOutsideQuotes(trimmed)) {
    return {
      severity: 'error',
      title: 'Przecinek (,) zamiast średnika (;)',
      detail:
        'W polskim Excelu części formuły oddzielamy średnikiem (;), a przecinek służy wyłącznie do ułamków (np. 365,25).',
    };
  }

  // Check parentheses balance
  let depth = 0;
  let inQuotes = false;
  for (const ch of trimmed) {
    if (ch === '"') {
      inQuotes = !inQuotes;
      continue;
    }
    if (inQuotes) continue;
    if (ch === '(') depth += 1;
    if (ch === ')') depth -= 1;
    if (depth < 0) {
      return {
        severity: 'error',
        title: 'Za dużo zamykających nawiasów ")"',
        detail: 'Pojawił się nawias zamykający bez wcześniejszego nawiasu otwierającego.',
      };
    }
  }
  if (depth > 0) {
    return {
      severity: 'error',
      title: `Brakuje ${depth === 1 ? 'jednego nawiasu' : `${depth} nawiasów`} ")" na końcu`,
      detail: 'Każdy otwarty nawias "(" musi mieć swój zamykający nawias ")".',
    };
  }

  return null;
}

// ============================================================================
// TOKENIZER & RECURSIVE-DESCENT FORMULA PARSER / EVALUATOR
// ============================================================================

type Token =
  | { type: 'number'; value: number; isPercent?: boolean }
  | { type: 'string'; value: string }
  | { type: 'ident'; value: string }
  | { type: 'ref'; value: string }
  | { type: 'op'; value: string }
  | { type: 'lparen' }
  | { type: 'rparen' }
  | { type: 'semi' }
  | { type: 'colon' };

function tokenizeFormula(expr: string): Token[] | { error: string; hint: string } {
  const tokens: Token[] = [];
  let i = 0;

  while (i < expr.length) {
    const ch = expr[i];

    if (/\s/.test(ch)) {
      i += 1;
      continue;
    }

    // String literal
    if (ch === '"') {
      i += 1;
      let str = '';
      let closed = false;
      while (i < expr.length) {
        if (expr[i] === '"') {
          if (expr[i + 1] === '"') {
            str += '"';
            i += 2;
          } else {
            closed = true;
            i += 1;
            break;
          }
        } else {
          str += expr[i];
          i += 1;
        }
      }
      if (!closed) {
        return {
          error: '#ARG!',
          hint: 'Brakuje zamykającego cudzysłowu (") w tekście.',
        };
      }
      tokens.push({ type: 'string', value: str });
      continue;
    }

    // Number literal (supports Polish decimal comma e.g. 365,25 or dot 365.25 and trailing %)
    if (/\d/.test(ch)) {
      let numStr = '';
      let hasDecimal = false;
      while (i < expr.length) {
        const c = expr[i];
        if (/\d/.test(c)) {
          numStr += c;
          i += 1;
        } else if ((c === ',' || c === '.') && !hasDecimal && /\d/.test(expr[i + 1] ?? '')) {
          hasDecimal = true;
          numStr += '.';
          i += 1;
        } else {
          break;
        }
      }
      let num = Number(numStr);
      let isPercent = false;
      if (expr[i] === '%') {
        num = num / 100;
        isPercent = true;
        i += 1;
      }
      tokens.push({ type: 'number', value: num, isPercent });
      continue;
    }

    // Two-character comparison operators
    const two = expr.slice(i, i + 2);
    if (two === '<=' || two === '>=' || two === '<>') {
      tokens.push({ type: 'op', value: two });
      i += 2;
      continue;
    }

    // Single-character operators and punctuation
    if ('+-*/^=<>'.includes(ch)) {
      tokens.push({ type: 'op', value: ch });
      i += 1;
      continue;
    }
    if (ch === '(') {
      tokens.push({ type: 'lparen' });
      i += 1;
      continue;
    }
    if (ch === ')') {
      tokens.push({ type: 'rparen' });
      i += 1;
      continue;
    }
    if (ch === ';') {
      tokens.push({ type: 'semi' });
      i += 1;
      continue;
    }
    if (ch === ':') {
      tokens.push({ type: 'colon' });
      i += 1;
      continue;
    }

    // Cell reference ($A$1) or identifier (Polish letters + dots)
    if (/[A-Za-z$ĄĆĘŁŃÓŚŹŻąćęłńóśźż_]/.test(ch)) {
      let ident = '';
      while (i < expr.length && /[A-Za-z0-9$._ĄĆĘŁŃÓŚŹŻąćęłńóśźż]/.test(expr[i])) {
        ident += expr[i];
        i += 1;
      }
      const upper = ident.toUpperCase();
      // If followed immediately by '(' it is a function name
      let peekIdx = i;
      while (peekIdx < expr.length && /\s/.test(expr[peekIdx])) peekIdx += 1;
      const followedByParen = expr[peekIdx] === '(';

      if (!followedByParen && /^\$?[A-H]\$?\d{1,2}$/.test(upper)) {
        tokens.push({ type: 'ref', value: upper });
      } else {
        tokens.push({ type: 'ident', value: upper });
      }
      continue;
    }

    return {
      error: '#NAZWA?',
      hint: `Nierozpoznany znak „${ch}” w formule. W polskim Excelu argumenty rozdzielamy średnikiem (;).`,
    };
  }

  return tokens;
}

type EvalArg =
  | { kind: 'value'; value: ExcelCellValue }
  | { kind: 'range'; startCol: number; endCol: number; startRow: number; endRow: number };

function toNumeric(val: ExcelCellValue): number | null {
  if (val.kind === 'number') return val.value;
  if (val.kind === 'empty') return 0;
  if (val.kind === 'boolean') return val.value ? 1 : 0;
  if (val.kind === 'string') {
    const iso = parseIsoDateString(val.value);
    if (iso !== null) return iso;
    const normalized = val.value.trim().replace(/\s+/g, '').replace(',', '.');
    if (normalized.endsWith('%')) {
      const n = Number(normalized.slice(0, -1));
      return Number.isNaN(n) ? null : n / 100;
    }
    if (normalized !== '' && !Number.isNaN(Number(normalized))) {
      return Number(normalized);
    }
  }
  return null;
}

function toBoolean(val: ExcelCellValue): boolean | null {
  if (val.kind === 'boolean') return val.value;
  if (val.kind === 'number') return val.value !== 0;
  if (val.kind === 'empty') return false;
  return null;
}

function compareValues(a: ExcelCellValue, b: ExcelCellValue, op: string): boolean {
  const numA = toNumeric(a);
  const numB = toNumeric(b);

  let cmp: number;
  if (numA !== null && numB !== null && a.kind !== 'string' && b.kind !== 'string') {
    cmp = numA - numB;
  } else if (a.kind === 'string' && b.kind === 'string') {
    cmp = a.value.trim().toLowerCase().localeCompare(b.value.trim().toLowerCase(), 'pl');
  } else if (numA !== null && numB !== null) {
    cmp = numA - numB;
  } else {
    const strA = valueToPlainString(a).toLowerCase();
    const strB = valueToPlainString(b).toLowerCase();
    cmp = strA.localeCompare(strB, 'pl');
  }

  switch (op) {
    case '=':
      return Math.abs(cmp) < 1e-9;
    case '<>':
      return Math.abs(cmp) >= 1e-9;
    case '<':
      return cmp < -1e-9;
    case '<=':
      return cmp <= 1e-9;
    case '>':
      return cmp > 1e-9;
    case '>=':
      return cmp >= -1e-9;
    default:
      return false;
  }
}

function matchesCriterion(cellVal: ExcelCellValue, criterion: ExcelCellValue): boolean {
  if (criterion.kind === 'string') {
    const raw = criterion.value.trim();
    const opMatch = raw.match(/^(>=|<=|<>|>|<|=)(.*)$/);
    if (opMatch) {
      const op = opMatch[1];
      const rhsRaw = opMatch[2].trim();
      const rhsNum = Number(rhsRaw.replace(',', '.'));
      const rhsVal: ExcelCellValue =
        rhsRaw !== '' && !Number.isNaN(rhsNum)
          ? { kind: 'number', value: rhsNum }
          : { kind: 'string', value: rhsRaw };
      if (cellVal.kind === 'empty' && rhsVal.kind === 'number') return false;
      return compareValues(cellVal, rhsVal, op);
    }
    return compareValues(cellVal, criterion, '=');
  }
  return compareValues(cellVal, criterion, '=');
}

function valueToPlainString(val: ExcelCellValue): string {
  switch (val.kind) {
    case 'empty':
      return '';
    case 'string':
      return val.value;
    case 'boolean':
      return val.value ? 'PRAWDA' : 'FAŁSZ';
    case 'number':
      return String(val.value);
    case 'error':
      return val.code;
  }
}

export function formatEvaluatedValue(
  val: ExcelCellValue,
  forcePercent = false,
): string {
  switch (val.kind) {
    case 'empty':
      return '';
    case 'string':
      return val.value;
    case 'boolean':
      return val.value ? 'PRAWDA' : 'FAŁSZ';
    case 'error':
      return val.code;
    case 'number': {
      if (val.isDateSerial) {
        return formatExcelSerialDate(val.value);
      }
      if (forcePercent || val.isPercent) {
        const pct = val.value * 100;
        const formatted = Number.isInteger(Math.round(pct * 100) / 100)
          ? String(Math.round(pct))
          : pct.toFixed(1).replace('.', ',');
        return `${formatted}%`;
      }
      const rounded = Math.round(val.value * 100) / 100;
      if (Number.isInteger(rounded)) {
        return String(rounded);
      }
      return rounded.toFixed(2).replace(/0$/, '').replace('.', ',');
    }
  }
}

function parseRawLiteral(raw: string): ExcelCellValue {
  const trimmed = raw.trim();
  if (!trimmed) return { kind: 'empty' };

  const upper = trimmed.toUpperCase();
  if (upper === 'PRAWDA') return { kind: 'boolean', value: true };
  if (upper === 'FAŁSZ' || upper === 'FALSZ') return { kind: 'boolean', value: false };

  const isoSerial = parseIsoDateString(trimmed);
  if (isoSerial !== null) {
    return { kind: 'number', value: isoSerial, isDateSerial: true };
  }

  const normalizedNum = trimmed.replace(/\s+/g, '').replace(',', '.');
  if (/^-?\d+(\.\d+)?%$/.test(normalizedNum)) {
    return {
      kind: 'number',
      value: Number(normalizedNum.slice(0, -1)) / 100,
      isPercent: true,
    };
  }
  if (/^-?\d+(\.\d+)?$/.test(normalizedNum)) {
    return { kind: 'number', value: Number(normalizedNum) };
  }

  return { kind: 'string', value: trimmed };
}

function normalizeFuncName(name: string): string {
  return name
    .toUpperCase()
    .replace(/Ą/g, 'A')
    .replace(/Ć/g, 'C')
    .replace(/Ę/g, 'E')
    .replace(/Ł/g, 'L')
    .replace(/Ń/g, 'N')
    .replace(/Ó/g, 'O')
    .replace(/Ś/g, 'S')
    .replace(/Ź/g, 'Z')
    .replace(/Ż/g, 'Z');
}

export function evaluateExcelSheet(
  rawCells: Record<string, string>,
  percentCells: readonly string[] = [],
): Record<string, EvaluatedCell> {
  const cache = new Map<string, ExcelCellValue>();
  const visiting = new Set<string>();
  const percentSet = new Set(percentCells.map((c) => c.toUpperCase()));

  function evalCell(key: string): ExcelCellValue {
    const upperKey = key.toUpperCase();
    const cached = cache.get(upperKey);
    if (cached) return cached;

    if (visiting.has(upperKey)) {
      return {
        kind: 'error',
        code: '#ADR!',
        hint: `Odwołanie cykliczne w komórce ${upperKey} — komórka odwołuje się sama do siebie.`,
      };
    }

    const raw = rawCells[upperKey] ?? '';
    if (!raw.trim()) {
      const empty: ExcelCellValue = { kind: 'empty' };
      cache.set(upperKey, empty);
      return empty;
    }

    if (!raw.trim().startsWith('=')) {
      const lit = parseRawLiteral(raw);
      cache.set(upperKey, lit);
      return lit;
    }

    visiting.add(upperKey);
    const val = evaluateFormulaExpression(raw.trim().slice(1));
    visiting.delete(upperKey);
    cache.set(upperKey, val);
    return val;
  }

  function expandRangeValues(
    startCol: number,
    endCol: number,
    startRow: number,
    endRow: number,
  ): ExcelCellValue[] {
    const values: ExcelCellValue[] = [];
    for (let r = startRow; r <= endRow; r++) {
      for (let c = startCol; c <= endCol; c++) {
        values.push(evalCell(makeCellKey(c, r)));
      }
    }
    return values;
  }

  function evaluateFormulaExpression(expr: string): ExcelCellValue {
    const diag = diagnoseFormulaSyntax(`=${expr}`);
    if (diag && diag.severity === 'error') {
      const code = diag.title.includes('Angielska') ? '#NAZWA?' : '#ARG!';
      return { kind: 'error', code, hint: `${diag.title} ${diag.detail}` };
    }

    const tokenized = tokenizeFormula(expr);
    if (!Array.isArray(tokenized)) {
      return { kind: 'error', code: tokenized.error, hint: tokenized.hint };
    }

    const tokens = tokenized;
    let pos = 0;

    function peek(): Token | undefined {
      return tokens[pos];
    }

    function consume(): Token {
      return tokens[pos++];
    }

    function parseArg(): EvalArg {
      // Check if this argument is a cell range like A1:B5
      if (
        tokens[pos]?.type === 'ref' &&
        tokens[pos + 1]?.type === 'colon' &&
        tokens[pos + 2]?.type === 'ref'
      ) {
        const startToken = consume() as { type: 'ref'; value: string };
        consume(); // ':'
        const endToken = consume() as { type: 'ref'; value: string };
        const start = parseCellRef(startToken.value);
        const end = parseCellRef(endToken.value);
        if (!start || !end) {
          return {
            kind: 'value',
            value: {
              kind: 'error',
              code: '#ADR!',
              hint: `Nieprawidłowy zakres komórek: ${startToken.value}:${endToken.value}.`,
            },
          };
        }
        return {
          kind: 'range',
          startCol: Math.min(start.col, end.col),
          endCol: Math.max(start.col, end.col),
          startRow: Math.min(start.row, end.row),
          endRow: Math.max(start.row, end.row),
        };
      }
      return { kind: 'value', value: parseComparison() };
    }

    function parseComparison(): ExcelCellValue {
      let left = parseAdditive();
      while (
        peek()?.type === 'op' &&
        ['=', '<>', '<', '<=', '>', '>='].includes((peek() as { value: string }).value)
      ) {
        const op = (consume() as { type: 'op'; value: string }).value;
        const right = parseAdditive();
        if (left.kind === 'error') return left;
        if (right.kind === 'error') return right;
        left = { kind: 'boolean', value: compareValues(left, right, op) };
      }
      return left;
    }

    function parseAdditive(): ExcelCellValue {
      let left = parseMultiplicative();
      while (
        peek()?.type === 'op' &&
        ((peek() as { value: string }).value === '+' ||
          (peek() as { value: string }).value === '-')
      ) {
        const op = (consume() as { type: 'op'; value: string }).value;
        const right = parseMultiplicative();
        if (left.kind === 'error') return left;
        if (right.kind === 'error') return right;
        const nL = toNumeric(left);
        const nR = toNumeric(right);
        if (nL === null || nR === null) {
          return {
            kind: 'error',
            code: '#ARG!',
            hint: 'Nie można dodawać ani odejmować tekstu od liczby.',
          };
        }
        left = { kind: 'number', value: op === '+' ? nL + nR : nL - nR };
      }
      return left;
    }

    function parseMultiplicative(): ExcelCellValue {
      let left = parsePower();
      while (
        peek()?.type === 'op' &&
        ((peek() as { value: string }).value === '*' ||
          (peek() as { value: string }).value === '/')
      ) {
        const op = (consume() as { type: 'op'; value: string }).value;
        const right = parsePower();
        if (left.kind === 'error') return left;
        if (right.kind === 'error') return right;
        const nL = toNumeric(left);
        const nR = toNumeric(right);
        if (nL === null || nR === null) {
          return {
            kind: 'error',
            code: '#ARG!',
            hint: 'Mnożyć i dzielić można tylko liczby (sprawdź, czy nie ma tekstu w komórce).',
          };
        }
        if (op === '/') {
          if (Math.abs(nR) < 1e-12) {
            return {
              kind: 'error',
              code: '#DZIEL/0!',
              hint: 'Próba dzielenia przez zero (lub przez pustą komórkę).',
            };
          }
          left = { kind: 'number', value: nL / nR };
        } else {
          left = { kind: 'number', value: nL * nR };
        }
      }
      return left;
    }

    function parsePower(): ExcelCellValue {
      let left = parseUnary();
      while (peek()?.type === 'op' && (peek() as { value: string }).value === '^') {
        consume();
        const right = parseUnary();
        if (left.kind === 'error') return left;
        if (right.kind === 'error') return right;
        const nL = toNumeric(left);
        const nR = toNumeric(right);
        if (nL === null || nR === null) {
          return {
            kind: 'error',
            code: '#ARG!',
            hint: 'Potęgowanie wymaga liczb po obu stronach znaku ^.',
          };
        }
        const powered = Math.pow(nL, nR);
        if (!Number.isFinite(powered)) {
          return {
            kind: 'error',
            code: '#LICZBA!',
            hint: 'Wynik potęgowania jest za duży dla arkusza.',
          };
        }
        left = { kind: 'number', value: powered };
      }
      return left;
    }

    function parseUnary(): ExcelCellValue {
      if (peek()?.type === 'op' && (peek() as { value: string }).value === '-') {
        consume();
        const val = parseUnary();
        if (val.kind === 'error') return val;
        const n = toNumeric(val);
        if (n === null) {
          return { kind: 'error', code: '#ARG!', hint: 'Znak minus wymaga liczby.' };
        }
        return { kind: 'number', value: -n };
      }
      if (peek()?.type === 'op' && (peek() as { value: string }).value === '+') {
        consume();
        return parseUnary();
      }
      return parsePrimary();
    }

    function parsePrimary(): ExcelCellValue {
      const tok = peek();
      if (!tok) {
        return {
          kind: 'error',
          code: '#ARG!',
          hint: 'Formuła urwała się w połowie — sprawdź końcówkę zapisu.',
        };
      }

      if (tok.type === 'number') {
        consume();
        return { kind: 'number', value: tok.value, isPercent: tok.isPercent };
      }

      if (tok.type === 'string') {
        consume();
        return { kind: 'string', value: tok.value };
      }

      if (tok.type === 'lparen') {
        consume();
        const val = parseComparison();
        if (peek()?.type !== 'rparen') {
          return {
            kind: 'error',
            code: '#ARG!',
            hint: 'Brakuje zamykającego nawiasu ")".',
          };
        }
        consume();
        return val;
      }

      if (tok.type === 'ref') {
        consume();
        const parsed = parseCellRef(tok.value);
        if (!parsed) {
          return {
            kind: 'error',
            code: '#ADR!',
            hint: `Adres ${tok.value} wykracza poza siatkę arkusza (kolumny A–H, wiersze 1–12).`,
          };
        }
        return evalCell(parsed.key);
      }

      if (tok.type === 'ident') {
        consume();
        const upper = tok.value.toUpperCase();

        // Function call
        if (peek()?.type === 'lparen') {
          consume(); // '('
          const args: EvalArg[] = [];
          if (peek()?.type !== 'rparen') {
            args.push(parseArg());
            while (peek()?.type === 'semi') {
              consume();
              args.push(parseArg());
            }
          }
          if (peek()?.type !== 'rparen') {
            return {
              kind: 'error',
              code: '#ARG!',
              hint: `Sprawdź argumenty funkcji ${upper} — oddzielaj je średnikiem (;) i zamknij nawias.`,
            };
          }
          consume(); // ')'
          return callPolishFunction(upper, args);
        }

        if (upper === 'PRAWDA') return { kind: 'boolean', value: true };
        if (upper === 'FAŁSZ' || upper === 'FALSZ') return { kind: 'boolean', value: false };

        return {
          kind: 'error',
          code: '#NAZWA?',
          hint: `Excel nie zna słowa „${tok.value}”. Jeśli to tekst (np. nazwa kraju lub napis), zamknij go w cudzysłowie: "${tok.value}".`,
        };
      }

      return {
        kind: 'error',
        code: '#ARG!',
        hint: 'Nieoczekiwany element w formule. Sprawdź znaki i średniki (;).',
      };
    }

    function flattenNumericArgs(args: EvalArg[]): number[] | ExcelCellValue {
      const nums: number[] = [];
      for (const arg of args) {
        if (arg.kind === 'range') {
          for (const val of expandRangeValues(
            arg.startCol,
            arg.endCol,
            arg.startRow,
            arg.endRow,
          )) {
            if (val.kind === 'error') return val;
            if (val.kind === 'number') nums.push(val.value);
          }
        } else {
          if (arg.value.kind === 'error') return arg.value;
          const n = toNumeric(arg.value);
          if (n !== null && arg.value.kind !== 'empty') nums.push(n);
        }
      }
      return nums;
    }

    function getScalarArg(arg: EvalArg | undefined): ExcelCellValue {
      if (!arg) return { kind: 'empty' };
      if (arg.kind === 'value') return arg.value;
      return evalCell(makeCellKey(arg.startCol, arg.startRow));
    }

    function callPolishFunction(rawName: string, args: EvalArg[]): ExcelCellValue {
      const fn = normalizeFuncName(rawName);

      if (fn === 'SUMA') {
        const nums = flattenNumericArgs(args);
        if (!Array.isArray(nums)) return nums;
        return { kind: 'number', value: nums.reduce((a, b) => a + b, 0) };
      }

      if (fn === 'SREDNIA') {
        const nums = flattenNumericArgs(args);
        if (!Array.isArray(nums)) return nums;
        if (nums.length === 0) {
          return {
            kind: 'error',
            code: '#DZIEL/0!',
            hint: 'Funkcja ŚREDNIA nie znalazła żadnych liczb w podanym zakresie.',
          };
        }
        return {
          kind: 'number',
          value: nums.reduce((a, b) => a + b, 0) / nums.length,
        };
      }

      if (fn === 'MIN') {
        const nums = flattenNumericArgs(args);
        if (!Array.isArray(nums)) return nums;
        return { kind: 'number', value: nums.length ? Math.min(...nums) : 0 };
      }

      if (fn === 'MAX') {
        const nums = flattenNumericArgs(args);
        if (!Array.isArray(nums)) return nums;
        return { kind: 'number', value: nums.length ? Math.max(...nums) : 0 };
      }

      if (fn === 'DUZY') {
        if (args.length < 2) {
          return {
            kind: 'error',
            code: '#ARG!',
            hint: 'DUŻY wymaga zakresu i pozycji k, np. =DUŻY(E2:E6; 2).',
          };
        }
        const nums = flattenNumericArgs([args[0]]);
        if (!Array.isArray(nums)) return nums;
        const kVal = toNumeric(getScalarArg(args[1]));
        if (kVal === null || kVal < 1 || Math.floor(kVal) > nums.length) {
          return {
            kind: 'error',
            code: '#LICZBA!',
            hint: 'Pozycja k w funkcji DUŻY musi być od 1 do liczby elementów w zakresie.',
          };
        }
        const sorted = [...nums].sort((a, b) => b - a);
        return { kind: 'number', value: sorted[Math.floor(kVal) - 1] };
      }

      if (fn === 'JEZELI') {
        if (args.length < 2) {
          return {
            kind: 'error',
            code: '#ARG!',
            hint: 'Funkcja JEŻELI wymaga warunku oraz wyniku dla prawdy i fałszu: =JEŻELI(warunek; tak; nie).',
          };
        }
        const cond = getScalarArg(args[0]);
        if (cond.kind === 'error') return cond;
        const bool = toBoolean(cond);
        if (bool === null) {
          return {
            kind: 'error',
            code: '#ARG!',
            hint: 'Pierwszy argument funkcji JEŻELI musi być warunkiem (np. E2>=15000).',
          };
        }
        return bool
          ? getScalarArg(args[1])
          : args[2]
            ? getScalarArg(args[2])
            : { kind: 'boolean', value: false };
      }

      if (fn === 'JEZELI.BLAD') {
        const primary = getScalarArg(args[0]);
        if (primary.kind === 'error') {
          return args[1] ? getScalarArg(args[1]) : { kind: 'string', value: '' };
        }
        return primary;
      }

      if (fn === 'ORAZ') {
        if (args.length === 0) {
          return { kind: 'error', code: '#ARG!', hint: 'ORAZ wymaga co najmniej 1 warunku.' };
        }
        for (const arg of args) {
          const v = getScalarArg(arg);
          if (v.kind === 'error') return v;
          const b = toBoolean(v);
          if (b === null) return { kind: 'error', code: '#ARG!', hint: 'ORAZ wymaga warunków logicznych.' };
          if (!b) return { kind: 'boolean', value: false };
        }
        return { kind: 'boolean', value: true };
      }

      if (fn === 'LUB') {
        if (args.length === 0) {
          return { kind: 'error', code: '#ARG!', hint: 'LUB wymaga co najmniej 1 warunku.' };
        }
        for (const arg of args) {
          const v = getScalarArg(arg);
          if (v.kind === 'error') return v;
          const b = toBoolean(v);
          if (b === null) return { kind: 'error', code: '#ARG!', hint: 'LUB wymaga warunków logicznych.' };
          if (b) return { kind: 'boolean', value: true };
        }
        return { kind: 'boolean', value: false };
      }

      if (fn === 'NIE') {
        const v = getScalarArg(args[0]);
        if (v.kind === 'error') return v;
        const b = toBoolean(v);
        if (b === null) return { kind: 'error', code: '#ARG!', hint: 'NIE wymaga wartości logicznej.' };
        return { kind: 'boolean', value: !b };
      }

      if (fn === 'PRAWDA') return { kind: 'boolean', value: true };
      if (fn === 'FALSZ') return { kind: 'boolean', value: false };

      if (fn === 'ZAOKR') {
        if (args.length < 2) {
          return {
            kind: 'error',
            code: '#ARG!',
            hint: 'ZAOKR wymaga liczby i liczby miejsc po przecinku, np. =ZAOKR(D2; 1).',
          };
        }
        const v = getScalarArg(args[0]);
        const d = getScalarArg(args[1]);
        if (v.kind === 'error') return v;
        if (d.kind === 'error') return d;
        const num = toNumeric(v);
        const digits = toNumeric(d);
        if (num === null || digits === null) {
          return { kind: 'error', code: '#ARG!', hint: 'ZAOKR wymaga dwóch liczb.' };
        }
        const factor = Math.pow(10, Math.trunc(digits));
        return { kind: 'number', value: Math.round(num * factor) / factor };
      }

      if (fn === 'PIERWIASTEK') {
        const v = getScalarArg(args[0]);
        if (v.kind === 'error') return v;
        const num = toNumeric(v);
        if (num === null) {
          return { kind: 'error', code: '#ARG!', hint: 'PIERWIASTEK wymaga liczby, nie tekstu.' };
        }
        if (num < 0) {
          return { kind: 'error', code: '#LICZBA!', hint: 'Nie można policzyć pierwiastka z liczby ujemnej.' };
        }
        return { kind: 'number', value: Math.sqrt(num) };
      }

      if (fn === 'ILE.NIEPUSTYCH') {
        let count = 0;
        for (const arg of args) {
          if (arg.kind === 'range') {
            for (const v of expandRangeValues(
              arg.startCol,
              arg.endCol,
              arg.startRow,
              arg.endRow,
            )) {
              if (v.kind !== 'empty') count += 1;
            }
          } else if (arg.value.kind !== 'empty') {
            count += 1;
          }
        }
        return { kind: 'number', value: count };
      }

      if (fn === 'ILE.LICZB') {
        let count = 0;
        for (const arg of args) {
          if (arg.kind === 'range') {
            for (const v of expandRangeValues(
              arg.startCol,
              arg.endCol,
              arg.startRow,
              arg.endRow,
            )) {
              if (v.kind === 'number') count += 1;
            }
          } else if (arg.value.kind === 'number') {
            count += 1;
          }
        }
        return { kind: 'number', value: count };
      }

      if (fn === 'LICZ.JEZELI') {
        if (args.length < 2 || args[0].kind !== 'range') {
          return {
            kind: 'error',
            code: '#ARG!',
            hint: 'Składnia: =LICZ.JEŻELI(zakres; kryterium), np. =LICZ.JEŻELI(B2:B6; "Kanada").',
          };
        }
        const crit = getScalarArg(args[1]);
        if (crit.kind === 'error') return crit;
        const vals = expandRangeValues(
          args[0].startCol,
          args[0].endCol,
          args[0].startRow,
          args[0].endRow,
        );
        let count = 0;
        for (const v of vals) {
          if (matchesCriterion(v, crit)) count += 1;
        }
        return { kind: 'number', value: count };
      }

      if (fn === 'LICZ.WARUNKI') {
        if (args.length < 2 || args.length % 2 !== 0) {
          return {
            kind: 'error',
            code: '#ARG!',
            hint: 'LICZ.WARUNKI wymaga par (zakres; kryterium), np. =LICZ.WARUNKI(B2:B6; "Kanada"; E2:E6; ">=15000").',
          };
        }
        const pairs: { vals: ExcelCellValue[]; crit: ExcelCellValue }[] = [];
        for (let idx = 0; idx < args.length; idx += 2) {
          const rArg = args[idx];
          if (rArg.kind !== 'range') {
            return { kind: 'error', code: '#ARG!', hint: 'Każdy nieparzysty argument w LICZ.WARUNKI musi być zakresem.' };
          }
          const crit = getScalarArg(args[idx + 1]);
          if (crit.kind === 'error') return crit;
          pairs.push({
            vals: expandRangeValues(rArg.startCol, rArg.endCol, rArg.startRow, rArg.endRow),
            crit,
          });
        }
        const len = pairs[0].vals.length;
        let count = 0;
        for (let row = 0; row < len; row++) {
          if (pairs.every((p) => row < p.vals.length && matchesCriterion(p.vals[row], p.crit))) {
            count += 1;
          }
        }
        return { kind: 'number', value: count };
      }

      if (fn === 'SUMA.JEZELI' || fn === 'SREDNIA.JEZELI') {
        if (args.length < 2 || args[0].kind !== 'range') {
          return {
            kind: 'error',
            code: '#ARG!',
            hint: `Składnia: =${rawName}(zakres_warunku; kryterium; [zakres_sumy]).`,
          };
        }
        const crit = getScalarArg(args[1]);
        if (crit.kind === 'error') return crit;
        const condVals = expandRangeValues(
          args[0].startCol,
          args[0].endCol,
          args[0].startRow,
          args[0].endRow,
        );
        const sumRange = args[2] && args[2].kind === 'range' ? args[2] : args[0];
        const sumVals = expandRangeValues(
          sumRange.startCol,
          sumRange.endCol,
          sumRange.startRow,
          sumRange.endRow,
        );
        let sum = 0;
        let matched = 0;
        for (let idx = 0; idx < condVals.length && idx < sumVals.length; idx++) {
          if (matchesCriterion(condVals[idx], crit)) {
            const n = toNumeric(sumVals[idx]);
            if (n !== null && sumVals[idx].kind !== 'empty') {
              sum += n;
              matched += 1;
            }
          }
        }
        if (fn === 'SREDNIA.JEZELI') {
          if (matched === 0) {
            return { kind: 'error', code: '#DZIEL/0!', hint: 'Żaden wiersz nie spełnia warunku w ŚREDNIA.JEŻELI.' };
          }
          return { kind: 'number', value: sum / matched };
        }
        return { kind: 'number', value: sum };
      }

      if (fn === 'WYSZUKAJ.PIONOWO') {
        if (args.length < 3 || args[1].kind !== 'range') {
          return {
            kind: 'error',
            code: '#ARG!',
            hint: 'Składnia: =WYSZUKAJ.PIONOWO(szukana; $G$2:$H$5; nr_kolumny; FAŁSZ/PRAWDA).',
          };
        }
        const lookupVal = getScalarArg(args[0]);
        if (lookupVal.kind === 'error') return lookupVal;
        const table = args[1];
        const colIdxNum = toNumeric(getScalarArg(args[2]));
        const tableWidth = table.endCol - table.startCol + 1;
        if (colIdxNum === null || Math.trunc(colIdxNum) < 1 || Math.trunc(colIdxNum) > tableWidth) {
          return {
            kind: 'error',
            code: '#ADR!',
            hint: `Numer kolumny (${colIdxNum ?? '?'}) jest poza zaznaczoną tabelą (tabela ma ${tableWidth} kol.).`,
          };
        }
        const targetColOffset = Math.trunc(colIdxNum) - 1;
        const modeArg = args[3] ? getScalarArg(args[3]) : { kind: 'boolean' as const, value: true };
        const approx = toBoolean(modeArg) ?? true;

        if (!approx) {
          // Exact match (FAŁSZ / 0)
          for (let r = table.startRow; r <= table.endRow; r++) {
            const firstColVal = evalCell(makeCellKey(table.startCol, r));
            if (compareValues(firstColVal, lookupVal, '=')) {
              return evalCell(makeCellKey(table.startCol + targetColOffset, r));
            }
          }
          return {
            kind: 'error',
            code: '#N/D!',
            hint: `Nie znaleziono dokładnego dopasowania dla „${valueToPlainString(lookupVal)}” w pierwszej kolumnie tabeli.`,
          };
        }

        // Approximate match (PRAWDA / 1) — assumes ascending sorted first column
        const lookupNum = toNumeric(lookupVal);
        if (lookupNum === null) {
          return {
            kind: 'error',
            code: '#N/D!',
            hint: 'Dopasowanie przybliżone (PRAWDA) wymaga wartości liczbowej i posortowanych progów.',
          };
        }
        let bestRow = -1;
        for (let r = table.startRow; r <= table.endRow; r++) {
          const firstVal = evalCell(makeCellKey(table.startCol, r));
          const firstNum = toNumeric(firstVal);
          if (firstNum !== null && firstNum <= lookupNum + 1e-9) {
            bestRow = r;
          }
        }
        if (bestRow === -1) {
          return {
            kind: 'error',
            code: '#N/D!',
            hint: `Wartość ${lookupNum} jest mniejsza niż najniższy próg w tabeli.`,
          };
        }
        return evalCell(makeCellKey(table.startCol + targetColOffset, bestRow));
      }

      if (fn === 'WYSZUKAJ.POZIOMO') {
        if (args.length < 3 || args[1].kind !== 'range') {
          return {
            kind: 'error',
            code: '#ARG!',
            hint: 'Składnia: =WYSZUKAJ.POZIOMO(szukana; tabela; nr_wiersza; FAŁSZ/PRAWDA).',
          };
        }
        const lookupVal = getScalarArg(args[0]);
        if (lookupVal.kind === 'error') return lookupVal;
        const table = args[1];
        const rowIdxNum = toNumeric(getScalarArg(args[2]));
        const tableHeight = table.endRow - table.startRow + 1;
        if (rowIdxNum === null || Math.trunc(rowIdxNum) < 1 || Math.trunc(rowIdxNum) > tableHeight) {
          return {
            kind: 'error',
            code: '#ADR!',
            hint: `Numer wiersza (${rowIdxNum ?? '?'}) jest poza tabelą.`,
          };
        }
        const targetRowOffset = Math.trunc(rowIdxNum) - 1;
        const modeArg = args[3] ? getScalarArg(args[3]) : { kind: 'boolean' as const, value: true };
        const approx = toBoolean(modeArg) ?? true;

        if (!approx) {
          for (let c = table.startCol; c <= table.endCol; c++) {
            const firstRowVal = evalCell(makeCellKey(c, table.startRow));
            if (compareValues(firstRowVal, lookupVal, '=')) {
              return evalCell(makeCellKey(c, table.startRow + targetRowOffset));
            }
          }
          return { kind: 'error', code: '#N/D!', hint: 'Nie znaleziono pasującej wartości w pierwszym wierszu.' };
        }
        const lookupNum = toNumeric(lookupVal);
        if (lookupNum === null) return { kind: 'error', code: '#N/D!', hint: 'Wymagana liczba dla PRAWDA.' };
        let bestCol = -1;
        for (let c = table.startCol; c <= table.endCol; c++) {
          const v = toNumeric(evalCell(makeCellKey(c, table.startRow)));
          if (v !== null && v <= lookupNum + 1e-9) bestCol = c;
        }
        if (bestCol === -1) return { kind: 'error', code: '#N/D!', hint: 'Wartość mniejsza niż najniższy próg.' };
        return evalCell(makeCellKey(bestCol, table.startRow + targetRowOffset));
      }

      if (fn === 'DZIS' || fn === 'TERAZ') {
        return { kind: 'number', value: getTodayExcelSerial(), isDateSerial: true };
      }

      if (fn === 'DATA') {
        if (args.length < 3) {
          return { kind: 'error', code: '#ARG!', hint: 'DATA wymaga trzech liczb: =DATA(rok; miesiąc; dzień).' };
        }
        const y = toNumeric(getScalarArg(args[0]));
        const m = toNumeric(getScalarArg(args[1]));
        const d = toNumeric(getScalarArg(args[2]));
        if (y === null || m === null || d === null) {
          return { kind: 'error', code: '#ARG!', hint: 'DATA wymaga liczb dla roku, miesiąca i dnia.' };
        }
        return {
          kind: 'number',
          value: datePartsToExcelSerial(Math.trunc(y), Math.trunc(m), Math.trunc(d)),
          isDateSerial: true,
        };
      }

      if (fn === 'ROK' || fn === 'MIESIAC' || fn === 'DZIEN') {
        const v = getScalarArg(args[0]);
        if (v.kind === 'error') return v;
        const serial = toNumeric(v);
        if (serial === null) {
          return { kind: 'error', code: '#ARG!', hint: `Funkcja ${rawName} wymaga daty (np. 2026-12-07).` };
        }
        const parts = excelSerialToDateParts(serial);
        if (fn === 'ROK') return { kind: 'number', value: parts.year };
        if (fn === 'MIESIAC') return { kind: 'number', value: parts.month };
        return { kind: 'number', value: parts.day };
      }

      if (fn === 'DZIEN.TYG') {
        const v = getScalarArg(args[0]);
        if (v.kind === 'error') return v;
        const serial = toNumeric(v);
        if (serial === null) {
          return { kind: 'error', code: '#ARG!', hint: 'DZIEŃ.TYG wymaga komórki z datą, np. =DZIEŃ.TYG(B2; 2).' };
        }
        const mode = args[1] ? (toNumeric(getScalarArg(args[1])) ?? 1) : 1;
        const { weekdayJs } = excelSerialToDateParts(serial); // 0=Sun..6=Sat
        if (Math.trunc(mode) === 2) {
          return { kind: 'number', value: weekdayJs === 0 ? 7 : weekdayJs };
        }
        if (Math.trunc(mode) === 3) {
          return { kind: 'number', value: weekdayJs === 0 ? 6 : weekdayJs - 1 };
        }
        return { kind: 'number', value: weekdayJs + 1 };
      }

      return {
        kind: 'error',
        code: '#NAZWA?',
        hint: `Nieznana funkcja „${rawName}”. Sprawdź pisownię polskiej nazwy funkcji (np. SUMA, JEŻELI, WYSZUKAJ.PIONOWO, LICZ.JEŻELI).`,
      };
    }

    const result = parseComparison();
    if (pos < tokens.length && result.kind !== 'error') {
      return {
        kind: 'error',
        code: '#ARG!',
        hint: 'Zostały nadmiarowe znaki na końcu formuły — sprawdź średniki (;) i nawiasy.',
      };
    }
    return result;
  }

  const output: Record<string, EvaluatedCell> = {};
  for (let r = 1; r <= EXCEL_LAB_ROW_COUNT; r++) {
    for (let c = 0; c < EXCEL_LAB_COLS.length; c++) {
      const key = makeCellKey(c, r);
      const raw = rawCells[key] ?? '';
      const result = evalCell(key);
      output[key] = {
        raw,
        result,
        display: formatEvaluatedValue(result, percentSet.has(key)),
        isFormula: raw.trim().startsWith('='),
      };
    }
  }
  return output;
}

// ============================================================================
// 4 GOTOWE SCENARIUSZE ĆWICZEŃ W RUBRYKACH EXCELA
// ============================================================================

export const EXCEL_LAB_SCENARIOS: readonly ExcelLabScenario[] = [
  {
    id: 'premie-staz',
    label: '1. Premie i staż pracy',
    shortLabel: '1. Premie i staż',
    description:
      'Tabela pracowników (jak w Zadaniach powtórkowych). Kliknij F3 albo D3 i wpisz własną formułę JEŻELI, SUMA.JEŻELI albo WYSZUKAJ.PIONOWO!',
    defaultCell: 'F2',
    headerCells: ['A1', 'B1', 'C1', 'D1', 'E1', 'F1'],
    subHeaderCells: ['G1', 'H1', 'G7', 'A8', 'A9', 'A10', 'A11'],
    percentCells: ['H2', 'H3', 'H4', 'H7'],
    sampleFormulas: [
      { cell: 'F2', label: 'Premia >= 15000 (JEŻELI)', formula: '=JEŻELI(E2>=15000; "Premia"; "Brak")' },
      { cell: 'F3', label: 'Dodatek wg stażu (WYSZUKAJ.PIONOWO)', formula: '=WYSZUKAJ.PIONOWO(D3; $G$2:$H$4; 2; PRAWDA)' },
      { cell: 'B10', label: 'Ilu z Kanady (LICZ.JEŻELI)', formula: '=LICZ.JEŻELI(B2:B6; "Kanada")' },
      { cell: 'B11', label: 'Sprzedaż Australii (SUMA.JEŻELI)', formula: '=SUMA.JEŻELI(B2:B6; "Australia"; E2:E6)' },
    ],
    cells: {
      A1: 'Imię',
      B1: 'Oddział',
      C1: 'Data zatr.',
      D1: 'Staż (lata)',
      E1: 'Sprzedaż',
      F1: 'Premia / Test',
      G1: 'Próg lat',
      H1: 'Dodatek',

      A2: 'Sara',
      B2: 'Kanada',
      C2: '1986-12-24',
      D2: '=ZAOKR((DZIŚ()-C2)/365,25; 1)',
      E2: '16500',
      F2: '=JEŻELI(E2>=15000; "Premia"; "Brak")',
      G2: '0',
      H2: '5%',

      A3: 'Sean',
      B3: 'Australia',
      C3: '1985-07-05',
      D3: '=ZAOKR((DZIŚ()-C3)/365,25; 1)',
      E3: '12000',
      F3: '',
      G3: '39',
      H3: '10%',

      A4: 'Colleen',
      B4: 'Kanada',
      C4: '1990-07-26',
      D4: '=ZAOKR((DZIŚ()-C4)/365,25; 1)',
      E4: '18200',
      F4: '',
      G4: '43',
      H4: '15%',

      A5: 'Teri',
      B5: 'Australia',
      C5: '1988-06-07',
      D5: '=ZAOKR((DZIŚ()-C5)/365,25; 1)',
      E5: '14800',
      F5: '',

      A6: 'Frank',
      B6: 'Niemcy',
      C6: '1983-07-12',
      D6: '=ZAOKR((DZIŚ()-C6)/365,25; 1)',
      E6: '9500',
      F6: '',

      G7: 'Stawka:',
      H7: '10%',

      A8: 'Suma sprzedaży:',
      B8: '=SUMA(E2:E6)',
      A9: 'Średnia sprzedaży:',
      B9: '=ŚREDNIA(E2:E6)',
      A10: 'Osoby w Kanadzie:',
      B10: '=LICZ.JEŻELI(B2:B6; "Kanada")',
      A11: 'Sprzedaż Australia:',
      B11: '=SUMA.JEŻELI(B2:B6; "Australia"; E2:E6)',
    },
  },
  {
    id: 'progi-wyszukaj',
    label: '2. Progi podatkowe (WYSZUKAJ.PIONOWO)',
    shortLabel: '2. WYSZUKAJ.PIONOWO',
    description:
      'Po lewej dochody, po prawej posortowana tabela progów ($G$2:$H$5) i tabela walut ($G$8:$H$10). Przetestuj PRAWDA (progi) oraz FAŁSZ (dokładna waluta)!',
    defaultCell: 'D2',
    headerCells: ['A1', 'B1', 'C1', 'D1', 'E1'],
    subHeaderCells: ['G1', 'H1', 'G7', 'H7', 'A9', 'A10'],
    percentCells: ['H2', 'H3', 'H4', 'H5', 'D2', 'D3', 'D4', 'D5', 'D6'],
    sampleFormulas: [
      { cell: 'D2', label: 'Stawka z progu (PRAWDA)', formula: '=WYSZUKAJ.PIONOWO(C2; $G$2:$H$5; 2; PRAWDA)' },
      { cell: 'E2', label: 'Kwota podatku', formula: '=C2*D2' },
      { cell: 'F2', label: 'Waluta oddziału (FAŁSZ)', formula: '=WYSZUKAJ.PIONOWO(B2; $G$8:$H$10; 2; FAŁSZ)' },
      { cell: 'B10', label: '2. największy dochód (DUŻY)', formula: '=DUŻY(C2:C6; 2)' },
    ],
    cells: {
      A1: 'Pracownik',
      B1: 'Oddział',
      C1: 'Dochód (zł)',
      D1: 'Stawka (%)',
      E1: 'Podatek (zł)',
      F1: 'Waluta',
      G1: 'Próg (zł)',
      H1: 'Stawka',

      A2: 'Anna',
      B2: 'Kanada',
      C2: '15260',
      D2: '=WYSZUKAJ.PIONOWO(C2; $G$2:$H$5; 2; PRAWDA)',
      E2: '=C2*D2',
      F2: '=WYSZUKAJ.PIONOWO(B2; $G$8:$H$10; 2; FAŁSZ)',
      G2: '0',
      H2: '5%',

      A3: 'Bartosz',
      B3: 'Australia',
      C3: '8900',
      D3: '=WYSZUKAJ.PIONOWO(C3; $G$2:$H$5; 2; PRAWDA)',
      E3: '=C3*D3',
      F3: '',
      G3: '10000',
      H3: '12%',

      A4: 'Cezary',
      B4: 'Niemcy',
      C4: '24500',
      D4: '',
      E4: '',
      F4: '',
      G4: '20000',
      H4: '18%',

      A5: 'Damian',
      B5: 'Kanada',
      C5: '38000',
      D5: '',
      E5: '',
      F5: '',
      G5: '35000',
      H5: '32%',

      A6: 'Ewa',
      B6: 'Australia',
      C6: '19900',
      D6: '',
      E6: '',
      F6: '',

      G7: 'Oddział',
      H7: 'Waluta',
      G8: 'Kanada',
      H8: 'CAD',
      G9: 'Australia',
      H9: 'AUD',
      G10: 'Niemcy',
      H10: 'EUR',

      A9: 'Suma dochodów:',
      B9: '=SUMA(C2:C6)',
      A10: '2. najwyższy dochód:',
      B10: '=DUŻY(C2:C6; 2)',
    },
  },
  {
    id: 'daty-dni-tygodnia',
    label: '3. Daty i dni tygodnia',
    shortLabel: '3. Daty i czas',
    description:
      'Sprawdź, jak działają DZIŚ(), ROK(), DZIEŃ.TYG(data; 2) (poniedziałek = 1) oraz liczenie udziału % przez ILE.NIEPUSTYCH().',
    defaultCell: 'D2',
    headerCells: ['A1', 'B1', 'C1', 'D1', 'E1', 'F1'],
    subHeaderCells: ['A8', 'A9', 'A10', 'G1', 'G2'],
    percentCells: ['B10'],
    sampleFormulas: [
      { cell: 'D2', label: 'Dzień tyg. po polsku (pon=1)', formula: '=DZIEŃ.TYG(B2; 2)' },
      { cell: 'E2', label: 'Czy poniedziałek?', formula: '=JEŻELI(D2=1; "TAK"; "NIE")' },
      { cell: 'B10', label: '% zatrudnionych w poniedziałek', formula: '=LICZ.JEŻELI(D2:D6; 1)/ILE.NIEPUSTYCH(D2:D6)' },
      { cell: 'F2', label: 'Termin +14 dni od daty', formula: '=B2+14' },
    ],
    cells: {
      A1: 'Pracownik',
      B1: 'Data',
      C1: 'Rok',
      D1: 'Dzień tyg.',
      E1: 'Poniedziałek?',
      F1: 'Dni od daty',
      G1: 'Dziś:',
      H1: '=DZIŚ()',

      A2: 'Sara',
      B2: '2026-12-07',
      C2: '=ROK(B2)',
      D2: '=DZIEŃ.TYG(B2; 2)',
      E2: '=JEŻELI(D2=1; "TAK"; "NIE")',
      F2: '=DZIŚ()-B2',

      A3: 'Sean',
      B3: '2026-12-09',
      C3: '=ROK(B3)',
      D3: '=DZIEŃ.TYG(B3; 2)',
      E3: '=JEŻELI(D3=1; "TAK"; "NIE")',
      F3: '',

      A4: 'Colleen',
      B4: '2026-12-14',
      C4: '=ROK(B4)',
      D4: '=DZIEŃ.TYG(B4; 2)',
      E4: '=JEŻELI(D4=1; "TAK"; "NIE")',
      F4: '',

      A5: 'Teri',
      B5: '2026-12-11',
      C5: '=ROK(B5)',
      D5: '=DZIEŃ.TYG(B5; 2)',
      E5: '',
      F5: '',

      A6: 'Frank',
      B6: '2026-12-08',
      C6: '=ROK(B6)',
      D6: '=DZIEŃ.TYG(B6; 2)',
      E6: '',
      F6: '',

      A8: 'Wszystkich osób:',
      B8: '=ILE.NIEPUSTYCH(A2:A6)',
      A9: 'W poniedziałki:',
      B9: '=LICZ.JEŻELI(D2:D6; 1)',
      A10: '% w poniedziałki:',
      B10: '=LICZ.JEŻELI(D2:D6; 1)/ILE.NIEPUSTYCH(D2:D6)',
    },
  },
  {
    id: 'wolny-brudnopis',
    label: '4. Wolny brudnopis (wpisuj co chcesz)',
    shortLabel: '4. Brudnopis',
    description:
      'Czysty arkusz A1:H12. Wpisuj dowolne liczby, teksty i polskie formuły Excela — wszystko przelicza się na żywo!',
    defaultCell: 'A1',
    headerCells: [],
    subHeaderCells: [],
    percentCells: [],
    sampleFormulas: [
      { cell: 'A1', label: 'Wpisz 100', formula: '100' },
      { cell: 'A2', label: 'Wpisz 250', formula: '250' },
      { cell: 'A3', label: 'Suma A1:A2', formula: '=SUMA(A1:A2)' },
      { cell: 'B3', label: 'Sprawdź JEŻELI', formula: '=JEŻELI(A3>300; "Dużo"; "Mało")' },
    ],
    cells: {},
  },
];
