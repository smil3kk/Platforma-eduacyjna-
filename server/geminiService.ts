import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import { PDFDocument } from 'pdf-lib';
import type {
  Difficulty,
  MathProblem,
  ProblemSolution,
  SourceDocument,
  Subtopic,
  Topic,
} from '../src/types/math.ts';
import { selectBalancedProblems } from '../src/utils/studyProgress.ts';

const GEMINI_MODEL = 'gemini-4-hydrogen';
const PDF_CHUNK_PAGES = 6;

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      'Brak skonfigurowanego klucza GEMINI_API_KEY po stronie serwera. Sprawdź ustawienia Secrets w AI Studio.',
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function withRetry<T>(fn: () => Promise<T>, maxAttempts = 2): Promise<T> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      const msg = err instanceof Error ? err.message : String(err);
      // Do not retry auth or bad request errors
      if (msg.includes('400') || msg.includes('403') || msg.includes('API_KEY')) {
        throw err;
      }
      if (attempt < maxAttempts) {
        await new Promise((resolve) => setTimeout(resolve, 1200 * attempt));
      }
    }
  }
  throw lastError;
}

interface RawExtractedChunk {
  summary?: string;
  unreadableWarnings?: string[];
  topics?: Array<{
    title: string;
    shortDescription: string;
    subtopics: Array<{
      title: string;
      theory: {
        oCoChodzi: string;
        wyjasnienieOdPodstaw: string[];
        wzory: Array<{
          label: string;
          latex: string;
          symbolsExplanation: string;
          whenToUse?: string;
          shortExample?: string;
        }>;
        przyklady: Array<{
          title: string;
          problem: string;
          steps: string[];
          isEducationalExample?: boolean;
          difficultyLevel?: 'podstawowy' | 'rozszerzony';
          howToRecognize?: string;
        }>;
        kiedyStosujemy: string[];
        coZapamietac: string[];
        protipy: string[];
        najczestszeBledy: string[];
      };
      problems: Array<{
        numberLabel: string;
        difficulty: string;
        statement: string;
        sourcePage?: string;
        hint?: string;
      }>;
    }>;
  }>;
}

const EXTRACT_MATERIAL_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    summary: {
      type: Type.STRING,
      description: 'Krótkie streszczenie po polsku, co znaleziono w tym fragmencie pliku.',
    },
    unreadableWarnings: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description:
        'Lista ostrzeżeń, jeśli jakiejkolwiek strony, tabeli, macierzy lub wzoru nie udało się pewnie odczytać. Pusta lista, jeśli wszystko było czytelne.',
    },
    topics: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          shortDescription: { type: Type.STRING },
          subtopics: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                theory: {
                  type: Type.OBJECT,
                  properties: {
                    oCoChodzi: { type: Type.STRING },
                    wyjasnienieOdPodstaw: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    wzory: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          label: { type: Type.STRING },
                          latex: { type: Type.STRING },
                          symbolsExplanation: { type: Type.STRING },
                          whenToUse: { type: Type.STRING },
                          shortExample: { type: Type.STRING },
                        },
                        required: [
                          'label',
                          'latex',
                          'symbolsExplanation',
                          'whenToUse',
                          'shortExample',
                        ],
                      },
                    },
                    przyklady: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          title: { type: Type.STRING },
                          problem: { type: Type.STRING },
                          steps: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING },
                          },
                          isEducationalExample: { type: Type.BOOLEAN },
                          difficultyLevel: {
                            type: Type.STRING,
                            description: 'Dokładnie jedno z: podstawowy, rozszerzony',
                          },
                          howToRecognize: { type: Type.STRING },
                        },
                        required: [
                          'title',
                          'problem',
                          'steps',
                          'isEducationalExample',
                          'difficultyLevel',
                          'howToRecognize',
                        ],
                      },
                    },
                    kiedyStosujemy: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    coZapamietac: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    protipy: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    najczestszeBledy: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                  },
                  required: [
                    'oCoChodzi',
                    'wyjasnienieOdPodstaw',
                    'wzory',
                    'przyklady',
                    'kiedyStosujemy',
                    'coZapamietac',
                    'protipy',
                    'najczestszeBledy',
                  ],
                },
                problems: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      numberLabel: { type: Type.STRING },
                      difficulty: {
                        type: Type.STRING,
                        description: 'Dokładnie jedno z: latwe, srednie, trudne',
                      },
                      statement: { type: Type.STRING },
                      sourcePage: { type: Type.STRING },
                      hint: { type: Type.STRING },
                    },
                    required: ['numberLabel', 'difficulty', 'statement'],
                  },
                },
              },
              required: ['title', 'theory', 'problems'],
            },
          },
        },
        required: ['title', 'shortDescription', 'subtopics'],
      },
    },
  },
  required: ['summary', 'unreadableWarnings', 'topics'],
};

