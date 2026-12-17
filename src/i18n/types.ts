export type SupportedLanguage = 'en' | 'ta';

export const SUPPORTED_LANGUAGES = [
  { code: 'en', label: 'English', nativeLabel: 'English' },
  { code: 'ta', label: 'Tamil', nativeLabel: 'தமிழ்' },
] as const;

export function isSupportedLanguage(value: unknown): value is SupportedLanguage {
  return value === 'en' || value === 'ta';
}

