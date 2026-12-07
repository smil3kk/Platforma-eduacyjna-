import fs from 'node:fs';
import path from 'node:path';
import type {
  LearningStoreData,
  MathProblem,
  ProblemSolution,
  SourceDocument,
  Subtopic,
  Topic,
} from '../src/types/math.ts';
import { selectBalancedProblems } from '../src/utils/studyProgress.ts';
import {
  CURRENT_SEED_VERSION,
  INITIAL_GLOSSARY,
  enrichTopics,
} from './seed/enrichmentData.ts';
import { buildInitialStoreData } from './seed/initialStore.ts';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_PATH = path.join(DATA_DIR, 'store.json');

let memoryStore: LearningStoreData | null = null;

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

export function loadStore(): LearningStoreData {
  if (memoryStore) {
    return memoryStore;
  }

  ensureDataDir();
  if (fs.existsSync(STORE_PATH)) {
    try {
      const raw = fs.readFileSync(STORE_PATH, 'utf-8');
      const parsed = JSON.parse(raw) as LearningStoreData;
      if (parsed && Array.isArray(parsed.topics) && Array.isArray(parsed.documents)) {
        if ((parsed.seedVersion ?? 1) < CURRENT_SEED_VERSION) {
          const fresh = buildInitialStoreData();
          // Preserve any cached solutions/hints from existing store.json
          const cachedSolutions = new Map<string, ProblemSolution>();
          const cachedHints = new Map<string, string>();
          for (const topic of parsed.topics) {
            for (const sub of topic.subtopics) {
              for (const prob of sub.problems) {
                if (prob.solution) cachedSolutions.set(prob.id, prob.solution);
                if (prob.hint) cachedHints.set(prob.id, prob.hint);
              }
            }
          }
          const freshIds = new Set(fresh.topics.map((t) => t.id));
          const mergedBuiltIn = fresh.topics.map((topic) => ({
            ...topic,
            subtopics: topic.subtopics.map((sub) => ({
              ...sub,
              problems: sub.problems.map((prob) => ({
                ...prob,
                solution: prob.solution ?? cachedSolutions.get(prob.id),
                hint: prob.hint ?? cachedHints.get(prob.id),
              })),
            })),
          }));
          const userUploadedTopics = enrichTopics(
            parsed.topics.filter((t) => !freshIds.has(t.id)),
          );
          parsed.topics = [...mergedBuiltIn, ...userUploadedTopics];
          const existingTerms = parsed.glossary ?? [];
          const existingIds = new Set(existingTerms.map((g) => g.id));
          parsed.glossary = [
            ...INITIAL_GLOSSARY.filter((g) => !existingIds.has(g.id)),
            ...existingTerms,
          ];
          parsed.seedVersion = CURRENT_SEED_VERSION;
          saveStore(parsed);
          return parsed;
        }
        if (!parsed.glossary || parsed.glossary.length === 0) {
          parsed.glossary = INITIAL_GLOSSARY;
        }
        memoryStore = parsed;
        return memoryStore;
      }
    } catch (err) {
      console.error('Failed to read existing store.json, reinitializing:', err);
    }
  }

  memoryStore = buildInitialStoreData();
  saveStore(memoryStore);
  return memoryStore;
}

export function saveStore(data: LearningStoreData): void {
  ensureDataDir();
  data.updatedAt = new Date().toISOString();
  memoryStore = data;
  fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2), 'utf-8');
}

export function findProblemById(
  problemId: string,
): { topic: Topic; subtopic: Subtopic; problem: MathProblem } | null {
  const store = loadStore();
  for (const topic of store.topics) {
    for (const subtopic of topic.subtopics) {
      const problem = subtopic.problems.find((p) => p.id === problemId);
      if (problem) {
        return { topic, subtopic, problem };
      }
    }
  }
  return null;
}

export function saveProblemSolution(
  problemId: string,
  solution: ProblemSolution,
): MathProblem | null {
  const store = loadStore();
  for (const topic of store.topics) {
    for (const subtopic of topic.subtopics) {
      const problem = subtopic.problems.find((p) => p.id === problemId);
      if (problem) {
        problem.solution = solution;
        saveStore(store);
        return problem;
      }
    }
  }
  return null;
}

export function saveProblemHint(problemId: string, hint: string): MathProblem | null {
  const store = loadStore();
  for (const topic of store.topics) {
    for (const subtopic of topic.subtopics) {
      const problem = subtopic.problems.find((p) => p.id === problemId);
      if (problem) {
        problem.hint = hint;
        saveStore(store);
        return problem;
      }
    }
  }
  return null;
}

export function mergeAnalyzedMaterial(
  doc: SourceDocument,
  extractedTopics: Topic[],
): LearningStoreData {
  const store = loadStore();

  // Add document record
  store.documents.push(doc);

  const nextOrderBase =
    store.topics.reduce((max, t) => Math.max(max, t.order), 0) + 1;

  extractedTopics.forEach((incomingTopic, topicIdx) => {
    const normalizedIncoming = incomingTopic.title.trim().toLowerCase();
    const existingTopic = store.topics.find(
      (t) => t.title.trim().toLowerCase() === normalizedIncoming,
    );

    const balancedSubtopics: Subtopic[] = incomingTopic.subtopics.map((sub) => ({
      ...sub,
      problems: selectBalancedProblems(sub.problems),
    }));

    if (existingTopic) {
      for (const incomingSub of balancedSubtopics) {
        const existingSub = existingTopic.subtopics.find(
          (s) => s.title.trim().toLowerCase() === incomingSub.title.trim().toLowerCase(),
        );
        if (existingSub) {
          existingSub.sourceRefs = Array.from(
            new Set([...existingSub.sourceRefs, ...incomingSub.sourceRefs]),
          );
          const mergedProblems = [...existingSub.problems, ...incomingSub.problems];
          existingSub.problems = selectBalancedProblems(mergedProblems);
        } else {
          existingTopic.subtopics.push(incomingSub);
        }
      }
    } else {
      store.topics.push({
        ...incomingTopic,
        order: nextOrderBase + topicIdx,
        subtopics: balancedSubtopics,
      });
    }
  });

  saveStore(store);
  return store;
}

export function removeUserDocument(docId: string): {
  removed: boolean;
  store: LearningStoreData;
  error?: string;
} {
  const store = loadStore();
  const doc = store.documents.find((d) => d.id === docId);
  if (!doc) {
    return { removed: false, store, error: 'Nie znaleziono dokumentu.' };
  }
  if (doc.isBuiltIn) {
    return {
      removed: false,
      store,
      error: 'Podstawowe materiały z kursu pozostają w bibliotece.',
    };
  }

  store.documents = store.documents.filter((d) => d.id !== docId);
  // Remove problems and empty subtopics/topics belonging exclusively to this document
  store.topics = store.topics
    .map((topic) => {
      const updatedSubtopics = topic.subtopics
        .map((sub) => ({
          ...sub,
          sourceRefs: sub.sourceRefs.filter((ref) => !ref.includes(doc.fileName)),
          problems: sub.problems.filter((p) => p.sourceFile !== doc.fileName),
        }))
        .filter((sub) => sub.sourceRefs.length > 0 || sub.problems.length > 0);
      return { ...topic, subtopics: updatedSubtopics };
    })
    .filter((topic) => topic.subtopics.length > 0);

  saveStore(store);
  return { removed: true, store };
}
