export type Difficulty = 'latwe' | 'srednie' | 'trudne';

export type ActiveTab = 'teoria' | 'zadania';

export type TheorySubView = 'lekcja' | 'wzory' | 'slowniczek';

export interface SourceDocument {
  id: string;
  fileName: string;
  fileType: string;
  pageCount?: number;
  addedAt: string;
  summary: string;
  warnings?: string[];
  isBuiltIn?: boolean;
}

export interface FormulaItem {
  label: string;
  latex: string;
  symbolsExplanation: string;
  whenToUse?: string;
  shortExample?: string;
}

export interface WorkedExample {
  title: string;
  problem: string;
  steps: string[];
  /** Marks helper examples authored to teach the concept step-by-step (distinct from user source problems). */
  isEducationalExample?: boolean;
  difficultyLevel?: 'podstawowy' | 'rozszerzony';
  howToRecognize?: string;
}

export interface GlossaryTerm {
  id: string;
  term: string;
  category: string;
  simpleExplanation: string;
  miniExample?: string;
}

export interface TheorySection {
  oCoChodzi: string;
  wyjasnienieOdPodstaw: string[];
  wzory: FormulaItem[];
  przyklady: WorkedExample[];
  kiedyStosujemy: string[];
  coZapamietac: string[];
  protipy: string[];
  najczestszeBledy: string[];
}

export interface SolutionDetailStep {
  stepNumber: number;
  title: string;
  whatAndWhy: string;
  mathLatex?: string;
  resultSummary: string;
}

export interface ProblemSolution {
  krok1CoMowiZadanie: string;
  krok2CoWiemy: string[];
  krok3CoObliczyc: string;
  krok4JakZaczynamy: string;
  krok5Rozwiazanie: SolutionDetailStep[];
  krok6OdpowiedzKoncowa: string;
  krok7PoChlopsku: string;
  krok8Protip: string;
}

export interface MathProblem {
  id: string;
  numberLabel: string;
  subtopicId: string;
  subtopicTitle: string;
  difficulty: Difficulty;
  statement: string;
  sourceFile: string;
  sourcePage?: string;
  hint?: string;
  solution?: ProblemSolution;
}

export interface Subtopic {
  id: string;
  code: string;
  title: string;
  note?: string;
  sourceRefs: string[];
  theory: TheorySection;
  problems: MathProblem[];
}

export interface Topic {
  id: string;
  order: number;
  title: string;
  shortDescription: string;
  subtopics: Subtopic[];
}

export interface LearningStoreData {
  seedVersion?: number;
  documents: SourceDocument[];
  topics: Topic[];
  glossary?: GlossaryTerm[];
  updatedAt: string;
}

export type ThemeMode = 'light' | 'dark';

export type TextScaleLevel = 'sm' | 'md' | 'lg' | 'xl';

export interface StudyProgressState {
  masteredSubtopicIds: string[];
  completedProblemIds: string[];
  reviewSubtopicIds: string[];
  reviewProblemIds: string[];
  favoriteProblemIds: string[];
}
