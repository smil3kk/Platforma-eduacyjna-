import type { TextScaleLevel, ThemeMode } from '../types/math.ts';

export const THEME_STORAGE_KEY = 'matematyka_korepetytor_theme_v1';
export const TEXT_SCALE_STORAGE_KEY = 'matematyka_korepetytor_text_scale_v1';

export const TEXT_SCALE_ORDER: readonly TextScaleLevel[] = ['sm', 'md', 'lg', 'xl'] as const;

const TEXT_SCALE_MULTIPLIERS: Record<TextScaleLevel, number> = {
  sm: 0.92,
  md: 1,
  lg: 1.12,
  xl: 1.24,
};

export function resolveInitialTheme(
  storedValue: string | null | undefined,
  systemPrefersDark: boolean,
): ThemeMode {
  if (storedValue === 'light' || storedValue === 'dark') {
    return storedValue;
  }
  return systemPrefersDark ? 'dark' : 'light';
}

export function resolveInitialTextScale(
  storedValue: string | null | undefined,
): TextScaleLevel {
  if (
    storedValue === 'sm' ||
    storedValue === 'md' ||
    storedValue === 'lg' ||
    storedValue === 'xl'
  ) {
    return storedValue;
  }
  return 'md';
}

export function stepTextScale(
  current: TextScaleLevel,
  direction: 'decrease' | 'increase',
): TextScaleLevel {
  const idx = TEXT_SCALE_ORDER.indexOf(current);
  if (idx === -1) return 'md';
  if (direction === 'decrease') {
    return TEXT_SCALE_ORDER[Math.max(0, idx - 1)];
  }
  return TEXT_SCALE_ORDER[Math.min(TEXT_SCALE_ORDER.length - 1, idx + 1)];
}

export function getTextScaleMultiplier(level: TextScaleLevel): number {
  return TEXT_SCALE_MULTIPLIERS[level] ?? 1;
}

export function getTextScalePercent(level: TextScaleLevel): number {
  return Math.round(getTextScaleMultiplier(level) * 100);
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (!text) return false;
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to textarea fallback
  }

  try {
    if (typeof document !== 'undefined') {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(textarea);
      return copied;
    }
  } catch {
    return false;
  }
  return false;
}
