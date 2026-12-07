import type {
  Difficulty,
  FormulaItem,
  GlossaryTerm,
  MathProblem,
  StudyProgressState,
  Subtopic,
  Topic,
} from '../types/math.ts';

export const PROGRESS_STORAGE_KEY = 'matematyka_korepetytor_postep_v1';

export interface ProgressStats {
  masteredSubtopics: number;
  totalSubtopics: number;
  completedProblems: number;
  totalProblems: number;
  reviewCount: number;
  favoriteCount: number;
  overallPercent: number;
}

export interface FormulaSheetEntry extends FormulaItem {
  id: string;
  topicId: string;
  topicTitle: string;
  subtopicId: string;
  subtopicCode: string;
  subtopicTitle: string;
}

export interface ReviewSubtopicEntry {
  topic: Topic;
  subtopic: Subtopic;
}

export interface ReviewProblemEntry {
  topic: Topic;
  subtopic: Subtopic;
  problem: MathProblem;
}

export interface AdjacentSubtopicInfo {
  prev: ReviewSubtopicEntry | null;
  next: ReviewSubtopicEntry | null;
  currentIndex: number;
  total: number;
}

export function normalizePolish(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ł/g, 'l')
    .trim();
}

export function filterTopicsByQuery(topics: Topic[], query: string): Topic[] {
  const normalizedQuery = normalizePolish(query);
  if (!normalizedQuery) {
    return topics;
  }

  return topics
    .map((topic) => {
      const topicMatches =
        normalizePolish(topic.title).includes(normalizedQuery) ||
        normalizePolish(topic.shortDescription).includes(normalizedQuery);

      if (topicMatches) {
        return topic;
      }

      const matchingSubtopics = topic.subtopics.filter((sub) => {
        const inTitle =
          normalizePolish(sub.title).includes(normalizedQuery) ||
          normalizePolish(sub.code).includes(normalizedQuery);
        const inTheory =
          normalizePolish(sub.theory.oCoChodzi).includes(normalizedQuery) ||
          sub.theory.coZapamietac.some((line) =>
            normalizePolish(line).includes(normalizedQuery),
          );
        const inProblems = sub.problems.some(
          (prob) =>
            normalizePolish(prob.statement).includes(normalizedQuery) ||
            normalizePolish(prob.numberLabel).includes(normalizedQuery),
        );
        return inTitle || inTheory || inProblems;
      });

      if (matchingSubtopics.length === 0) {
        return null;
      }

      return {
        ...topic,
        subtopics: matchingSubtopics,
      };
    })
    .filter((item): item is Topic => item !== null);
}

export function searchProblemsAcrossTopics(
  topics: Topic[],
  query: string,
  limit = 8,
): ReviewProblemEntry[] {
  const normalizedQuery = normalizePolish(query);
  if (normalizedQuery.length < 2) {
    return [];
  }

  const hits: ReviewProblemEntry[] = [];
  for (const topic of topics) {
    for (const subtopic of topic.subtopics) {
      for (const problem of subtopic.problems) {
        const haystack = normalizePolish(
          `${problem.numberLabel} ${problem.statement} ${problem.subtopicTitle} ${subtopic.code} ${topic.title}`,
        );
        if (haystack.includes(normalizedQuery)) {
          hits.push({ topic, subtopic, problem });
          if (hits.length >= limit) {
            return hits;
          }
        }
      }
    }
  }
  return hits;
}

export function filterProblemsByDifficulty(
  problems: MathProblem[],
  difficulty: Difficulty | 'wszystkie',
): MathProblem[] {
  if (difficulty === 'wszystkie') {
    return problems;
  }
  return problems.filter((p) => p.difficulty === difficulty);
}

export function selectBalancedProblems(problems: MathProblem[]): MathProblem[] {
  const easy = problems.filter((p) => p.difficulty === 'latwe').slice(0, 4);
  const medium = problems.filter((p) => p.difficulty === 'srednie').slice(0, 4);
  const hard = problems.filter((p) => p.difficulty === 'trudne').slice(0, 2);

  const selected = [...easy, ...medium, ...hard];
  if (selected.length < 10 && problems.length > selected.length) {
    const selectedIds = new Set(selected.map((p) => p.id));
    for (const candidate of problems) {
      if (selected.length >= 10) break;
      if (!selectedIds.has(candidate.id)) {
        selected.push(candidate);
        selectedIds.add(candidate.id);
      }
    }
  }
  return selected;
}

export function toggleIdInList(list: string[], id: string): string[] {
  if (list.includes(id)) {
    return list.filter((item) => item !== id);
  }
  return [...list, id];
}

