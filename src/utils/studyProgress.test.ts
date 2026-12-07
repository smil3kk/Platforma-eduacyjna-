import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateStudyProgress,
  collectFavoriteProblems,
  collectFormulaSheet,
  collectReviewItems,
  countDifficulties,
  filterGlossaryTerms,
  filterProblemsByDifficulty,
  filterTopicsByQuery,
  getAdjacentSubtopics,
  normalizePolish,
  searchProblemsAcrossTopics,
  selectBalancedProblems,
  toggleIdInList,
} from './studyProgress';
import type { GlossaryTerm, MathProblem, Topic } from '../types/math';

function makeProblem(
  id: string,
  difficulty: MathProblem['difficulty'],
  statement = 'Oblicz',
  subtopicId = 'sub-1',
): MathProblem {
  return {
    id,
    numberLabel: `Zadanie ${id}`,
    subtopicId,
    subtopicTitle: 'Wyznaczniki macierzy',
    difficulty,
    statement,
    sourceFile: 'wszystkie_zadania_matematykas.pdf',
    sourcePage: 'str. 36',
  };
}

const sampleTopics: Topic[] = [
  {
    id: 'topic-macierze',
    order: 5,
    title: 'Macierze i wyznaczniki',
    shortDescription: 'Działania, wyznaczniki, rząd i macierz odwrotna',
    subtopics: [
      {
        id: 'sub-1',
        code: '5.2',
        title: 'Wyznaczniki macierzy',
        sourceRefs: ['Kompendium str. 10'],
        theory: {
          oCoChodzi: 'Wyznacznik to pojedyncza liczba opisująca macierz kwadratową.',
          wyjasnienieOdPodstaw: ['Krok pierwszy'],
          wzory: [
            {
              label: 'Wyznacznik 2×2',
              latex: '\\det A = ad - bc',
              symbolsExplanation: 'a, b, c, d to elementy macierzy.',
              whenToUse: 'Dla każdej macierzy 2×2.',
              shortExample: '2·4 - 1·3 = 5',
            },
          ],
          przyklady: [],
          kiedyStosujemy: ['Gdy sprawdzamy odwracalność macierzy'],
          coZapamietac: ['Reguła Sarrusa działa tylko dla 3x3'],
          protipy: ['Rób zera operacjami na wierszach'],
          najczestszeBledy: ['Sarrus na 4x4'],
        },
        problems: [
          makeProblem('1', 'latwe', 'Oblicz wyznacznik 2x2', 'sub-1'),
          makeProblem('2', 'srednie', 'Rozwinięcie Laplace’a', 'sub-1'),
          makeProblem('3', 'trudne', 'Wykaż tożsamość wyznacznika', 'sub-1'),
        ],
      },
      {
        id: 'sub-2',
        code: '5.3',
        title: 'Macierz odwrotna',
        sourceRefs: ['Kompendium str. 12'],
        theory: {
          oCoChodzi: 'Macierz odwrotna cofa mnożenie przez macierz A.',
          wyjasnienieOdPodstaw: ['Krok pierwszy'],
          wzory: [],
          przyklady: [],
          kiedyStosujemy: ['Gdy rozwiązujemy równanie macierzowe AX=B'],
          coZapamietac: ['det A musi być różne od 0'],
          protipy: ['Sprawdź wynik mnożąc A · A^{-1}'],
          najczestszeBledy: ['Zapomnienie o transpozycji dopełnień'],
        },
        problems: [makeProblem('4', 'srednie', 'Wyznacz macierz odwrotną', 'sub-2')],
      },
    ],
  },
];

const sampleGlossary: GlossaryTerm[] = [
  {
    id: 'g1',
    term: 'Rząd macierzy',
    category: 'Macierze i wyznaczniki',
    simpleExplanation: 'Liczba niezależnych wierszy macierzy.',
  },
  {
    id: 'g2',
    term: 'Tautologia',
    category: 'Logika matematyczna',
    simpleExplanation: 'Zdanie zawsze prawdziwe.',
  },
];

test('normalizePolish strips diacritics including ł', () => {
  assert.equal(normalizePolish('Rząd macierzy i równania'), 'rzad macierzy i rownania');
  assert.equal(normalizePolish('Łatwe źródło'), 'latwe zrodlo');
});

test('filterTopicsByQuery matches Polish diacritic-insensitive queries', () => {
  assert.equal(filterTopicsByQuery(sampleTopics, 'wyznaczniki').length, 1);
  assert.equal(filterTopicsByQuery(sampleTopics, 'sarrusa').length, 1);
  assert.equal(filterTopicsByQuery(sampleTopics, 'laplace').length, 1);
  assert.equal(filterTopicsByQuery(sampleTopics, 'całki oznaczone').length, 0);
});

