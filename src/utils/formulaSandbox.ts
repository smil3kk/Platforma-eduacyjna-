export interface SandboxCell {
  value: string;
  isHeader?: boolean;
  isSubHeader?: boolean;
  align?: 'left' | 'right' | 'center';
}

export interface SandboxChallenge {
  id: string;
  stepNumber: number;
  title: string;
  badge: string;
  targetCell: string;
  instruction: string;
  hint: string;
  exampleSolution: string;
  resultDisplay: string;
  successNote: string;
  requiredPolishFunctions: string[];
  requiredQuotedTexts?: string[];
  requiredLockedRef?: {
    unlockedPattern: RegExp;
    lockedExample: string;
  };
  acceptedNormalizedFormulas: string[];
}

export interface SandboxValidationResult {
  isValid: boolean;
  errorType?:
    | 'empty'
    | 'missing-equals'
    | 'english-function'
    | 'comma-separator'
    | 'parentheses'
    | 'missing-quotes'
    | 'missing-dollar'
    | 'wrong-logic';
  message: string;
  resultDisplay?: string;
}

export const SANDBOX_COLUMNS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'] as const;

export const SANDBOX_BASE_ROWS: readonly (readonly SandboxCell[])[] = [
  // Wiersz 1
  [
    { value: 'Imię', isHeader: true },
    { value: 'Oddział', isHeader: true },
    { value: 'Staż (lata)', isHeader: true, align: 'right' },
    { value: 'Sprzedaż (zł)', isHeader: true, align: 'right' },
    { value: 'Data zatr.', isHeader: true, align: 'center' },
    { value: 'Wynik / Premia', isHeader: true, align: 'center' },
    { value: '' },
    { value: 'Próg (lata)', isSubHeader: true, align: 'right' },
    { value: 'Dodatek', isSubHeader: true, align: 'right' },
  ],
  // Wiersz 2
  [
    { value: 'Sara' },
    { value: 'Kanada' },
    { value: '41', align: 'right' },
    { value: '16500', align: 'right' },
    { value: '2026-12-07', align: 'center' },
    { value: '', align: 'center' },
    { value: '' },
    { value: '0', align: 'right' },
    { value: '5%', align: 'right' },
  ],
  // Wiersz 3
  [
    { value: 'Sean' },
    { value: 'Australia' },
    { value: '38', align: 'right' },
    { value: '12000', align: 'right' },
    { value: '2026-12-09', align: 'center' },
    { value: '', align: 'center' },
    { value: '' },
    { value: '39', align: 'right' },
    { value: '10%', align: 'right' },
  ],
  // Wiersz 4
  [
    { value: 'Colleen' },
    { value: 'Kanada' },
    { value: '44', align: 'right' },
    { value: '18200', align: 'right' },
    { value: '2026-12-14', align: 'center' },
    { value: '', align: 'center' },
    { value: '' },
    { value: '43', align: 'right' },
    { value: '15%', align: 'right' },
  ],
  // Wiersz 5
  [
    { value: 'Teri' },
    { value: 'Australia' },
    { value: '40', align: 'right' },
    { value: '14800', align: 'right' },
    { value: '2026-12-11', align: 'center' },
    { value: '', align: 'center' },
    { value: '' },
    { value: 'Stawka:', isSubHeader: true, align: 'right' },
    { value: '10%', align: 'right' },
  ],
  // Wiersz 6
  [
    { value: 'Frank' },
    { value: 'Niemcy' },
    { value: '35', align: 'right' },
    { value: '9500', align: 'right' },
    { value: '2026-12-08', align: 'center' },
    { value: '', align: 'center' },
    { value: '' },
    { value: 'Oddział', isSubHeader: true },
    { value: 'Waluta', isSubHeader: true, align: 'center' },
  ],
  // Wiersz 7
  [
    { value: 'Podsumowanie:', isSubHeader: true },
    { value: '' },
    { value: '' },
    { value: '' },
    { value: '' },
    { value: '', align: 'center' },
    { value: '' },
    { value: 'Kanada' },
    { value: 'CAD', align: 'center' },
  ],
  // Wiersz 8
  [
    { value: '' },
    { value: '' },
    { value: '' },
    { value: '' },
    { value: '' },
    { value: '' },
    { value: '' },
    { value: 'Australia' },
    { value: 'AUD', align: 'center' },
  ],
];

