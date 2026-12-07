import { CalendarClock, Plus, Trash2 } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { PORTAL_SUBJECTS } from '../types/portal.ts';
import type { ExamEntry } from '../types/subjectContent.ts';
import {
  formatExamCountdown,
  loadExamEntries,
  saveExamEntries,
} from '../utils/portalStorage.ts';

function formatDateLabelPl(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString('pl-PL', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function getDefaultExamDateTime(): string {
  const future = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  future.setHours(10, 0, 0, 0);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${future.getFullYear()}-${pad(future.getMonth() + 1)}-${pad(future.getDate())}T${pad(future.getHours())}:${pad(future.getMinutes())}`;
}

interface ExamCountdownWidgetProps {
  refreshSignal?: number;
}

export function ExamCountdownWidget({ refreshSignal = 0 }: ExamCountdownWidgetProps) {
  const [entries, setEntries] = useState<ExamEntry[]>(() => loadExamEntries());
  const [subjectName, setSubjectName] = useState('');
  const [examDate, setExamDate] = useState(() => getDefaultExamDateTime());
  const [formError, setFormError] = useState<string | null>(null);
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    setEntries(loadExamEntries());
    setNowMs(Date.now());
  }, [refreshSignal]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNowMs(Date.now());
    }, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  const persistEntries = (next: ExamEntry[]) => {
    const sorted = [...next].sort(
      (a, b) =>
        new Date(a.examDateIso).getTime() - new Date(b.examDateIso).getTime(),
    );
    setEntries(sorted);
    saveExamEntries(sorted);
  };

  const handleAddExam = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = subjectName.trim();
    if (!trimmed) {
      setFormError('Wpisz nazwę przedmiotu.');
      return;
    }
    if (!examDate) {
      setFormError('Wybierz datę i godzinę kolokwium.');
      return;
    }

    const parsedDate = new Date(examDate);
    if (Number.isNaN(parsedDate.getTime())) {
      setFormError('Podana data jest nieprawidłowa.');
      return;
    }

    const newEntry: ExamEntry = {
      id: `exam-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      subjectName: trimmed,
      examDateIso: parsedDate.toISOString(),
    };

    persistEntries([...entries, newEntry]);
    setSubjectName('');
    setFormError(null);
    setNowMs(Date.now());
  };

  const handleRemoveExam = (id: string) => {
    persistEntries(entries.filter((item) => item.id !== id));
  };

  return (
    <section
      aria-labelledby="exam-countdown-heading"
      className="apple-glass flex h-full flex-col justify-between rounded-3xl p-6 transition-all duration-300 hover:border-black/[0.12] dark:hover:border-white/[0.14]"
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#FF9F0A]/25 bg-[#FF9F0A]/15 text-[#C66F00] dark:text-[#FF9F0A]">
              <CalendarClock className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="exam-countdown-heading"
                className="text-base font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]"
              >
                Najbliższe kolokwia
              </h2>
              <p className="text-xs text-[#6E6E73] dark:text-[#A1A1A6]">
                Odliczanie dni i godzin · zapisane lokalnie
              </p>
            </div>
          </div>

          <span className="tabular-nums rounded-full border border-black/[0.07] bg-black/[0.04] px-2.5 py-0.5 text-xs font-semibold text-[#6E6E73] dark:border-white/[0.08] dark:bg-white/[0.06] dark:text-[#A1A1A6]">
            {entries.length}
          </span>
        </div>

        {/* Formularz dodawania kolokwium */}
        <form onSubmit={handleAddExam} className="mt-5 space-y-2.5">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className="min-w-0">
              <label htmlFor="exam-subject-input" className="sr-only">
                Nazwa przedmiotu
              </label>
              <input
                id="exam-subject-input"
                type="text"
                list="portal-subject-suggestions"
                value={subjectName}
                onChange={(e) => {
                  setSubjectName(e.target.value);
                  if (formError) setFormError(null);
                }}
                placeholder="Przedmiot (np. Matematyka I)"
                className="w-full min-w-0 max-w-full rounded-2xl border border-black/[0.08] bg-black/[0.03] px-3.5 py-2.5 text-xs font-medium text-[#1D1D1F] placeholder:text-[#86868B] transition-all focus:border-[#FF9F0A]/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF9F0A]/20 dark:border-white/[0.08] dark:bg-black/45 dark:text-[#F5F5F7] dark:placeholder:text-[#6E6E73] dark:focus:border-white/25 dark:focus:bg-black/65 dark:focus:ring-white/15"
              />
              <datalist id="portal-subject-suggestions">
                {PORTAL_SUBJECTS.map((subject) => (
                  <option key={subject.id} value={subject.title} />
                ))}
              </datalist>
            </div>

            <div className="min-w-0">
              <label htmlFor="exam-date-input" className="sr-only">
                Data i godzina kolokwium
              </label>
              <input
                id="exam-date-input"
                type="datetime-local"
                value={examDate}
                onChange={(e) => {
                  setExamDate(e.target.value);
                  if (formError) setFormError(null);
                }}
                className="tabular-nums w-full min-w-0 max-w-full rounded-2xl border border-black/[0.08] bg-black/[0.03] px-3.5 py-2.5 text-xs font-medium text-[#1D1D1F] transition-all focus:border-[#FF9F0A]/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF9F0A]/20 dark:border-white/[0.08] dark:bg-black/45 dark:text-[#F5F5F7] dark:focus:border-white/25 dark:focus:bg-black/65 dark:focus:ring-white/15"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
            {formError ? (
              <p className="text-xs font-medium text-[#FF453A]">{formError}</p>
            ) : (
              <span className="text-[11px] text-[#6E6E73] dark:text-[#6E6E73]">
                Dodaj datę, aby widzieć odliczanie.
              </span>
            )}

            <button
              type="submit"
              data-testid="add-exam-button"
              className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-[#FF9F0A] px-4 text-xs font-semibold text-[#050507] transition-all duration-200 ease-out hover:bg-[#FFB340] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF9F0A]"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Dodaj termin</span>
            </button>
          </div>
        </form>
      </div>

      {/* Lista terminów */}
      <div className="mt-5">
        {entries.length === 0 ? (
          <div className="apple-glass-well rounded-2xl px-4 py-5 text-center text-xs text-[#6E6E73] dark:text-[#8E8E93]">
            Brak zapisanych terminów. Dodaj pierwsze kolokwium powyżej.
          </div>
        ) : (
          <ul className="max-h-44 space-y-2 overflow-y-auto pr-0.5">
            {entries.map((entry) => {
              const countdown = formatExamCountdown(entry.examDateIso, nowMs);
              return (
                <li
                  key={entry.id}
                  className="apple-glass-well flex flex-wrap items-center justify-between gap-2.5 rounded-2xl px-3.5 py-2.5 transition-colors hover:border-white/[0.14] sm:flex-nowrap"
                >
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">
                      {entry.subjectName}
                    </div>
                    <div className="tabular-nums mt-0.5 text-[11px] text-[#6E6E73] dark:text-[#8E8E93]">
                      {formatDateLabelPl(entry.examDateIso)}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <span
                      className={`tabular-nums rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                        countdown.isPast
                          ? 'bg-black/[0.06] text-[#6E6E73] dark:bg-white/[0.07] dark:text-[#8E8E93]'
                          : countdown.isUrgent
                            ? 'bg-[#FF453A]/15 text-[#D70015] dark:text-[#FF6961]'
                            : 'bg-[#FF9F0A]/15 text-[#C66F00] dark:text-[#FF9F0A]'
                      }`}
                    >
                      {countdown.label}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleRemoveExam(entry.id)}
                      aria-label={`Usuń kolokwium ${entry.subjectName}`}
                      title="Usuń"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#8E8E93] transition-all duration-200 hover:bg-[#FF453A]/15 hover:text-[#FF453A] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-[#FF453A]"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
