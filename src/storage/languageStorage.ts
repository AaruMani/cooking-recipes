import AsyncStorage from '@react-native-async-storage/async-storage';
import { isSupportedLanguage, type SupportedLanguage } from '../i18n/types';

export const LANGUAGE_STORAGE_KEY = '@kitchenmate/language/v1';

export async function loadLanguage(): Promise<SupportedLanguage | null> {
  const value = await AsyncStorage.getItem(LANGUAGE_STORAGE_KEY);
  return value && isSupportedLanguage(value) ? value : null;
}

export async function saveLanguage(language: SupportedLanguage): Promise<void> {
  if (!isSupportedLanguage(language)) throw new Error('Unsupported language.');
  await AsyncStorage.setItem(LANGUAGE_STORAGE_KEY, language);
}

