import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { AdjacentSubtopicInfo } from '../utils/studyProgress.ts';

interface SubtopicPagerProps {
  adjacent: AdjacentSubtopicInfo;
  onSelectSubtopic: (subtopicId: string) => void;
}

export function SubtopicPager({
  adjacent,
  onSelectSubtopic,
}: SubtopicPagerProps) {
  if (!adjacent.prev && !adjacent.next) return null;

  return (
    <nav
      aria-label="Nawigacja pomiędzy podpunktami"
      className="mt-10 grid grid-cols-1 gap-3 border-t border-slate-200 pt-6 dark:border-slate-800 sm:grid-cols-2"
    >
      <div>
        {adjacent.prev && (
          <button
            type="button"
            onClick={() => onSelectSubtopic(adjacent.prev!.subtopic.id)}
            className="group flex w-full items-center gap-3 rounded-2xl border border-indigo-200/80 bg-white p-4 text-left shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-all duration-150 hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-md dark:border-slate-700/80 dark:bg-[#131D33] dark:hover:border-violet-500/60"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 transition-colors group-hover:bg-violet-100 dark:bg-indigo-950/70 dark:text-indigo-300">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-semibold text-slate-500 dark:text-slate-400">
                Poprzedni podpunkt
              </span>
              <span className="mt-0.5 block truncate font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                {adjacent.prev.subtopic.code}. {adjacent.prev.subtopic.title}
              </span>
            </span>
          </button>
        )}
      </div>

      <div>
        {adjacent.next && (
          <button
            type="button"
            onClick={() => onSelectSubtopic(adjacent.next!.subtopic.id)}
            className="group flex w-full items-center justify-end gap-3 rounded-2xl border border-teal-200/90 bg-gradient-to-r from-white to-teal-50/50 p-4 text-right shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-all duration-150 hover:-translate-y-0.5 hover:border-teal-400 hover:shadow-md dark:border-teal-500/35 dark:from-[#131D33] dark:to-teal-950/35 dark:hover:border-teal-400/70"
          >
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-semibold text-teal-700 dark:text-teal-300">
                Następny podpunkt
              </span>
              <span className="mt-0.5 block truncate font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                {adjacent.next.subtopic.code}. {adjacent.next.subtopic.title}
              </span>
            </span>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-100/80 text-teal-800 transition-colors group-hover:bg-teal-200/80 dark:bg-teal-900/60 dark:text-teal-200">
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </button>
        )}
      </div>
    </nav>
  );
}
