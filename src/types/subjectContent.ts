import type { SubjectId } from './portal.ts';

export type ManagedSubjectId = Exclude<SubjectId, 'matematyka-1'>;

export type SubjectTabId =
  | 'sciagawka'
  | 'arkusz'
  | 'quiz'
  | 'zadania'
  | 'piaskownica'
  | 'symulator'
  | 'notatki';

export interface MiniCellGrid {
  caption?: string;
  columns: string[];
  rows: string[][];
}

export interface CheatSheetCard {
  id: string;
  title: string;
  whatIsIt: string;
  lifeAnalogy: string;
  simpleExample: string;
  formulaLabel: string;
  formulaOrSyntax: string;
  miniGrid?: MiniCellGrid;
  keywords: string[];
}

export interface CheatSheetSection {
  id: string;
  chapterNumber?: number;
  shortTitle?: string;
  title: string;
  subtitle: string;
  cards: CheatSheetCard[];
}

export interface QuizQuestion {
  id: string;
  topicTag: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface PracticeTable {
  caption: string;
  columns: string[];
  rows: string[][];
}

export interface PracticeExercise {
  id: string;
  chapterId?: string;
  numberLabel: string;
  title: string;
  difficulty: 'podstawowe' | 'srednie' | 'egzaminacyjne';
  task: string;
  table: PracticeTable;
  hint: string;
  stepByStep: string[];
  solutionFormula: string;
  solutionExplanation: string;
  keywords: string[];
}

export interface SubjectModuleData {
  subjectId: ManagedSubjectId;
  title: string;
  subtitle: string;
  accent: 'cyan' | 'emerald' | 'violet';
  cheatSheetSections: CheatSheetSection[];
  quizQuestions: QuizQuestion[];
  practiceExercises: PracticeExercise[];
}

export interface ExamEntry {
  id: string;
  subjectName: string;
  examDateIso: string;
}

export interface ExamCountdownInfo {
  label: string;
  days: number;
  hours: number;
  isPast: boolean;
  isUrgent: boolean;
}

export interface PortalSearchTarget {
  id: string;
  subjectId: SubjectId;
  subjectTitle: string;
  tab?: SubjectTabId;
  itemId?: string;
  title: string;
  subtitle: string;
  kindLabel: string;
  searchText: string;
}