test('selectBalancedProblems enforces 4 easy, 4 medium, 2 hard distribution', () => {
  const pool: MathProblem[] = [
    ...Array.from({ length: 6 }, (_, i) => makeProblem(`e${i}`, 'latwe')),
    ...Array.from({ length: 6 }, (_, i) => makeProblem(`m${i}`, 'srednie')),
    ...Array.from({ length: 4 }, (_, i) => makeProblem(`h${i}`, 'trudne')),
  ];

  const selected = selectBalancedProblems(pool);
  assert.equal(selected.length, 10);
  const counts = countDifficulties(selected);
  assert.deepEqual(counts, { latwe: 4, srednie: 4, trudne: 2 });
});

test('calculateStudyProgress ignores stale IDs and tracks reviewCount and favoriteCount', () => {
  const stats = calculateStudyProgress(sampleTopics, {
    masteredSubtopicIds: ['sub-1', 'non-existent'],
    completedProblemIds: ['1', '4', 'stale-prob'],
    reviewSubtopicIds: ['sub-1'],
    reviewProblemIds: ['2', 'stale-rev'],
    favoriteProblemIds: ['3', 'stale-fav'],
  });
  // 2 subtopics + 4 problems = 6 items total; 3 completed = 50%
  assert.equal(stats.masteredSubtopics, 1);
  assert.equal(stats.totalSubtopics, 2);
  assert.equal(stats.completedProblems, 2);
  assert.equal(stats.totalProblems, 4);
  assert.equal(stats.reviewCount, 2);
  assert.equal(stats.favoriteCount, 1);
  assert.equal(stats.overallPercent, 50);
});

test('toggleIdInList adds and removes IDs immutably', () => {
  const added = toggleIdInList(['a'], 'b');
  assert.deepEqual(added, ['a', 'b']);
  const removed = toggleIdInList(added, 'a');
  assert.deepEqual(removed, ['b']);
});

test('filterProblemsByDifficulty filters correctly', () => {
  const probs = sampleTopics[0].subtopics[0].problems;
  assert.equal(filterProblemsByDifficulty(probs, 'wszystkie').length, 3);
  assert.equal(filterProblemsByDifficulty(probs, 'trudne').length, 1);
  assert.equal(filterProblemsByDifficulty(probs, 'trudne')[0].id, '3');
});

test('collectFormulaSheet gathers formulas and filters with Polish diacritic insensitivity', () => {
  const all = collectFormulaSheet(sampleTopics);
  assert.equal(all.length, 1);
  assert.equal(all[0].subtopicCode, '5.2');
  assert.equal(all[0].whenToUse, 'Dla każdej macierzy 2×2.');

  assert.equal(collectFormulaSheet(sampleTopics, 'wyznacznik').length, 1);
  assert.equal(collectFormulaSheet(sampleTopics, 'logarytm').length, 0);
});

test('filterGlossaryTerms filters by Polish query and category', () => {
  assert.equal(filterGlossaryTerms(sampleGlossary, 'rzad').length, 1);
  assert.equal(filterGlossaryTerms(sampleGlossary, '', 'Logika matematyczna').length, 1);
  assert.equal(
    filterGlossaryTerms(sampleGlossary, 'tautologia', 'Macierze i wyznaczniki').length,
    0,
  );
});

test('collectReviewItems and collectFavoriteProblems return marked entries', () => {
  const review = collectReviewItems(sampleTopics, {
    masteredSubtopicIds: [],
    completedProblemIds: [],
    reviewSubtopicIds: ['sub-1'],
    reviewProblemIds: ['3'],
    favoriteProblemIds: ['2', '4'],
  });
  assert.equal(review.subtopics.length, 1);
  assert.equal(review.problems.length, 1);

  const favs = collectFavoriteProblems(sampleTopics, ['2', '4']);
  assert.equal(favs.length, 2);
  assert.equal(favs[0].problem.id, '2');
  assert.equal(favs[1].problem.id, '4');
});

test('getAdjacentSubtopics returns accurate previous and next subtopics', () => {
  const first = getAdjacentSubtopics(sampleTopics, 'sub-1');
  assert.equal(first.prev, null);
  assert.equal(first.next?.subtopic.id, 'sub-2');
  assert.equal(first.currentIndex, 0);
  assert.equal(first.total, 2);

  const second = getAdjacentSubtopics(sampleTopics, 'sub-2');
  assert.equal(second.prev?.subtopic.id, 'sub-1');
  assert.equal(second.next, null);
});

test('searchProblemsAcrossTopics finds matching tasks across subtopics', () => {
  const hits = searchProblemsAcrossTopics(sampleTopics, 'odwrotna');
  assert.equal(hits.length, 1);
  assert.equal(hits[0].problem.id, '4');
  assert.equal(hits[0].subtopic.id, 'sub-2');
  assert.equal(searchProblemsAcrossTopics(sampleTopics, 'a').length, 0);
});
