import type { ManagedSubjectId, SubjectModuleData } from '../types/subjectContent.ts';
import { informatykaEkonomicznaData } from './informatykaEkonomiczna.ts';
import { matematykaFinansowaData } from './matematykaFinansowa.ts';
import { technologieInformacyjneData } from './technologieInformacyjne.ts';

export const SUBJECT_MODULES_MAP: Record<ManagedSubjectId, SubjectModuleData> = {
  'informatyka-ekonomiczna': informatykaEkonomicznaData,
  'matematyka-finansowa': matematykaFinansowaData,
  'technologie-informacyjne': technologieInformacyjneData,
};

export const ALL_SUBJECT_MODULES: readonly SubjectModuleData[] = [
  informatykaEkonomicznaData,
  matematykaFinansowaData,
  technologieInformacyjneData,
];

export {
  informatykaEkonomicznaData,
  matematykaFinansowaData,
  technologieInformacyjneData,
};