export function calculateStudyProgress(
  topics: Topic[],
  progress: StudyProgressState,
): ProgressStats {
  const allSubtopics: Subtopic[] = topics.flatMap((t) => t.subtopics);
  const allProblems: MathProblem[] = allSubtopics.flatMap((s) => s.problems);

  const validSubtopicIds = new Set(allSubtopics.map((s) => s.id));
  const validProblemIds = new Set(allProblems.map((p) => p.id));

  const masteredSubtopics = progress.masteredSubtopicIds.filter((id) =>
    validSubtopicIds.has(id),
  ).length;
  const completedProblems = progress.completedProblemIds.filter((id) =>
    validProblemIds.has(id),
  ).length;
  const reviewSubtopics = (progress.reviewSubtopicIds ?? []).filter((id) =>
    validSubtopicIds.has(id),
  ).length;
  const reviewProblems = (progress.reviewProblemIds ?? []).filter((id) =>
    validProblemIds.has(id),
  ).length;
  const favoriteCount = (progress.favoriteProblemIds ?? []).filter((id) =>
    validProblemIds.has(id),
  ).length;

  const totalItems = allSubtopics.length + allProblems.length;
  const completedItems = masteredSubtopics + completedProblems;
  const overallPercent =
    totalItems === 0 ? 0 : Math.round((completedItems / totalItems) * 100);

  return {
    masteredSubtopics,
    totalSubtopics: allSubtopics.length,
    completedProblems,
    totalProblems: allProblems.length,
    reviewCount: reviewSubtopics + reviewProblems,
    favoriteCount,
    overallPercent,
  };
}

export function getDifficultyLabel(difficulty: Difficulty): string {
  switch (difficulty) {
    case 'latwe':
      return 'Łatwe';
    case 'srednie':
      return 'Średnie';
    case 'trudne':
      return 'Trudne';
  }
}

export function countDifficulties(problems: MathProblem[]): Record<Difficulty, number> {
  return problems.reduce<Record<Difficulty, number>>(
    (acc, prob) => {
      acc[prob.difficulty] += 1;
      return acc;
    },
    { latwe: 0, srednie: 0, trudne: 0 },
  );
}

export function collectFormulaSheet(
  topics: Topic[],
  query = '',
  topicIdFilter = 'wszystkie',
): FormulaSheetEntry[] {
  const normalizedQuery = normalizePolish(query);
  const entries: FormulaSheetEntry[] = [];

  for (const topic of topics) {
    if (topicIdFilter !== 'wszystkie' && topic.id !== topicIdFilter) {
      continue;
    }
    for (const sub of topic.subtopics) {
      sub.theory.wzory.forEach((formula, idx) => {
        const entry: FormulaSheetEntry = {
          ...formula,
          id: `${sub.id}-formula-${idx}`,
          topicId: topic.id,
          topicTitle: topic.title,
          subtopicId: sub.id,
          subtopicCode: sub.code,
          subtopicTitle: sub.title,
        };
        if (!normalizedQuery) {
          entries.push(entry);
          return;
        }
        const haystack = normalizePolish(
          `${entry.label} ${entry.symbolsExplanation} ${entry.whenToUse ?? ''} ${entry.shortExample ?? ''} ${entry.topicTitle} ${entry.subtopicTitle}`,
        );
        if (haystack.includes(normalizedQuery)) {
          entries.push(entry);
        }
      });
    }
  }

  return entries;
}

export function filterGlossaryTerms(
  terms: GlossaryTerm[],
  query = '',
  category = 'wszystkie',
): GlossaryTerm[] {
  const normalizedQuery = normalizePolish(query);
  return terms.filter((item) => {
    if (category !== 'wszystkie' && item.category !== category) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    const haystack = normalizePolish(
      `${item.term} ${item.category} ${item.simpleExplanation} ${item.miniExample ?? ''}`,
    );
    return haystack.includes(normalizedQuery);
  });
}

export function collectReviewItems(
  topics: Topic[],
  progress: StudyProgressState,
): {
  subtopics: ReviewSubtopicEntry[];
  problems: ReviewProblemEntry[];
} {
  const reviewSubSet = new Set(progress.reviewSubtopicIds ?? []);
  const reviewProbSet = new Set(progress.reviewProblemIds ?? []);
  const subtopics: ReviewSubtopicEntry[] = [];
  const problems: ReviewProblemEntry[] = [];

  for (const topic of topics) {
    for (const subtopic of topic.subtopics) {
      if (reviewSubSet.has(subtopic.id)) {
        subtopics.push({ topic, subtopic });
      }
      for (const problem of subtopic.problems) {
        if (reviewProbSet.has(problem.id)) {
          problems.push({ topic, subtopic, problem });
        }
      }
    }
  }

  return { subtopics, problems };
}

export function collectFavoriteProblems(
  topics: Topic[],
  favoriteProblemIds: string[],
): ReviewProblemEntry[] {
  const favSet = new Set(favoriteProblemIds ?? []);
  const results: ReviewProblemEntry[] = [];
  for (const topic of topics) {
    for (const subtopic of topic.subtopics) {
      for (const problem of subtopic.problems) {
        if (favSet.has(problem.id)) {
          results.push({ topic, subtopic, problem });
        }
      }
    }
  }
  return results;
}

export function getAdjacentSubtopics(
  topics: Topic[],
  currentSubtopicId: string,
): AdjacentSubtopicInfo {
  const flat: ReviewSubtopicEntry[] = [];
  for (const topic of topics) {
    for (const subtopic of topic.subtopics) {
      flat.push({ topic, subtopic });
    }
  }

  const currentIndex = flat.findIndex((entry) => entry.subtopic.id === currentSubtopicId);
  if (currentIndex === -1) {
    return { prev: null, next: null, currentIndex: -1, total: flat.length };
  }

  return {
    prev: currentIndex > 0 ? flat[currentIndex - 1] : null,
    next: currentIndex < flat.length - 1 ? flat[currentIndex + 1] : null,
    currentIndex,
    total: flat.length,
  };
}