const SOLUTION_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    krok1CoMowiZadanie: { type: Type.STRING },
    krok2CoWiemy: { type: Type.ARRAY, items: { type: Type.STRING } },
    krok3CoObliczyc: { type: Type.STRING },
    krok4JakZaczynamy: { type: Type.STRING },
    krok5Rozwiazanie: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          stepNumber: { type: Type.INTEGER },
          title: { type: Type.STRING },
          whatAndWhy: { type: Type.STRING },
          mathLatex: { type: Type.STRING },
          resultSummary: { type: Type.STRING },
        },
        required: ['stepNumber', 'title', 'whatAndWhy', 'resultSummary'],
      },
    },
    krok6OdpowiedzKoncowa: { type: Type.STRING },
    krok7PoChlopsku: { type: Type.STRING },
    krok8Protip: { type: Type.STRING },
  },
  required: [
    'krok1CoMowiZadanie',
    'krok2CoWiemy',
    'krok3CoObliczyc',
    'krok4JakZaczynamy',
    'krok5Rozwiazanie',
    'krok6OdpowiedzKoncowa',
    'krok7PoChlopsku',
    'krok8Protip',
  ],
};

function normalizeDifficulty(raw: string): Difficulty {
  const lower = raw.toLowerCase();
  if (lower.includes('trud')) return 'trudne';
  if (lower.includes('sred') || lower.includes('śred')) return 'srednie';
  return 'latwe';
}

function slugifyId(prefix: string, text: string): string {
  const clean = text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ł/g, 'l')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 36);
  const rand = Math.random().toString(36).slice(2, 7);
  return `${prefix}-${clean || 'item'}-${rand}`;
}

async function splitPdfIntoChunks(
  buffer: Buffer,
): Promise<{ totalPages: number; chunks: Array<{ startPage: number; endPage: number; base64: string }> }> {
  const srcDoc = await PDFDocument.load(buffer, { ignoreEncryption: true });
  const totalPages = srcDoc.getPageCount();

  if (totalPages === 0) {
    throw new Error('Przesłany plik PDF nie zawiera żadnych stron.');
  }

  if (totalPages <= PDF_CHUNK_PAGES) {
    return {
      totalPages,
      chunks: [
        {
          startPage: 1,
          endPage: totalPages,
          base64: buffer.toString('base64'),
        },
      ],
    };
  }

  const chunks: Array<{ startPage: number; endPage: number; base64: string }> = [];
  for (let start = 0; start < totalPages; start += PDF_CHUNK_PAGES) {
    const end = Math.min(start + PDF_CHUNK_PAGES, totalPages);
    const chunkDoc = await PDFDocument.create();
    const indices = Array.from({ length: end - start }, (_, i) => start + i);
    const copiedPages = await chunkDoc.copyPages(srcDoc, indices);
    copiedPages.forEach((p) => chunkDoc.addPage(p));
    const chunkBytes = await chunkDoc.save();
    chunks.push({
      startPage: start + 1,
      endPage: end,
      base64: Buffer.from(chunkBytes).toString('base64'),
    });
  }

  return { totalPages, chunks };
}

