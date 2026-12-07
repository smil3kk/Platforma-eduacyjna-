import { Fragment } from 'react';

interface ExcelFormulaCodeProps {
  code: string;
}

type TokenKind = 'equals' | 'func' | 'string' | 'ref' | 'error' | 'sep' | 'plain';

interface HighlightSegment {
  kind: TokenKind;
  text: string;
}

const EXCEL_TOKEN_REGEX =
  /("(?:[^"\\]|\\.)*"|„[^”]*”|#(?:DZIEL\/0!|ARG!|NAZWA\?|N\/D!|ADR!|LICZBA!|ZERO!)|###+|\b(?:WYSZUKAJ\.PIONOWO|WYSZUKAJ\.POZIOMO|SUMA\.WARUNKÓW|SUMA\.JEŻELI|ŚREDNIA\.JEŻELI|LICZ\.WARUNKI|LICZ\.JEŻELI|ILE\.NIEPUSTYCH|ILE\.LICZB|JEŻELI\.BŁĄD|JEŻELI|DATA\.WARTOŚĆ|CZAS\.WARTOŚĆ|DATA\.RÓŻNICA|DZIEŃ\.TYG|PIERWIASTEK|ŚREDNIA|GODZINA|SEKUNDA|MIESIĄC|MINUTA|PRAWDA|FAŁSZ|TERAZ|ZAOKR|TEKST|DZIEŃ|DZIŚ|SUMA|ORAZ|DATA|CZAS|DUŻY|ROK|LUB|NIE|MIN|MAX|LN)(?=\s*\(|\b)|\$?[A-Z]{1,2}\$?\d{1,3}(?::\$?[A-Z]{1,2}\$?\d{1,3})?|[=;]|->|\|)/gi;

export function tokenizeExcelHighlight(code: string): HighlightSegment[] {
  const segments: HighlightSegment[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  EXCEL_TOKEN_REGEX.lastIndex = 0;

  while ((match = EXCEL_TOKEN_REGEX.exec(code)) !== null) {
    if (match.index > lastIndex) {
      segments.push({
        kind: 'plain',
        text: code.slice(lastIndex, match.index),
      });
    }

    const token = match[0];
    let kind: TokenKind = 'plain';

    if (token === '=') {
      kind = 'equals';
    } else if (token === ';' || token === '|' || token === '->') {
      kind = 'sep';
    } else if (token.startsWith('"') || token.startsWith('„')) {
      kind = 'string';
    } else if (token.startsWith('#')) {
      kind = 'error';
    } else if (/^\$?[A-Z]{1,2}\$?\d{1,3}(?::\$?[A-Z]{1,2}\$?\d{1,3})?$/i.test(token)) {
      kind = 'ref';
    } else {
      kind = 'func';
    }

    segments.push({ kind, text: token });
    lastIndex = EXCEL_TOKEN_REGEX.lastIndex;
  }

  if (lastIndex < code.length) {
    segments.push({ kind: 'plain', text: code.slice(lastIndex) });
  }

  return segments;
}

const KIND_CLASSES: Record<TokenKind, string> = {
  equals: 'font-bold text-[#30D158]',
  func: 'font-semibold text-[#5AC8FA]',
  string: 'text-[#FF9F0A]',
  ref: 'text-[#DA8FFF]',
  error: 'font-semibold text-[#FF6961]',
  sep: 'text-zinc-400',
  plain: 'text-[#F5F5F7]',
};

export function ExcelFormulaCode({ code }: ExcelFormulaCodeProps) {
  const segments = tokenizeExcelHighlight(code);

  return (
    <>
      {segments.map((seg, idx) => (
        <Fragment key={`${idx}-${seg.kind}`}>
          <span className={KIND_CLASSES[seg.kind]}>{seg.text}</span>
        </Fragment>
      ))}
    </>
  );
}

export default ExcelFormulaCode;
