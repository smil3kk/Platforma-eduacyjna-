import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Clock,
  Cpu,
  Database,
  Layers,
  TrendingUp,
} from 'lucide-react';
import type { PortalViewId, SubjectDefinition, SubjectId } from '../types/portal.ts';
import { getAppleSubjectTheme } from '../utils/appleTheme.ts';

interface SubjectPlaceholderPageProps {
  subject: SubjectDefinition;
  onBackHome: () => void;
  onOpenReadySubject: (subjectId: PortalViewId) => void;
}

function getSubjectIcon(subjectId: SubjectId) {
  switch (subjectId) {
    case 'matematyka-1':
      return Calculator;
    case 'informatyka-ekonomiczna':
      return Database;
    case 'matematyka-finansowa':
      return TrendingUp;
    case 'technologie-informacyjne':
      return Cpu;
  }
}

export function SubjectPlaceholderPage({
  subject,
  onBackHome,
  onOpenReadySubject,
}: SubjectPlaceholderPageProps) {
  const Icon = getSubjectIcon(subject.id);
  const accent = getAppleSubjectTheme(subject.id);

  return (
    <div className="min-h-[calc(100vh-52px)] overflow-x-clip">
      <main className="mx-auto max-w-3xl px-3.5 py-10 sm:px-6 sm:py-16 lg:px-8">
        <div className="apple-glass overflow-hidden rounded-3xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              className={`flex h-13 w-13 items-center justify-center rounded-2xl ${accent.squircleClass}`}
            >
              <Icon className="h-6 w-6" aria-hidden="true" />
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF9F0A]/25 bg-[#FF9F0A]/12 px-3 py-1 text-xs font-semibold text-[#C66F00] dark:text-[#FF9F0A]">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{subject.statusLabel}</span>
            </span>
          </div>

          <h1 className="mt-6 text-2xl font-semibold tracking-tight text-[#1D1D1F] sm:text-3xl dark:text-[#F5F5F7]">
            {subject.title}
          </h1>

          <p className="mt-2.5 text-sm leading-relaxed text-[#6E6E73] sm:text-base dark:text-[#A1A1A6]">
            {subject.description}
          </p>

          <div className="apple-glass-well mt-6 rounded-2xl p-5">
            <div className="flex items-start gap-3">
              <Layers
                className={`mt-0.5 h-5 w-5 shrink-0 ${accent.textAccentClass}`}
                aria-hidden="true"
              />
              <div>
                <h2 className="text-sm font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  Materiały dla tego przedmiotu są właśnie dodawane
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6]">
                  Przygotowujemy kompletne ściągawki, wzory oraz zadania krok po kroku dla
                  przedmiotu {subject.title}.
                </p>
              </div>
            </div>
          </div>

          {subject.plannedModules.length > 0 && (
            <div className="mt-6">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#6E6E73]">
                Planowany zakres
              </h2>
              <ul className="mt-3 space-y-2">
                {subject.plannedModules.map((moduleItem) => (
                  <li
                    key={moduleItem}
                    className="apple-glass-well flex items-start gap-2.5 rounded-2xl px-4 py-3 text-sm text-[#1D1D1F] dark:text-[#E5E5EA]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#30D158]"
                      aria-hidden="true"
                    />
                    <span>{moduleItem}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-black/[0.06] pt-6 dark:border-white/[0.08]">
            <button
              type="button"
              onClick={onBackHome}
              data-testid="placeholder-back-home-button"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-[#0A84FF] px-5 text-xs font-semibold text-white transition-all duration-200 hover:bg-[#2994FF] active:scale-[0.98]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Wróć do przedmiotów</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenReadySubject('matematyka-1')}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-black/[0.1] bg-black/[0.03] px-4 text-xs font-semibold text-[#1D1D1F] transition-all duration-200 hover:bg-black/[0.07] active:scale-[0.98] dark:border-white/[0.12] dark:bg-white/[0.06] dark:text-[#F5F5F7] dark:hover:bg-white/[0.12]"
            >
              <span>Przejdź do Matematyka I</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default SubjectPlaceholderPage;