async function analyzeChunkWithGemini(
  ai: GoogleGenAI,
  params: {
    fileName: string;
    mimeType: string;
    base64: string;
    pageRangeLabel?: string;
  },
): Promise<RawExtractedChunk> {
  const systemInstruction = `Jesteś wybitnym polskim korepetytorem matematyki na poziomie rozszerzonym i akademickim.
Analizujesz wyłącznie RZECZYWISTĄ zawartość przesłanego dokumentu (PDF lub zdjęcia).

ZASADY BEZWZGLĘDNE:
1. NIE WYMYŚLAJ zadań ani tematów spoza dokumentu. Wszystkie zadania w polu "problems" muszą pochodzić dosłownie z przesłanego pliku!
2. Jeżeli czegoś nie możesz pewnie odczytać (rozmazane zdjęcie, ucięty wzór, nieczytelna liczba), NIE zgaduj — dodaj jasną informację do "unreadableWarnings".
3. Tłumacz teorię tak, jakbyś uczył osobę, która NIGDY wcześniej nie miała z tym styczności: wyjaśniaj dlaczego przenosimy liczbę na drugą stronę, dlaczego zmieniamy znak, dlaczego mnożymy lub dzielimy i skąd bierze się wynik.
4. W polu "przyklady" dla KAŻDEGO podpunktu przygotuj co najmniej 2 przykłady: bardzo prosty przykład pomocniczy (isEducationalExample: true, difficultyLevel: "podstawowy") oraz przykład nieco trudniejszy (difficultyLevel: "rozszerzony"), zawsze z polem "howToRecognize" wyjaśniającym, jak rozpoznać taki typ zadania. Przykłady pomocnicze wyraźnie oznaczaj isEducationalExample: true (NIGDY nie dodawaj ich do pola "problems"!).
5. Dla KAŻDEGO wzoru w "wzory" uzupełnij: nazwę (label), czysty LaTeX bez $ / \\[ (latex), wyjaśnienie symboli (symbolsExplanation), kiedy go stosujemy (whenToUse) oraz krótki konkretny przykład wykorzystania (shortExample).
6. Dla każdego podpunktu wybierz maksymalnie 10 różnorodnych zadań z dokumentu: 4 łatwe (latwe), 4 średnie (srednie), 2 trudne (trudne). Jeśli jest mniej zadań, weź wszystkie dostępne — nigdy nie wymyślaj brakujących.
7. ZAPIS MATEMATYCZNY (MathJax / LaTeX):
   - W tekście używaj $...$ dla wzorów w linii oraz \\[ ... \\] dla wzorów i macierzy w osobnym wierszu.
   - Macierze ZAWSZE zapisuj jako \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix} i pokazuj macierz początkową, operację, macierze pośrednie oraz macierz końcową!
   - Wyznaczniki ZAWSZE zapisuj jako \\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix}.
   - Ułamki ZAWSZE zapisuj jako \\frac{licznik}{mianownik}.
   - Układy równań jako \\begin{cases} ... \\end{cases}.`;

  const promptText = `Przeanalizuj dokładnie plik „${params.fileName}”${
    params.pageRangeLabel ? ` (${params.pageRangeLabel})` : ''
  }.
Odnajdź wszystkie tematy, podpunkty, definicje, wzory, przykłady oraz zadania znajdujące się w tym materiale (zwracając szczególną uwagę na macierze, wyznaczniki, tabele i równania).
Przy każdym zadaniu podaj numer strony w polu sourcePage (np. "str. 3"), jeśli jest widoczny lub możliwy do ustalenia z zakresu ${
    params.pageRangeLabel || 'dokumentu'
  }, oraz krótką wskazówkę startową w polu hint.`;

  const response = await withRetry(() =>
    ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: params.mimeType,
              data: params.base64,
            },
          },
          { text: promptText },
        ],
      },
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: EXTRACT_MATERIAL_SCHEMA,
        thinkingConfig: { thinkingLevel: ThinkingLevel.HIGH },
      },
    }),
  );

  const rawText = (response.text ?? '').trim();
  if (!rawText) {
    throw new Error(`Model nie zwrócił danych analizy dla pliku „${params.fileName}”.`);
  }
  return JSON.parse(rawText) as RawExtractedChunk;
}

