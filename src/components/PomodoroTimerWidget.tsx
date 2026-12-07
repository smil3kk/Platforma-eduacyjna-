import { Coffee, Pause, Play, RotateCcw, Timer } from 'lucide-react';
import { useEffect, useState } from 'react';

type PomodoroMode = 'study' | 'break';

const STUDY_SECONDS = 25 * 60;
const BREAK_SECONDS = 5 * 60;

function formatSecondsMMSS(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function PomodoroTimerWidget() {
  const [mode, setMode] = useState<PomodoroMode>('study');
  const [secondsLeft, setSecondsLeft] = useState<number>(STUDY_SECONDS);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [completedSessions, setCompletedSessions] = useState<number>(0);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!isRunning) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          if (mode === 'study') {
            setCompletedSessions((count) => count + 1);
            setMode('break');
            setStatusMessage('Sesja ukończona — czas na 5 minut przerwy.');
            return BREAK_SECONDS;
          }
          setMode('study');
          setStatusMessage('Koniec przerwy — gotowy na kolejną sesję?');
          return STUDY_SECONDS;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isRunning, mode]);

  const totalDuration = mode === 'study' ? STUDY_SECONDS : BREAK_SECONDS;
  const elapsedPercent = Math.round(
    ((totalDuration - secondsLeft) / totalDuration) * 100,
  );

  const handleSwitchMode = (nextMode: PomodoroMode) => {
    setIsRunning(false);
    setMode(nextMode);
    setSecondsLeft(nextMode === 'study' ? STUDY_SECONDS : BREAK_SECONDS);
    setStatusMessage(null);
  };

  const handleReset = () => {
    setIsRunning(false);
    setSecondsLeft(mode === 'study' ? STUDY_SECONDS : BREAK_SECONDS);
    setStatusMessage(null);
  };

  const isStudy = mode === 'study';

  return (
    <section
      aria-labelledby="pomodoro-heading"
      className="apple-glass flex h-full flex-col justify-between rounded-3xl p-6 transition-all duration-300 hover:border-black/[0.12] dark:hover:border-white/[0.14]"
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-2xl border transition-colors ${
                isStudy
                  ? 'border-[#0A84FF]/25 bg-[#0A84FF]/15 text-[#0071E3] dark:text-[#409CFF]'
                  : 'border-[#30D158]/25 bg-[#30D158]/15 text-[#1E8E3E] dark:text-[#30D158]'
              }`}
            >
              {isStudy ? (
                <Timer className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Coffee className="h-5 w-5" aria-hidden="true" />
              )}
            </div>
            <div>
              <h2
                id="pomodoro-heading"
                className="text-base font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]"
              >
                Timer Pomodoro
              </h2>
              <p className="text-xs text-[#6E6E73] dark:text-[#A1A1A6]">
                25 min skupienia · 5 min przerwy
              </p>
            </div>
          </div>

          <span className="tabular-nums rounded-full border border-black/[0.07] bg-black/[0.04] px-2.5 py-0.5 text-xs font-semibold text-[#6E6E73] dark:border-white/[0.08] dark:bg-white/[0.06] dark:text-[#A1A1A6]">
            Sesje: {completedSessions}
          </span>
        </div>

        {/* Apple Segmented Control: Nauka / Przerwa */}
        <div
          role="group"
          aria-label="Tryb timera Pomodoro"
          className="mt-5 grid grid-cols-2 gap-1 rounded-full bg-black/[0.05] p-1 dark:bg-white/[0.06]"
        >
          <button
            type="button"
            onClick={() => handleSwitchMode('study')}
            aria-pressed={isStudy}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-200 ease-out active:scale-[0.98] ${
              isStudy
                ? 'bg-white text-[#1D1D1F] shadow-xs dark:bg-white/[0.14] dark:text-white'
                : 'text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#A1A1A6] dark:hover:text-[#F5F5F7]'
            }`}
          >
            Nauka · 25 min
          </button>
          <button
            type="button"
            onClick={() => handleSwitchMode('break')}
            aria-pressed={!isStudy}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-200 ease-out active:scale-[0.98] ${
              !isStudy
                ? 'bg-white text-[#1D1D1F] shadow-xs dark:bg-white/[0.14] dark:text-white'
                : 'text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#A1A1A6] dark:hover:text-[#F5F5F7]'
            }`}
          >
            Przerwa · 5 min
          </button>
        </div>

        {/* Wyświetlacz czasu z tabular-nums */}
        <div className="apple-glass-well mt-4 rounded-2xl px-4 py-5 text-center">
          <div
            data-testid="pomodoro-display"
            className={`tabular-nums text-5xl font-semibold tracking-tight ${
              isStudy
                ? 'text-[#1D1D1F] dark:text-[#F5F5F7]'
                : 'text-[#1E8E3E] dark:text-[#30D158]'
            }`}
          >
            {formatSecondsMMSS(secondsLeft)}
          </div>

          <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-black/[0.08] dark:bg-white/10">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                isStudy ? 'bg-[#0A84FF]' : 'bg-[#30D158]'
              }`}
              style={{ width: `${elapsedPercent}%` }}
            />
          </div>

          {statusMessage && (
            <p
              role="status"
              aria-live="polite"
              className="mt-3 text-xs font-medium text-[#1E8E3E] dark:text-[#30D158]"
            >
              {statusMessage}
            </p>
          )}
        </div>
      </div>

      {/* Przyciski: Start / Pauza / Resetuj */}
      <div className="mt-5 grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => {
            setStatusMessage(null);
            setIsRunning(true);
          }}
          disabled={isRunning}
          data-testid="pomodoro-start-button"
          className={`inline-flex h-10 items-center justify-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-all duration-200 ease-out active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40 ${
            isStudy
              ? 'bg-[#0A84FF] text-white hover:bg-[#2994FF] focus-visible:outline-[#0A84FF]'
              : 'bg-[#30D158] text-[#050507] hover:bg-[#4ADE6F] focus-visible:outline-[#30D158]'
          }`}
        >
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Start</span>
        </button>

        <button
          type="button"
          onClick={() => setIsRunning(false)}
          disabled={!isRunning}
          data-testid="pomodoro-pause-button"
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-black/[0.08] bg-black/[0.04] px-3 text-xs font-semibold text-[#1D1D1F] transition-all duration-200 ease-out hover:bg-black/[0.08] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A84FF] disabled:opacity-40 dark:border-white/[0.1] dark:bg-white/[0.07] dark:text-[#F5F5F7] dark:hover:bg-white/[0.13]"
        >
          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Pauza</span>
        </button>

        <button
          type="button"
          onClick={handleReset}
          data-testid="pomodoro-reset-button"
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-black/[0.08] bg-black/[0.04] px-3 text-xs font-semibold text-[#6E6E73] transition-all duration-200 ease-out hover:bg-black/[0.08] hover:text-[#1D1D1F] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A84FF] dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-[#A1A1A6] dark:hover:bg-white/[0.11] dark:hover:text-[#F5F5F7]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Resetuj</span>
        </button>
      </div>
    </section>
  );
}