const ENGLISH_TO_POLISH_MAP: readonly {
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
  { regex: /\bIF\s*\(/i, english: 'IF', polish: 'JEŻELI' },
  { regex: /\bAND\s*\(/i, english: 'AND', polish: 'ORAZ' },
  { regex: /\bOR\s*\(/i, english: 'OR', polish: 'LUB' },
  { regex: /\bNOT\s*\(/i, english: 'NOT', polish: 'NIE' },
  { regex: /\bWEEKDAY\s*\(/i, english: 'WEEKDAY', polish: 'DZIEŃ.TYG' },
  { regex: /\bTODAY\s*\(/i, english: 'TODAY', polish: 'DZIŚ' },
  { regex: /\bNOW\s*\(/i, english: 'NOW', polish: 'TERAZ' },
  { regex: /\bYEAR\s*\(/i, english: 'YEAR', polish: 'ROK' },
  { regex: /\bSUM\s*\(/i, english: 'SUM', polish: 'SUMA' },
  { regex: /\bFALSE\b/i, english: 'FALSE', polish: 'FAŁSZ' },
  { regex: /\bTRUE\b/i, english: 'TRUE', polish: 'PRAWDA' },
];

export const SANDBOX_CHALLENGES: readonly SandboxChallenge[] = [
  {
    id: 'sb-1',
    stepNumber: 1,
    title: 'Prosta decyzja z JEŻELI',
    badge: 'JEŻELI',
    targetCell: 'F2',
    instruction:
      'W komórce F2 sprawdź sprzedaż Sary (D2). Jeśli D2 jest większe lub równe 15000, wpisz "Premia", a w przeciwnym razie "Brak".',
    hint: 'Zacznij od =JEŻELI(, podaj warunek D2>=15000, średnik, "Premia", średnik, "Brak" i zamknij nawias.',
    exampleSolution: '=JEŻELI(D2>=15000; "Premia"; "Brak")',
    resultDisplay: 'Premia',
    successNote: 'Świetnie! Sara ma 16 500 zł (>= 15 000), więc Excel wpisał „Premia”.',
    requiredPolishFunctions: ['JEŻELI'],
    requiredQuotedTexts: ['Premia', 'Brak'],
    acceptedNormalizedFormulas: [
      '=JEŻELI(D2>=15000;"PREMIA";"BRAK")',
      '=JEŻELI(D2<15000;"BRAK";"PREMIA")',
    ],
  },
  {
    id: 'sb-2',
    stepNumber: 2,
    title: 'Blokowanie komórki pinezką ($)',
    badge: 'Pinezka $',
    targetCell: 'F2',
    instruction:
      'W komórce F2 policz premię Sary: pomnóż jej sprzedaż (D2) przez stawkę 10% z komórki I5 tak, żeby po przeciągnięciu w dół komórka I5 ani drgnęła.',
    hint: 'Zablokuj I5 znakami dolara ($I$5 albo I$5), a D2 zostaw bez dolarów: =D2*$I$5.',
    exampleSolution: '=D2*$I$5',
    resultDisplay: '1 650 zł',
    successNote: 'Brawo! Dzięki $I$5 możesz bezpiecznie przeciągnąć formułę na wszystkich pracowników.',
    requiredPolishFunctions: [],
    requiredLockedRef: {
      unlockedPattern: /(?<!\$)\bI5\b/i,
      lockedExample: '$I$5',
    },
    acceptedNormalizedFormulas: [
      '=D2*$I$5',
      '=$I$5*D2',
      '=D2*I$5',
      '=I$5*D2',
    ],
  },
  {
    id: 'sb-3',
    stepNumber: 3,
    title: 'Dwa warunki naraz: JEŻELI + ORAZ',
    badge: 'ORAZ',
    targetCell: 'F2',
    instruction:
      'W komórce F2 wpisz "Super", jeśli Sara ma staż co najmniej 40 lat (C2>=40) ORAZ sprzedaż powyżej 15000 (D2>15000). W innym razie wpisz "Zwykły".',
    hint: 'Wstaw ORAZ(C2>=40; D2>15000) jako pierwszy argument funkcji JEŻELI.',
    exampleSolution: '=JEŻELI(ORAZ(C2>=40; D2>15000); "Super"; "Zwykły")',
    resultDisplay: 'Super',
    successNote: 'Idealnie! Sara ma 41 lat stażu i 16 500 zł sprzedaży — oba warunki są prawdziwe.',
    requiredPolishFunctions: ['JEŻELI', 'ORAZ'],
    requiredQuotedTexts: ['Super', 'Zwykły'],
    acceptedNormalizedFormulas: [
      '=JEŻELI(ORAZ(C2>=40;D2>15000);"SUPER";"ZWYKŁY")',
      '=JEŻELI(ORAZ(D2>15000;C2>=40);"SUPER";"ZWYKŁY")',
    ],
  },
  {
    id: 'sb-4',
    stepNumber: 4,
    title: 'Wystarczy jeden warunek: JEŻELI + LUB',
    badge: 'LUB',
    targetCell: 'F3',
    instruction:
      'W komórce F3 sprawdź Seana (wiersz 3). Jeśli pracuje w oddziale "Kanada" (B3="Kanada") LUB ma sprzedaż co najmniej 15000 (D3>=15000), wpisz "Tak", inaczej "Nie".',
    hint: 'Użyj funkcji LUB(B3="Kanada"; D3>=15000) w środku JEŻELI. Pamiętaj o cudzysłowach wokół "Kanada", "Tak" i "Nie".',
    exampleSolution: '=JEŻELI(LUB(B3="Kanada"; D3>=15000); "Tak"; "Nie")',
    resultDisplay: 'Nie',
    successNote: 'Dokładnie! Sean jest w Australii i ma 12 000 zł — żaden warunek nie pasuje, więc wynik to „Nie”.',
    requiredPolishFunctions: ['JEŻELI', 'LUB'],
    requiredQuotedTexts: ['Kanada', 'Tak', 'Nie'],
    acceptedNormalizedFormulas: [
      '=JEŻELI(LUB(B3="KANADA";D3>=15000);"TAK";"NIE")',
      '=JEŻELI(LUB(D3>=15000;B3="KANADA");"TAK";"NIE")',
    ],
  },
  {
    id: 'sb-5',
    stepNumber: 5,
    title: 'Liczenie osób w oddziale (LICZ.JEŻELI)',
    badge: 'LICZ.JEŻELI',
    targetCell: 'F7',
    instruction:
      'W komórce podsumowania F7 policz, ile osób z listy (zakres B2:B6) pracuje w oddziale "Kanada".',
    hint: 'Wpisz =LICZ.JEŻELI(, potem zakres oddziałów B2:B6, średnik i "Kanada".',
    exampleSolution: '=LICZ.JEŻELI(B2:B6; "Kanada")',
    resultDisplay: '2 osoby',
    successNote: 'Zgadza się! W Kanadzie pracują 2 osoby: Sara i Colleen.',
    requiredPolishFunctions: ['LICZ.JEŻELI'],
    requiredQuotedTexts: ['Kanada'],
    acceptedNormalizedFormulas: ['=LICZ.JEŻELI(B2:B6;"KANADA")'],
  },
  {
    id: 'sb-6',
    stepNumber: 6,
    title: 'Liczenie po progu liczbowym (LICZ.JEŻELI)',
    badge: 'LICZ.JEŻELI',
    targetCell: 'F7',
    instruction:
      'W komórce F7 policz, ile osób (zakres stażu C2:C6) ma staż pracy co najmniej 40 lat (warunek ">=40").',
    hint: 'Warunek z operatorem porównania ">=40" w funkcji LICZ.JEŻELI ZAWSZE zamykamy w cudzysłowie!',
    exampleSolution: '=LICZ.JEŻELI(C2:C6; ">=40")',
    resultDisplay: '3 osoby',
    successNote: 'Super! Co najmniej 40 lat stażu mają 3 osoby: Sara (41), Colleen (44) i Teri (40).',
    requiredPolishFunctions: ['LICZ.JEŻELI'],
    requiredQuotedTexts: ['>=40'],
    acceptedNormalizedFormulas: ['=LICZ.JEŻELI(C2:C6;">=40")'],
  },
  {
    id: 'sb-7',
    stepNumber: 7,
    title: 'Sumowanie sprzedaży dla oddziału (SUMA.JEŻELI)',
    badge: 'SUMA.JEŻELI',
    targetCell: 'F7',
    instruction:
      'W komórce F7 zsumuj sprzedaż (D2:D6) wyłącznie dla pracowników z oddziału "Australia" (zakres B2:B6).',
    hint: 'Kolejność w SUMA.JEŻELI: 1. zakres oddziałów (B2:B6), 2. kryterium ("Australia"), 3. zakres do sumowania (D2:D6).',
    exampleSolution: '=SUMA.JEŻELI(B2:B6; "Australia"; D2:D6)',
    resultDisplay: '26 800 zł',
    successNote: 'Świetnie! Sean (12 000) + Teri (14 800) = 26 800 zł łącznej sprzedaży w Australii.',
    requiredPolishFunctions: ['SUMA.JEŻELI'],
    requiredQuotedTexts: ['Australia'],
    acceptedNormalizedFormulas: ['=SUMA.JEŻELI(B2:B6;"AUSTRALIA";D2:D6)'],
  },
  {
    id: 'sb-8',
    stepNumber: 8,
    title: 'WYSZUKAJ.PIONOWO z FAŁSZ (dokładna waluta + $)',
    badge: 'WYSZUKAJ.PIONOWO',
    targetCell: 'F2',
    instruction:
      'W komórce F2 pobierz walutę dla oddziału Sary (B2) z małej tabeli oddziałów H7:I8 (2. kolumna). Zablokuj tabelę dolarami ($H$7:$I$8) i użyj dokładnego dopasowania (FAŁSZ).',
    hint: 'Składnia: =WYSZUKAJ.PIONOWO(B2; $H$7:$I$8; 2; FAŁSZ). Zamiast FAŁSZ możesz też wpisać 0.',
    exampleSolution: '=WYSZUKAJ.PIONOWO(B2; $H$7:$I$8; 2; FAŁSZ)',
    resultDisplay: 'CAD',
    successNote: 'Mistrzostwo! Excel znalazł „Kanada” w tabeli H7:I8 i pobrał walutę CAD.',
    requiredPolishFunctions: ['WYSZUKAJ.PIONOWO'],
    requiredLockedRef: {
      unlockedPattern: /(?<!\$)H7:I8|(?<!\$)H7:\$I\$8|\$H\$7:(?!\$)I8/i,
      lockedExample: '$H$7:$I$8',
    },
    acceptedNormalizedFormulas: [
      '=WYSZUKAJ.PIONOWO(B2;$H$7:$I$8;2;FAŁSZ)',
      '=WYSZUKAJ.PIONOWO(B2;$H$7:$I$8;2;0)',
    ],
  },
  {
    id: 'sb-9',
    stepNumber: 9,
    title: 'WYSZUKAJ.PIONOWO z PRAWDA (progi dodatku + $)',
    badge: 'Progi PRAWDA',
    targetCell: 'F2',
    instruction:
      'W komórce F2 dobierz procent dodatku dla stażu Sary (C2 = 41 lat) z posortowanej rosnąco tabeli progów H2:I4 (2. kolumna). Zablokuj tabelę jako $H$2:$I$4 i użyj trybu PRAWDA.',
    hint: 'Tabela H2:I4 jest posortowana rosnąco (0; 39; 43), więc wpisz =WYSZUKAJ.PIONOWO(C2; $H$2:$I$4; 2; PRAWDA).',
    exampleSolution: '=WYSZUKAJ.PIONOWO(C2; $H$2:$I$4; 2; PRAWDA)',
    resultDisplay: '10%',
    successNote: 'Rewelacja! Dla 41 lat Excel zatrzymał się na progu 39 i dobrał 10% dodatku.',
    requiredPolishFunctions: ['WYSZUKAJ.PIONOWO'],
    requiredLockedRef: {
      unlockedPattern: /(?<!\$)H2:I4|(?<!\$)H2:\$I\$4|\$H\$2:(?!\$)I4/i,
      lockedExample: '$H$2:$I$4',
    },
    acceptedNormalizedFormulas: [
      '=WYSZUKAJ.PIONOWO(C2;$H$2:$I$4;2;PRAWDA)',
      '=WYSZUKAJ.PIONOWO(C2;$H$2:$I$4;2;1)',
      '=WYSZUKAJ.PIONOWO(C2;$H$2:$I$4;2)',
    ],
  },
  {
    id: 'sb-10',
    stepNumber: 10,
    title: 'Sprawdzenie poniedziałku (DZIEŃ.TYG)',
    badge: 'DZIEŃ.TYG',
    targetCell: 'F2',
    instruction:
      'W komórce F2 sprawdź numer dnia tygodnia dla daty zatrudnienia Sary (E2) w polskim systemie, gdzie poniedziałek ma numer 1 (metoda 2).',
    hint: 'Użyj funkcji DZIEŃ.TYG(E2; 2) — dwójka na końcu sprawia, że poniedziałek = 1, a niedziela = 7.',
    exampleSolution: '=DZIEŃ.TYG(E2; 2)',
    resultDisplay: '1 (poniedziałek)',
    successNote: 'Gratulacje! Ukończyłeś wszystkie 10 wyzwań w Piaskownicy formuł!',
    requiredPolishFunctions: ['DZIEŃ.TYG'],
    acceptedNormalizedFormulas: ['=DZIEŃ.TYG(E2;2)'],
  },
];

function normalizeFormula(input: string): string {
  // Usuń spacje poza cudzysłowami i zamień na wielkie litery
  let out = '';
  let inQuotes = false;
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (ch === '"' || ch === '„' || ch === '”') {
      inQuotes = !inQuotes;
      out += '"';
      continue;
    }
    if (!inQuotes && /\s/.test(ch)) {
      continue;
    }
    out += ch.toUpperCase();
  }
  return out;
}

function hasArgumentCommaOutsideQuotes(input: string): boolean {
  let inQuotes = false;
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (ch === '"' || ch === '„' || ch === '”') {
      inQuotes = !inQuotes;
      continue;
    }
    if (!inQuotes && ch === ',') {
      const prev = input[i - 1] ?? '';
      const next = input[i + 1] ?? '';
      // Przecinek dziesiętny typu 0,1 lub 365,25 ma cyfrę po obu stronach
      const isDecimalComma = /\d/.test(prev) && /\d/.test(next);
      if (!isDecimalComma) {
        return true;
      }
    }
  }
  return false;
}

function countParenthesesOutsideQuotes(input: string): { open: number; close: number } {
  let open = 0;
  let close = 0;
  let inQuotes = false;
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (ch === '"' || ch === '„' || ch === '”') {
      inQuotes = !inQuotes;
      continue;
    }
    if (!inQuotes) {
      if (ch === '(') open++;
      if (ch === ')') close++;
    }
  }
  return { open, close };
}

export function validateSandboxFormula(
  rawInput: string,
  challenge: SandboxChallenge,
): SandboxValidationResult {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return {
      isValid: false,
      errorType: 'empty',
      message: 'Wpisz najpierw formułę w pasku fx, a potem kliknij „Sprawdź formułę”.',
    };
  }

  // 1. Brak znaku = na początku
  if (!trimmed.startsWith('=')) {
    return {
      isValid: false,
      errorType: 'missing-equals',
      message: 'Każda formuła w Excelu musi zaczynać się od znaku równości (=).',
    };
  }

  // 2. Angielska nazwa funkcji lub TRUE/FALSE
  for (const entry of ENGLISH_TO_POLISH_MAP) {
    if (entry.regex.test(trimmed)) {
      return {
        isValid: false,
        errorType: 'english-function',
        message: `W polskim Excelu używamy ${entry.polish} zamiast ${entry.english}.`,
      };
    }
  }

  // 3. Przecinek zamiast średnika
  if (hasArgumentCommaOutsideQuotes(trimmed)) {
    return {
      isValid: false,
      errorType: 'comma-separator',
      message: 'W polskim Excelu części formuły oddzielamy średnikiem (;), nie przecinkiem.',
    };
  }

  // 4. Niezamknięte nawiasy
  const parens = countParenthesesOutsideQuotes(trimmed);
  if (parens.open !== parens.close) {
    return {
      isValid: false,
      errorType: 'parentheses',
      message: `Sprawdź nawiasy: otwarto ${parens.open}, a zamknięto ${parens.close}. Każdy nawias ( musi mieć swój zamykający ).`,
    };
  }

  const normalized = normalizeFormula(trimmed);

  // 5. Brak cudzysłowów wokół wymaganego tekstu
  if (challenge.requiredQuotedTexts && challenge.requiredQuotedTexts.length > 0) {
    for (const textToken of challenge.requiredQuotedTexts) {
      const upperToken = textToken.toUpperCase();
      const quoted = `"${upperToken}"`;
      if (!normalized.includes(quoted)) {
        const barePattern = new RegExp(
          `[;(]${upperToken.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[;)]`,
        );
        if (barePattern.test(normalized)) {
          return {
            isValid: false,
            errorType: 'missing-quotes',
            message: `Tekst w formule (np. ${textToken}) musi być zamknięty w cudzysłowach: "${textToken}".`,
          };
        }
      }
    }
  }

  // 6. Brak znaku $ przy wymaganym zablokowanym zakresie/komórce
  if (challenge.requiredLockedRef) {
    if (challenge.requiredLockedRef.unlockedPattern.test(normalized)) {
      return {
        isValid: false,
        errorType: 'missing-dollar',
        message: `Zablokuj komórkę/zakres znakami dolara ($) — użyj ${challenge.requiredLockedRef.lockedExample}, inaczej przesunie się przy przeciąganiu w dół!`,
      };
    }
  }

  // 7. Sprawdź, czy użyto wymaganych polskich funkcji
  for (const fnName of challenge.requiredPolishFunctions) {
    if (!normalized.includes(`${fnName.toUpperCase()}(`)) {
      return {
        isValid: false,
        errorType: 'wrong-logic',
        message: `W tym zadaniu potrzebujesz funkcji ${fnName}(...). Zerknij na podpowiedź, jeśli chcesz mały trop.`,
      };
    }
  }

  // 8. Dopasowanie do akceptowanych poprawnych formuł
  if (challenge.acceptedNormalizedFormulas.includes(normalized)) {
    return {
      isValid: true,
      message: challenge.successNote,
      resultDisplay: challenge.resultDisplay,
    };
  }

  return {
    isValid: false,
    errorType: 'wrong-logic',
    message: `Prawie dobrze! Sprawdź dokładnie adresy komórek, warunek i kolejność argumentów dla komórki ${challenge.targetCell}.`,
  };
}