export async function analyzeUploadedFile(file: {
  originalname: string;
  mimetype: string;
  buffer: Buffer;
}): Promise<{ document: SourceDocument; topics: Topic[] }> {
  const ai = getGeminiClient();
  const warnings: string[] = [];
  const summaries: string[] = [];
  const mergedTopicsMap = new Map<string, Topic>();
  let totalPages: number | undefined;

  if (file.mimetype === 'application/pdf' || file.originalname.toLowerCase().endsWith('.pdf')) {
    const split = await splitPdfIntoChunks(file.buffer);
    totalPages = split.totalPages;

    for (const chunk of split.chunks) {
      const pageRangeLabel = `strony PDF ${chunk.startPage}–${chunk.endPage} z ${totalPages}`;
      const chunkResult = await analyzeChunkWithGemini(ai, {
        fileName: file.originalname,
        mimeType: 'application/pdf',
        base64: chunk.base64,
        pageRangeLabel,
      });

      if (chunkResult.summary) summaries.push(chunkResult.summary);
      if (chunkResult.unreadableWarnings?.length) {
        warnings.push(...chunkResult.unreadableWarnings);
      }

      mergeRawTopicsIntoMap(mergedTopicsMap, chunkResult.topics ?? [], file.originalname, pageRangeLabel);
    }
  } else {
    const mimeType =
      file.mimetype === 'image/png' || file.originalname.toLowerCase().endsWith('.png')
        ? 'image/png'
        : 'image/jpeg';

    const chunkResult = await analyzeChunkWithGemini(ai, {
      fileName: file.originalname,
      mimeType,
      base64: file.buffer.toString('base64'),
    });

    if (chunkResult.summary) summaries.push(chunkResult.summary);
    if (chunkResult.unreadableWarnings?.length) {
      warnings.push(...chunkResult.unreadableWarnings);
    }
    mergeRawTopicsIntoMap(mergedTopicsMap, chunkResult.topics ?? [], file.originalname, 'zdjęcie');
  }

  const topics = Array.from(mergedTopicsMap.values()).map((topic, tIdx) => ({
    ...topic,
    order: tIdx + 1,
    subtopics: topic.subtopics.map((sub, sIdx) => ({
      ...sub,
      code: `${tIdx + 1}.${sIdx + 1}`,
      problems: selectBalancedProblems(sub.problems),
    })),
  }));

  if (topics.length === 0 && warnings.length === 0) {
    warnings.push(
      `Nie udało się odczytać konkretnych tematów ani zadań z pliku „${file.originalname}”. Upewnij się, że plik zawiera czytelny tekst lub wyraźne zdjęcie z matematyką.`,
    );
  }

  const document: SourceDocument = {
    id: slugifyId('doc', file.originalname),
    fileName: file.originalname,
    fileType: file.mimetype,
    pageCount: totalPages,
    addedAt: new Date().toISOString(),
    summary:
      summaries.join(' ') ||
      `Przeanalizowany materiał z pliku ${file.originalname}.`,
    warnings: warnings.length > 0 ? Array.from(new Set(warnings)) : undefined,
    isBuiltIn: false,
  };

  return { document, topics };
}

function mergeRawTopicsIntoMap(
  map: Map<string, Topic>,
  rawTopics: NonNullable<RawExtractedChunk['topics']>,
  fileName: string,
  fallbackPageLabel: string,
): void {
  for (const rawTopic of rawTopics) {
    const key = rawTopic.title.trim().toLowerCase();
    let topic = map.get(key);
    if (!topic) {
      topic = {
        id: slugifyId('topic', rawTopic.title),
        order: map.size + 1,
        title: rawTopic.title.trim(),
        shortDescription: rawTopic.shortDescription?.trim() || 'Materiał z przesłanych notatek.',
        subtopics: [],
      };
      map.set(key, topic);
    }

    for (const rawSub of rawTopic.subtopics ?? []) {
      const existingSub = topic.subtopics.find(
        (s) => s.title.trim().toLowerCase() === rawSub.title.trim().toLowerCase(),
      );

      const subId = existingSub?.id ?? slugifyId('sub', rawSub.title);
      const convertedProblems: MathProblem[] = (rawSub.problems ?? []).map((p, idx) => ({
        id: slugifyId('prob', `${p.numberLabel}-${idx}`),
        numberLabel: p.numberLabel || `Zadanie ${idx + 1}`,
        subtopicId: subId,
        subtopicTitle: rawSub.title.trim(),
        difficulty: normalizeDifficulty(p.difficulty || 'latwe'),
        statement: p.statement,
        sourceFile: fileName,
        sourcePage: p.sourcePage || fallbackPageLabel,
        hint: p.hint,
      }));

      if (existingSub) {
        existingSub.problems.push(...convertedProblems);
      } else {
        const newSub: Subtopic = {
          id: subId,
          code: '1.1',
          title: rawSub.title.trim(),
          sourceRefs: [`${fileName} (${fallbackPageLabel})`],
          theory: rawSub.theory,
          problems: convertedProblems,
        };
        topic.subtopics.push(newSub);
      }
    }
  }
}

