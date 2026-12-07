import assert from 'node:assert/strict';
import test from 'node:test';
import type { ProblemSolution } from '../types/math.ts';
import {
  buildGuidedSolutionSteps,
  clampRevealedStepCount,
} from './solutionSteps.ts';

const sampleSolution: ProblemSolution = {
  krok1CoMowiZadanie: 'Rozwiąż równanie $2x + 4 = 10$.',
  krok2CoWiemy: ['Współczynnik przy $x$ wynosi $2$.', 'Wyraz wolny po lewej to $4$.'],
  krok3CoObliczyc: 'Szukamy liczby $x$.',
  krok4JakZaczynamy: 'Przenosimy $4$ na prawą stronę ze zmianą znaku.',
  krok5Rozwiazanie: [
    {
      stepNumber: 1,
      title: 'Przeniesienie wyrazu wolnego',
      whatAndWhy: 'Odejmujemy $4$ od obu stron, żeby po lewej zostało samo $2x$.',
      mathLatex: '2x = 10 - 4 = 6',
      resultSummary: 'Mamy $2x = 6$.',
    },
    {
      stepNumber: 2,
      title: 'Podzielenie obu stron przez 2',
      whatAndWhy: 'Dzielimy obie strony przez $2$, aby uwolnić samo $x$.',
      mathLatex: 'x = \\frac{6}{2} = 3',
      resultSummary: 'Otrzymaliśmy $x = 3$.',
    },
  ],
  krok6OdpowiedzKoncowa: '$x = 3$',
  krok7PoChlopsku: 'Szukaliśmy liczby, która pomnożona przez 2 i powiększona o 4 daje 10.',
  krok8Protip: 'Zawsze wstaw wynik z powrotem do równania: $2\\cdot 3 + 4 = 10$.',
};

test('buildGuidedSolutionSteps creates sequential steps including all KROK 5 substeps', () => {
  const steps = buildGuidedSolutionSteps(sampleSolution);
  // 4 intro/plan + 2 calculation steps + 3 closing steps = 9
  assert.equal(steps.length, 9);
  assert.equal(steps[0].badge, 'KROK 1');
  assert.equal(steps[4].badge, 'KROK 5 · Etap 1');
  assert.equal(steps[5].badge, 'KROK 5 · Etap 2');
  assert.equal(steps[6].badge, 'KROK 6');
  assert.equal(steps[8].badge, 'KROK 8');
});

test('clampRevealedStepCount bounds step indices safely', () => {
  assert.equal(clampRevealedStepCount(0, 9), 1);
  assert.equal(clampRevealedStepCount(3, 9), 3);
  assert.equal(clampRevealedStepCount(20, 9), 9);
  assert.equal(clampRevealedStepCount(1, 0), 0);
});
