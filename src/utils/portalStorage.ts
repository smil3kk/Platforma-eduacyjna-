import type { StudyProgressState } from '../types/math.ts';
import type { SubjectId } from '../types/portal.ts';
import type {
  ExamCountdownInfo,
  ExamEntry,
  ManagedSubjectId,
  PortalSearchTarget,
  SubjectModuleData,
} from '../types/subjectContent.ts';
import { PROGRESS_STORAGE_KEY, normalizePolish } from './studyProgress.ts';

export const PORTAL_MASTERY_STORAGE_KEY = 'portal_studiow_mastery_v1';
export const PORTAL_EXAMS_STORAGE_KEY = 'portal_studiow_exams_v1';
export const PORTAL_NOTES_STORAGE_PREFIX = 'portal_studiow_notes_v1_';
export const PORTAL_WRONG_QUESTIONS_STORAGE_KEY = 'portal_studiow_wrong_questions_v1';
export const PORTAL_SANDBOX_SOLVED_STORAGE_KEY = 'portal_studiow_sandbox_solved_v1';

export type SubjectMasteryMap = Record<string, string[]>;

export function loadSubjectMastery(): SubjectMasteryMap {
  try {
    const raw = window.localStorage.getItem(PORTAL_MASTERY_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return {};
    const result: SubjectMasteryMap = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (Array.isArray(value)) {
        result[key] = value.filter((item): item is string => typeof item === 'string');
      }
    }
    return result;
  } catch {
    return {};
  }
}

