import type { LearningStoreData } from '../../src/types/math.ts';
import {
  CURRENT_SEED_VERSION,
  INITIAL_GLOSSARY,
  enrichTopics,
} from './enrichmentData.ts';
import { TOPICS_PART_1 } from './topicsPart1.ts';
import { TOPICS_PART_2 } from './topicsPart2.ts';
import { TOPIC_MATRICES } from './topicsMatricesPart2.ts';

export function buildInitialStoreData(): LearningStoreData {
  return {
    seedVersion: CURRENT_SEED_VERSION,
    documents: [
      {
        id: 'doc-kompendium-kolokwium',
        fileName: 'Kompendium_na_Kolokwium_z_Matematyki.pdf',
        fileType: 'application/pdf',
        pageCount: 16,
        addedAt: '2026-11-27T04:35:00.000Z',
        summary:
          'Pełne kompendium teorii, wzorów, przykładów kolokwialnych, protipów i pułapek z działów: powtórka narzędziowa, cyklometria, logika, zbiory i relacje, niezależność wektorów oraz macierze.',
        isBuiltIn: true,
      },
      {
        id: 'doc-wszystkie-zadania',
        fileName: 'wszystkie_zadania_matematykas.pdf',
        fileType: 'application/pdf',
        pageCount: 25,
        addedAt: '2026-11-27T04:35:00.000Z',
        summary:
          'Zbiór zadań z logiki (zad. 1–76), zbiorów i iloczynu kartezjańskiego (zad. 135–148), relacji (zad. 1–37), przestrzeni liniowych (zad. 3–15) oraz macierzy i wyznaczników (zad. 1–154) wraz z zakresem Kolokwium 1.',
        isBuiltIn: true,
      },
    ],
    topics: enrichTopics([...TOPICS_PART_1, ...TOPICS_PART_2, TOPIC_MATRICES]),
    glossary: INITIAL_GLOSSARY,
    updatedAt: '2026-11-27T05:30:00.000Z',
  };
}
