import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import * as Localization from 'expo-localization';
import i18n from '../i18n';
import { isSupportedLanguage, type SupportedLanguage } from '../i18n/types';
import { loadLanguage, saveLanguage } from '../storage/languageStorage';

type LanguageContextValue = { language: SupportedLanguage; isLoading: boolean; isSaving: boolean; error: string | null; changeLanguage: (language: SupportedLanguage) => Promise<void>; retryLoad: () => Promise<void>; retrySave: () => Promise<void> };
const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function normalizeDeviceLanguage(locale: string | undefined): SupportedLanguage {
  const code = locale?.toLowerCase().split(/[-_]/)[0];
  return isSupportedLanguage(code) ? code : 'en';
}

function deviceLanguage(): SupportedLanguage {
  const locales = Localization.getLocales();
  return normalizeDeviceLanguage(locales[0]?.languageTag ?? locales[0]?.languageCode ?? undefined);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<SupportedLanguage>('en');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastSave, setLastSave] = useState<SupportedLanguage | null>(null);

  const retryLoad = useCallback(async () => {
    setIsLoading(true); setError(null);
    try { const saved = await loadLanguage(); const next = saved ?? deviceLanguage(); setLanguage(next); await i18n.changeLanguage(next); }
    catch { setError('Unable to load language preference.'); }
    finally { setIsLoading(false); }
  }, []);
  useEffect(() => { void retryLoad(); }, [retryLoad]);

  const changeLanguage = useCallback(async (next: SupportedLanguage) => {
    if (!isSupportedLanguage(next) || isLoading) return;
    setError(null); setLanguage(next); await i18n.changeLanguage(next); setIsSaving(true);
    try { await saveLanguage(next); setLastSave(next); }
    catch { setError('Unable to save language preference.'); }
    finally { setIsSaving(false); }
  }, [isLoading]);
  const retrySave = useCallback(async () => { if (lastSave) await changeLanguage(lastSave); }, [changeLanguage, lastSave]);
  return <LanguageContext.Provider value={{ language, isLoading, isSaving, error, changeLanguage, retryLoad, retrySave }}>{children}</LanguageContext.Provider>;
}
export function useLanguage() { const value = useContext(LanguageContext); if (!value) throw new Error('useLanguage must be used inside LanguageProvider'); return value; }