export function saveSubjectMastery(map: SubjectMasteryMap): void {
  try {
    window.localStorage.setItem(PORTAL_MASTERY_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignoruj ograniczenia localStorage
  }
}

export function toggleMasteryItem(
  map: SubjectMasteryMap,
  subjectId: string,
  itemId: string,
): SubjectMasteryMap {
  const current = map[subjectId] ?? [];
  const next = current.includes(itemId)
    ? current.filter((id) => id !== itemId)
    : [...current, itemId];
  return {
    ...map,
    [subjectId]: next,
  };
}

export function getModuleTrackableIds(moduleData: SubjectModuleData): string[] {
  const cardIds = moduleData.cheatSheetSections.flatMap((section) =>
    section.cards.map((card) => card.id),
  );
  const exerciseIds = moduleData.practiceExercises.map((exercise) => exercise.id);
  return [...cardIds, ...exerciseIds];
}

export function calculateMasteryStats(
  masteredIds: readonly string[],
  validIds: readonly string[],
): { mastered: number; total: number; percent: number } {
  const total = validIds.length;
  if (total === 0) return { mastered: 0, total: 0, percent: 0 };
  const validSet = new Set(validIds);
  const mastered = new Set(masteredIds.filter((id) => validSet.has(id))).size;
  return {
    mastered,
    total,
    percent: Math.round((mastered / total) * 100),
  };
}

export function loadExamEntries(): ExamEntry[] {
  try {
    const raw = window.localStorage.getItem(PORTAL_EXAMS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (entry): entry is ExamEntry =>
          Boolean(entry) &&
          typeof entry === 'object' &&
          typeof (entry as ExamEntry).id === 'string' &&
          typeof (entry as ExamEntry).subjectName === 'string' &&
          typeof (entry as ExamEntry).examDateIso === 'string',
      )
      .sort(
        (a, b) =>
          new Date(a.examDateIso).getTime() - new Date(b.examDateIso).getTime(),
      );
  } catch {
    return [];
  }
}

export function saveExamEntries(entries: ExamEntry[]): void {
  try {
    window.localStorage.setItem(PORTAL_EXAMS_STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // Ignoruj ograniczenia localStorage
  }
}

function pluralizeDaysPl(days: number): string {
  if (days === 1) return 'dzień';
  return 'dni';
}

export function formatExamCountdown(
  examDateIso: string,
  nowMs: number = Date.now(),
): ExamCountdownInfo {
  const targetMs = new Date(examDateIso).getTime();
  if (Number.isNaN(targetMs)) {
    return {
      label: 'Nieprawidłowa data',
      days: 0,
      hours: 0,
      isPast: true,
      isUrgent: false,
    };
  }

  const diffMs = targetMs - nowMs;
  if (diffMs <= 0) {
    return {
      label: 'Termin minął',
      days: 0,
      hours: 0,
      isPast: true,
      isUrgent: false,
    };
  }

  const totalHours = Math.floor(diffMs / (1000 * 60 * 60));
  const days = Math.floor(totalHours / 24);
  const hours = totalHours % 24;

  if (days === 0 && hours === 0) {
    return {
      label: 'Za mniej niż 1 godz.',
      days: 0,
      hours: 0,
      isPast: false,
      isUrgent: true,
    };
  }

  if (days === 0) {
    return {
      label: `Dziś · za ${hours} godz.`,
      days: 0,
      hours,
      isPast: false,
      isUrgent: true,
    };
  }

  return {
    label: `Za ${days} ${pluralizeDaysPl(days)}, ${hours} godz.`,
    days,
    hours,
    isPast: false,
    isUrgent: days <= 3,
  };
}

export function getNotesStorageKey(subjectId: ManagedSubjectId): string {
  return `${PORTAL_NOTES_STORAGE_PREFIX}${subjectId}`;
}

export function loadSubjectNotes(subjectId: ManagedSubjectId): string {
  try {
    return window.localStorage.getItem(getNotesStorageKey(subjectId)) ?? '';
  } catch {
    return '';
  }
}

export function saveSubjectNotes(subjectId: ManagedSubjectId, value: string): void {
  try {
    window.localStorage.setItem(getNotesStorageKey(subjectId), value);
  } catch {
    // Ignoruj ograniczenia localStorage
  }
}

export function loadWrongQuestionIds(): string[] {
  try {
    const raw = window.localStorage.getItem(PORTAL_WRONG_QUESTIONS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return Array.from(
      new Set(parsed.filter((item): item is string => typeof item === 'string')),
    );
  } catch {
    return [];
  }
}

export function saveWrongQuestionIds(ids: readonly string[]): void {
  try {
    window.localStorage.setItem(
      PORTAL_WRONG_QUESTIONS_STORAGE_KEY,
      JSON.stringify(Array.from(new Set(ids))),
    );
  } catch {
    // Ignoruj ograniczenia localStorage
  }
}

export function addWrongQuestionIds(
  current: readonly string[],
  incoming: readonly string[],
): string[] {
  return Array.from(new Set([...current, ...incoming]));
}

export function removeWrongQuestionId(
  current: readonly string[],
  questionId: string,
): string[] {
  return current.filter((id) => id !== questionId);
}

export function loadSandboxSolvedIds(): string[] {
  try {
    const raw = window.localStorage.getItem(PORTAL_SANDBOX_SOLVED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return Array.from(
      new Set(parsed.filter((item): item is string => typeof item === 'string')),
    );
  } catch {
    return [];
  }
}

export function saveSandboxSolvedIds(ids: readonly string[]): void {
  try {
    window.localStorage.setItem(
      PORTAL_SANDBOX_SOLVED_STORAGE_KEY,
      JSON.stringify(Array.from(new Set(ids))),
    );
  } catch {
    // Ignoruj ograniczenia localStorage
  }
}

export interface StudentGradeInfo {
  grade: '2.0' | '3.0' | '3.5' | '4.0' | '4.5' | '5.0';
  label: string;
  passed: boolean;
}

export function calculateStudentGrade(percent: number): StudentGradeInfo {
  if (percent >= 90) return { grade: '5.0', label: 'Bardzo dobry', passed: true };
  if (percent >= 80) return { grade: '4.5', label: 'Dobry plus', passed: true };
  if (percent >= 70) return { grade: '4.0', label: 'Dobry', passed: true };
  if (percent >= 60) return { grade: '3.5', label: 'Dostateczny plus', passed: true };
  if (percent >= 50) return { grade: '3.0', label: 'Dostateczny', passed: true };
  return { grade: '2.0', label: 'Niezaliczone', passed: false };
}

export function buildSearchTargetsFromModules(
  modules: readonly SubjectModuleData[],
  mathKeywords: readonly { id: string; title: string; subtitle: string }[],
): PortalSearchTarget[] {
  const targets: PortalSearchTarget[] = [];

  for (const item of mathKeywords) {
    targets.push({
      id: `math-${item.id}`,
      subjectId: 'matematyka-1',
      subjectTitle: 'Matematyka I',
      title: item.title,
      subtitle: item.subtitle,
      kindLabel: 'Temat',
      searchText: normalizePolish(`Matematyka I ${item.title} ${item.subtitle}`),
    });
  }

  for (const mod of modules) {
    for (const section of mod.cheatSheetSections) {
      for (const card of section.cards) {
        targets.push({
          id: card.id,
          subjectId: mod.subjectId,
          subjectTitle: mod.title,
          tab: 'sciagawka',
          itemId: card.id,
          title: card.title,
          subtitle: `${section.title} · ${card.formulaOrSyntax}`,
          kindLabel: 'Ściągawka',
          searchText: normalizePolish(
            `${mod.title} ${section.title} ${card.title} ${card.whatIsIt} ${card.formulaOrSyntax} ${card.keywords.join(' ')}`,
          ),
        });
      }
    }

    for (const ex of mod.practiceExercises) {
      targets.push({
        id: ex.id,
        subjectId: mod.subjectId,
        subjectTitle: mod.title,
        tab: 'zadania',
        itemId: ex.id,
        title: `${ex.numberLabel}: ${ex.title}`,
        subtitle: ex.task,
        kindLabel: 'Zadanie',
        searchText: normalizePolish(
          `${mod.title} ${ex.title} ${ex.task} ${ex.solutionFormula} ${ex.keywords.join(' ')}`,
        ),
      });
    }

    for (const q of mod.quizQuestions) {
      targets.push({
        id: q.id,
        subjectId: mod.subjectId,
        subjectTitle: mod.title,
        tab: 'quiz',
        itemId: q.id,
        title: q.question,
        subtitle: `Quiz Moodle · ${q.topicTag}`,
        kindLabel: 'Quiz',
        searchText: normalizePolish(
          `${mod.title} quiz moodle ${q.topicTag} ${q.question} ${q.explanation}`,
        ),
      });
    }
  }

  return targets;
}

export function searchPortalTargets(
  targets: readonly PortalSearchTarget[],
  query: string,
  limit = 10,
): PortalSearchTarget[] {
  const normalized = normalizePolish(query);
  if (!normalized) return [];
  const words = normalized.split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];

  const matches: PortalSearchTarget[] = [];
  for (const target of targets) {
    if (words.every((word) => target.searchText.includes(word))) {
      matches.push(target);
      if (matches.length >= limit) break;
    }
  }
  return matches;
}

export function getMatchingSubjectIds(
  targets: readonly PortalSearchTarget[],
  query: string,
): Set<SubjectId> {
  const normalized = normalizePolish(query);
  if (!normalized) return new Set();
  const words = normalized.split(/\s+/).filter(Boolean);
  const matched = new Set<SubjectId>();

  for (const target of targets) {
    if (words.every((word) => target.searchText.includes(word))) {
      matched.add(target.subjectId);
    }
  }
  return matched;
}

const MANAGED_SUBJECT_IDS: readonly ManagedSubjectId[] = [
  'informatyka-ekonomiczna',
  'matematyka-finansowa',
  'technologie-informacyjne',
] as const;

export interface PortalBackupData {
  version: 1;
  exportedAt: string;
  masteryMap: SubjectMasteryMap;
  exams: ExamEntry[];
  notes: Record<ManagedSubjectId, string>;
  wrongQuestionIds?: string[];
  sandboxSolvedIds?: string[];
  mathProgress?: StudyProgressState;
}

export type PortalBackupParseResult =
  | { ok: true; data: PortalBackupData }
  | { ok: false; error: string };

function readMathProgressForBackup(): StudyProgressState | undefined {
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return undefined;
    const parsed = JSON.parse(raw) as Partial<StudyProgressState>;
    return {
      masteredSubtopicIds: Array.isArray(parsed.masteredSubtopicIds)
        ? parsed.masteredSubtopicIds.filter((x): x is string => typeof x === 'string')
        : [],
      completedProblemIds: Array.isArray(parsed.completedProblemIds)
        ? parsed.completedProblemIds.filter((x): x is string => typeof x === 'string')
        : [],
      reviewSubtopicIds: Array.isArray(parsed.reviewSubtopicIds)
        ? parsed.reviewSubtopicIds.filter((x): x is string => typeof x === 'string')
        : [],
      reviewProblemIds: Array.isArray(parsed.reviewProblemIds)
        ? parsed.reviewProblemIds.filter((x): x is string => typeof x === 'string')
        : [],
      favoriteProblemIds: Array.isArray(parsed.favoriteProblemIds)
        ? parsed.favoriteProblemIds.filter((x): x is string => typeof x === 'string')
        : [],
    };
  } catch {
    return undefined;
  }
}

export function buildPortalBackupData(): PortalBackupData {
  const notes: Record<ManagedSubjectId, string> = {
    'informatyka-ekonomiczna': loadSubjectNotes('informatyka-ekonomiczna'),
    'matematyka-finansowa': loadSubjectNotes('matematyka-finansowa'),
    'technologie-informacyjne': loadSubjectNotes('technologie-informacyjne'),
  };

  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    masteryMap: loadSubjectMastery(),
    exams: loadExamEntries(),
    notes,
    wrongQuestionIds: loadWrongQuestionIds(),
    sandboxSolvedIds: loadSandboxSolvedIds(),
    mathProgress: readMathProgressForBackup(),
  };
}

export function parsePortalBackupJson(rawText: string): PortalBackupParseResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return {
      ok: false,
      error: 'Wybrany plik nie jest poprawnym plikiem JSON.',
    };
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return {
      ok: false,
      error: 'Plik kopii zapasowej ma nieprawidłową strukturę.',
    };
  }

  const obj = parsed as Record<string, unknown>;
  const hasAnyKnownField =
    'masteryMap' in obj ||
    'exams' in obj ||
    'notes' in obj ||
    'wrongQuestionIds' in obj ||
    'sandboxSolvedIds' in obj ||
    'mathProgress' in obj;

  if (!hasAnyKnownField) {
    return {
      ok: false,
      error: 'Plik nie zawiera zapisanych danych z Portalu Studiów.',
    };
  }

  const masteryMap: SubjectMasteryMap = {};
  if (obj.masteryMap && typeof obj.masteryMap === 'object' && !Array.isArray(obj.masteryMap)) {
    for (const [key, val] of Object.entries(obj.masteryMap as Record<string, unknown>)) {
      if (Array.isArray(val)) {
        masteryMap[key] = val.filter((item): item is string => typeof item === 'string');
      }
    }
  }

  const exams: ExamEntry[] = [];
  if (Array.isArray(obj.exams)) {
    for (const item of obj.exams) {
      if (
        item &&
        typeof item === 'object' &&
        typeof (item as ExamEntry).id === 'string' &&
        typeof (item as ExamEntry).subjectName === 'string' &&
        typeof (item as ExamEntry).examDateIso === 'string'
      ) {
        exams.push({
          id: (item as ExamEntry).id,
          subjectName: (item as ExamEntry).subjectName,
          examDateIso: (item as ExamEntry).examDateIso,
        });
      }
    }
  }

  const notes: Record<ManagedSubjectId, string> = {
    'informatyka-ekonomiczna': '',
    'matematyka-finansowa': '',
    'technologie-informacyjne': '',
  };
  if (obj.notes && typeof obj.notes === 'object' && !Array.isArray(obj.notes)) {
    const rawNotes = obj.notes as Record<string, unknown>;
    for (const id of MANAGED_SUBJECT_IDS) {
      if (typeof rawNotes[id] === 'string') {
        notes[id] = rawNotes[id] as string;
      }
    }
  }

  let mathProgress: StudyProgressState | undefined;
  if (obj.mathProgress && typeof obj.mathProgress === 'object' && !Array.isArray(obj.mathProgress)) {
    const mp = obj.mathProgress as Partial<StudyProgressState>;
    mathProgress = {
      masteredSubtopicIds: Array.isArray(mp.masteredSubtopicIds)
        ? mp.masteredSubtopicIds.filter((x): x is string => typeof x === 'string')
        : [],
      completedProblemIds: Array.isArray(mp.completedProblemIds)
        ? mp.completedProblemIds.filter((x): x is string => typeof x === 'string')
        : [],
      reviewSubtopicIds: Array.isArray(mp.reviewSubtopicIds)
        ? mp.reviewSubtopicIds.filter((x): x is string => typeof x === 'string')
        : [],
      reviewProblemIds: Array.isArray(mp.reviewProblemIds)
        ? mp.reviewProblemIds.filter((x): x is string => typeof x === 'string')
        : [],
      favoriteProblemIds: Array.isArray(mp.favoriteProblemIds)
        ? mp.favoriteProblemIds.filter((x): x is string => typeof x === 'string')
        : [],
    };
  }

  const wrongQuestionIds = Array.isArray(obj.wrongQuestionIds)
    ? Array.from(
        new Set(
          obj.wrongQuestionIds.filter((x): x is string => typeof x === 'string'),
        ),
      )
    : undefined;

  const sandboxSolvedIds = Array.isArray(obj.sandboxSolvedIds)
    ? Array.from(
        new Set(
          obj.sandboxSolvedIds.filter((x): x is string => typeof x === 'string'),
        ),
      )
    : undefined;

  return {
    ok: true,
    data: {
      version: 1,
      exportedAt:
        typeof obj.exportedAt === 'string' ? obj.exportedAt : new Date().toISOString(),
      masteryMap,
      exams,
      notes,
      wrongQuestionIds,
      sandboxSolvedIds,
      mathProgress,
    },
  };
}

export function restorePortalBackupData(data: PortalBackupData): void {
  saveSubjectMastery(data.masteryMap);
  saveExamEntries(data.exams);
  for (const id of MANAGED_SUBJECT_IDS) {
    saveSubjectNotes(id, data.notes[id] ?? '');
  }
  if (data.wrongQuestionIds) {
    saveWrongQuestionIds(data.wrongQuestionIds);
  }
  if (data.sandboxSolvedIds) {
    saveSandboxSolvedIds(data.sandboxSolvedIds);
  }
  if (data.mathProgress) {
    try {
      window.localStorage.setItem(
        PROGRESS_STORAGE_KEY,
        JSON.stringify(data.mathProgress),
      );
    } catch {
      // Ignoruj ograniczenia localStorage
    }
  }
}
