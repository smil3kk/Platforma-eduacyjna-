import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { copyTextToClipboard } from '../utils/userPreferences.ts';

interface CopyButtonProps {
  textToCopy: string;
  label: string;
  copiedLabel?: string;
  ariaLabel?: string;
  onCopied?: () => void;
  className?: string;
}

export function CopyButton({
  textToCopy,
  label,
  copiedLabel = 'Skopiowano',
  ariaLabel,
  onCopied,
  className = '',
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(textToCopy);
    if (ok) {
      setCopied(true);
      onCopied?.();
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <button
      type="button"
      onClick={() => void handleCopy()}
      aria-label={ariaLabel ?? label}
      className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-teal-600 ${
        copied
          ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-500/50 dark:bg-emerald-950/60 dark:text-emerald-200'
          : 'border-teal-200/90 bg-white text-teal-800 hover:bg-teal-50 hover:border-teal-300 dark:border-teal-500/35 dark:bg-slate-800/80 dark:text-teal-200 dark:hover:bg-teal-950/50'
      } ${className}`}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{copiedLabel}</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
