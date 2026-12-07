export type SubjectId =
  | 'matematyka-1'
  | 'informatyka-ekonomiczna'
  | 'matematyka-finansowa'
  | 'technologie-informacyjne';

export type PortalViewId = 'home' | 'powtorka-bledow' | SubjectId;

export type SubjectStatus = 'ready' | 'in-progress';

export interface SubjectDefinition {
  id: SubjectId;
  title: string;
  shortTitle: string;
  semester: string;
  status: SubjectStatus;
  statusLabel: 'Gotowe' | 'W przygotowaniu';
  description: string;
  highlights: string[];
  plannedModules: string[];
  accent: 'indigo' | 'cyan' | 'emerald' | 'violet';
}

export const PORTAL_VIEW_STORAGE_KEY = 'portal_studiow_active_view_v1';

export const PORTAL_SUBJECTS: readonly SubjectDefinition[] = [
  {
    id: 'matematyka-1',
    title: 'Matematyka I',
    shortTitle: 'Matematyka I',
    semester: 'Semestr I',
    status: 'ready',
    statusLabel: 'Gotowe',
    description:
      'Macierze, wyznaczniki, układy równań i zagadnienia na kolokwium — teoria tłumaczona od zera, karta wzorów, słowniczek i zadania krok po kroku.',
    highlights: [
      'Teoria od podstaw',
      'Zadania z rozwiązaniami',
      'Karta wzorów i słowniczek',
      'Analiza PDF przez AI',
    ],
    plannedModules: [],
    accent: 'indigo',
  },
  {
    id: 'informatyka-ekonomiczna',
    title: 'Informatyka Ekonomiczna',
    shortTitle: 'Inf. Ekonomiczna',
    semester: 'Semestr I',
    status: 'ready',
    statusLabel: 'Gotowe',
    description:
      'Komplet z Excela: podstawy, błędy #, poprawność danych, funkcje logiczne i wyszukiwania, daty, sumy częściowe, formatowanie warunkowe, filtry oraz tabele i wykresy przestawne.',
    highlights: [
      '13 działów ściągawki',
      'Quiz Moodle (24 pytania)',
      '11 zadań z plików Excel',
      'Moje notatki',
    ],
    plannedModules: [],
    accent: 'cyan',
  },
  {
    id: 'matematyka-finansowa',
    title: 'Matematyka Finansowa',
    shortTitle: 'Mat. Finansowa',
    semester: 'Semestr I',
    status: 'in-progress',
    statusLabel: 'W przygotowaniu',
    description:
      'Procent prosty i złożony, lokaty, dyskontowanie, raty kredytów oraz ocena opłacalności inwestycji — materiały w przygotowaniu.',
    highlights: [
      'W przygotowaniu',
    ],
    plannedModules: [
      'Ściągawka ze wzorów finansowych i polskich funkcji Excela',
      'Losowy Quiz Moodle z natychmiastowymi wyjaśnieniami',
      'Zadania praktyczne z lokat, kredytów i NPV',
    ],
    accent: 'emerald',
  },
  {
    id: 'technologie-informacyjne',
    title: 'Technologie Informacyjne',
    shortTitle: 'Tech. Informacyjne',
    semester: 'Semestr I',
    status: 'in-progress',
    statusLabel: 'W przygotowaniu',
    description:
      'Narzędzia biurowe, przetwarzanie danych, praca w chmurze i bezpieczeństwo cyfrowe — materiały w przygotowaniu.',
    highlights: [
      'W przygotowaniu',
    ],
    plannedModules: [
      'Praktyczne poradniki i ściągawki krok po kroku',
      'Quiz Moodle ze sprawdzeniem wiedzy',
      'Zadania z arkuszy i bezpieczeństwa w sieci',
    ],
    accent: 'violet',
  },
] as const;

const VALID_PORTAL_VIEWS: ReadonlySet<string> = new Set<PortalViewId>([
  'home',
  'powtorka-bledow',
  ...PORTAL_SUBJECTS.map((subject) => subject.id),
]);

export function isValidPortalViewId(
  value: string | null | undefined,
): value is PortalViewId {
  return typeof value === 'string' && VALID_PORTAL_VIEWS.has(value);
}

export function parseViewFromHash(hash: string): PortalViewId | null {
  const cleaned = hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (!cleaned) return null;
  return isValidPortalViewId(cleaned) ? cleaned : null;
}

export function resolveInitialPortalView(
  hash: string,
  storedValue: string | null | undefined,
): PortalViewId {
  const fromHash = parseViewFromHash(hash);
  if (fromHash) return fromHash;
  if (isValidPortalViewId(storedValue)) return storedValue;
  return 'home';
}

export function getSubjectById(id: PortalViewId): SubjectDefinition | null {
  if (id === 'home' || id === 'powtorka-bledow') return null;
  return PORTAL_SUBJECTS.find((subject) => subject.id === id) ?? null;
}