export async function generateStepByStepSolution(
  problem: MathProblem,
  subtopicTitle: string,
): Promise<ProblemSolution> {
  const ai = getGeminiClient();

  const systemInstruction = `Jesteś prywatnym korepetytorem matematyki, który siedzi obok ucznia zaczynającego od absolutnego zera i tłumaczy mu zadanie rozszerzone / akademickie z niesamowitą dokładnością.

ZASADY BEZWZGLĘDNE:
1. NIE skracaj rozwiązania. NIE przeskakuj etapów. NIE zakładaj, że cokolwiek jest oczywiste! Przy każdym przekształceniu wyjaśnij: dlaczego przenosimy liczbę na drugą stronę, dlaczego zmieniamy znak, dlaczego mnożymy lub dzielimy, skąd bierze się konkretny wynik oraz dlaczego używamy właśnie tego wzoru.
2. W zadaniach z macierzami ZAWSZE pokazuj pełną ścieżkę: macierz początkowa -> dokładnie nazwana operacja (np. W₂ ← W₂ - 2W₁ lub wiersz × kolumna) -> każda macierz pośrednia -> dokładne obliczenia elementów -> macierz końcowa.
3. Sprawdź dwukrotnie wszystkie obliczenia arytmetyczne i znaki (minusy!). Poprawność matematyczna jest absolutnym priorytetem.
4. ZAPIS MATEMATYCZNY (MathJax / LaTeX):
   - Macierze ZAWSZE jako \\begin{bmatrix} ... \\end{bmatrix} (NIGDY jako ciąg liczb po przecinku!).
   - Wyznaczniki ZAWSZE jako \\begin{vmatrix} ... \\end{vmatrix}.
   - Macierze rozszerzone [A|I] jako \\left[\\begin{array}{ccc|ccc} ... \\end{array}\\right].
   - Ułamki ZAWSZE jako \\frac{a}{b}.
   - Ciągi równań jako \\begin{aligned} ... \\end{aligned}.
   - W polu "mathLatex" w krokach wpisz czysty LaTeX (bez zewnętrznych \\[, \\] ani $$).
   - W polach tekstowych używaj $...$ dla matematyki w linii oraz \\[ ... \\] dla dużych wzorów i macierzy.
5. Pisz po polsku, ciepło, jasno, „po ludzku” — krótkimi, przejrzystymi zdaniami z pogrubieniem najważniejszych pojęć (**...**).`;

  const prompt = `Rozwiąż krok po kroku poniższe zadanie z podpunktu „${subtopicTitle}” (źródło: ${problem.sourceFile}${
    problem.sourcePage ? `, ${problem.sourcePage}` : ''
  }):

${problem.numberLabel}:
${problem.statement}

Wypełnij dokładnie wszystkie 8 kroków (KROK 1 – Co mówi zadanie? aż do KROK 8 – PROTIP). W KROKU 5 (krok5Rozwiazanie) rozbij obliczenia na wszystkie kolejne, małe kroki z pełnym zapisem w LaTeX.`;

  const response = await withRetry(() =>
    ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: SOLUTION_SCHEMA,
        thinkingConfig: { thinkingLevel: ThinkingLevel.HIGH },
      },
    }),
  );

  const rawText = (response.text ?? '').trim();
  if (!rawText) {
    throw new Error('Nie udało się wygenerować rozwiązania dla tego zadania.');
  }
  return JSON.parse(rawText) as ProblemSolution;
}

export async function generateProblemHint(
  problem: MathProblem,
  subtopicTitle: string,
): Promise<string> {
  const ai = getGeminiClient();

  const response = await withRetry(() =>
    ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: `Podaj krótką, konkretną wskazówkę (2–3 zdania po polsku, z ewentualnym wzorem w $...$), od czego uczeń powinien zacząć poniższe zadanie z działu „${subtopicTitle}”. NIE podawaj gotowego wyniku końcowego!\n\n${problem.statement}`,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      },
    }),
  );

  const hint = (response.text ?? '').trim();
  if (!hint) {
    throw new Error('Nie udało się wygenerować wskazówki.');
  }
  return hint;
}
