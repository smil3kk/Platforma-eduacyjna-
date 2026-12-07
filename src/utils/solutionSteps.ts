import type { ProblemSolution } from '../types/math.ts';

export type GuidedStepKind =
  | 'intro'
  | 'data'
  | 'goal'
  | 'plan'
  | 'calculation'
  | 'answer'
  | 'plain'
  | 'protip';

export interface GuidedSolutionStep {
  id: string;
  kind: GuidedStepKind;
  badge: string;
  title: string;
  bodyText?: string;
  bullets?: string[];
  mathLatex?: string;
  resultSummary?: string;
}

/**
 * Flattens an 8-part ProblemSolution into an ordered sequence of bite-sized
 * interactive tutor steps so the student can advance one action at a time
 * or reveal the entire solution at once.
 */
export function buildGuidedSolutionSteps(
  solution: ProblemSolution,
): GuidedSolutionStep[] {
  const steps: GuidedSolutionStep[] = [
    {
      id: 'krok-1',
      kind: 'intro',
      badge: 'KROK 1',
      title: 'Co mówi zadanie?',
      bodyText: solution.krok1CoMowiZadanie,
    },
    {
      id: 'krok-2',
      kind: 'data',
      badge: 'KROK 2',
      title: 'Co wiemy?',
      bullets: solution.krok2CoWiemy,
    },
    {
      id: 'krok-3',
      kind: 'goal',
      badge: 'KROK 3',
      title: 'Co musimy obliczyć?',
      bodyText: solution.krok3CoObliczyc,
    },
    {
      id: 'krok-4',
      kind: 'plan',
      badge: 'KROK 4',
      title: 'Jak zaczynamy?',
      bodyText: solution.krok4JakZaczynamy,
    },
  ];

  solution.krok5Rozwiazanie.forEach((detail, idx) => {
    const num = detail.stepNumber || idx + 1;
    steps.push({
      id: `krok-5-etap-${num}-${idx}`,
      kind: 'calculation',
      badge: `KROK 5 · Etap ${num}`,
      title: detail.title,
      bodyText: detail.whatAndWhy,
      mathLatex: detail.mathLatex,
      resultSummary: detail.resultSummary,
    });
  });

  steps.push(
    {
      id: 'krok-6',
      kind: 'answer',
      badge: 'KROK 6',
      title: 'Odpowiedź końcowa',
      bodyText: solution.krok6OdpowiedzKoncowa,
    },
    {
      id: 'krok-7',
      kind: 'plain',
      badge: 'KROK 7',
      title: 'Wytłumaczenie po chłopsku',
      bodyText: solution.krok7PoChlopsku,
    },
    {
      id: 'krok-8',
      kind: 'protip',
      badge: 'KROK 8',
      title: 'PROTIP',
      bodyText: solution.krok8Protip,
    },
  );

  return steps;
}

export function clampRevealedStepCount(count: number, totalSteps: number): number {
  if (totalSteps <= 0) return 0;
  return Math.max(1, Math.min(count, totalSteps));
}
