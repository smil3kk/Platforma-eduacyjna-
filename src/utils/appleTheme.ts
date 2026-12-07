import type { SubjectId } from '../types/portal.ts';

export interface AppleSubjectTheme {
  hex: string;
  dotClass: string;
  squircleClass: string;
  progressFillClass: string;
  textAccentClass: string;
  softCalloutClass: string;
  hoverGlowStyle: string;
  ctaClass: string;
  ringHighlightClass: string;
}

export const APPLE_SUBJECT_THEMES: Record<SubjectId, AppleSubjectTheme> = {
  'matematyka-1': {
    hex: '#0A84FF',
    dotClass: 'bg-[#0A84FF]',
    squircleClass:
      'bg-[#0A84FF]/14 text-[#0A84FF] border border-[#0A84FF]/25 dark:bg-[#0A84FF]/16 dark:text-[#409CFF] dark:border-[#0A84FF]/30',
    progressFillClass: 'bg-[#0A84FF]',
    textAccentClass: 'text-[#0071E3] dark:text-[#409CFF]',
    softCalloutClass:
      'border-[#0A84FF]/20 bg-[#0A84FF]/[0.06] text-[#1D1D1F] dark:border-[#0A84FF]/25 dark:bg-[#0A84FF]/[0.08] dark:text-[#F5F5F7]',
    hoverGlowStyle: 'rgba(10, 132, 255, 0.14)',
    ctaClass:
      'bg-[#0A84FF] text-white hover:bg-[#0077ED] dark:bg-[#0A84FF] dark:hover:bg-[#2994FF]',
    ringHighlightClass: 'ring-2 ring-[#0A84FF]/70 border-[#0A84FF]/60',
  },
  'informatyka-ekonomiczna': {
    hex: '#30D158',
    dotClass: 'bg-[#30D158]',
    squircleClass:
      'bg-[#30D158]/14 text-[#1E8E3E] border border-[#30D158]/25 dark:bg-[#30D158]/15 dark:text-[#30D158] dark:border-[#30D158]/30',
    progressFillClass: 'bg-[#30D158]',
    textAccentClass: 'text-[#1E8E3E] dark:text-[#30D158]',
    softCalloutClass:
      'border-[#30D158]/20 bg-[#30D158]/[0.06] text-[#1D1D1F] dark:border-[#30D158]/25 dark:bg-[#30D158]/[0.08] dark:text-[#F5F5F7]',
    hoverGlowStyle: 'rgba(48, 209, 88, 0.14)',
    ctaClass:
      'bg-[#28B84C] text-white hover:bg-[#23A643] dark:bg-[#30D158] dark:text-[#050507] dark:hover:bg-[#4ADE6F]',
    ringHighlightClass: 'ring-2 ring-[#30D158]/70 border-[#30D158]/60',
  },
  'matematyka-finansowa': {
    hex: '#FF9F0A',
    dotClass: 'bg-[#FF9F0A]',
    squircleClass:
      'bg-[#FF9F0A]/14 text-[#C66F00] border border-[#FF9F0A]/25 dark:bg-[#FF9F0A]/15 dark:text-[#FF9F0A] dark:border-[#FF9F0A]/30',
    progressFillClass: 'bg-[#FF9F0A]',
    textAccentClass: 'text-[#C66F00] dark:text-[#FF9F0A]',
    softCalloutClass:
      'border-[#FF9F0A]/22 bg-[#FF9F0A]/[0.06] text-[#1D1D1F] dark:border-[#FF9F0A]/25 dark:bg-[#FF9F0A]/[0.08] dark:text-[#F5F5F7]',
    hoverGlowStyle: 'rgba(255, 159, 10, 0.14)',
    ctaClass:
      'bg-[#E68A00] text-white hover:bg-[#CC7A00] dark:bg-[#FF9F0A] dark:text-[#050507] dark:hover:bg-[#FFB340]',
    ringHighlightClass: 'ring-2 ring-[#FF9F0A]/70 border-[#FF9F0A]/60',
  },
  'technologie-informacyjne': {
    hex: '#BF5AF2',
    dotClass: 'bg-[#BF5AF2]',
    squircleClass:
      'bg-[#BF5AF2]/14 text-[#9333EA] border border-[#BF5AF2]/25 dark:bg-[#BF5AF2]/16 dark:text-[#BF5AF2] dark:border-[#BF5AF2]/30',
    progressFillClass: 'bg-[#BF5AF2]',
    textAccentClass: 'text-[#892CDC] dark:text-[#BF5AF2]',
    softCalloutClass:
      'border-[#BF5AF2]/22 bg-[#BF5AF2]/[0.06] text-[#1D1D1F] dark:border-[#BF5AF2]/25 dark:bg-[#BF5AF2]/[0.08] dark:text-[#F5F5F7]',
    hoverGlowStyle: 'rgba(191, 90, 242, 0.14)',
    ctaClass:
      'bg-[#9F3CE0] text-white hover:bg-[#8E2FD0] dark:bg-[#BF5AF2] dark:text-[#050507] dark:hover:bg-[#CF78F7]',
    ringHighlightClass: 'ring-2 ring-[#BF5AF2]/70 border-[#BF5AF2]/60',
  },
};

export function getAppleSubjectTheme(subjectId: SubjectId): AppleSubjectTheme {
  return APPLE_SUBJECT_THEMES[subjectId];
}
